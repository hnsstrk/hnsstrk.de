import type { Register } from 'claude-code'

import { holdsPlaceholder, redactDeep, redactText } from './redact'
import type { Hit } from './redact'

const NAME = 'Secret-Filter'
const HELD = `${NAME}: Die Prüfung ist fehlgeschlagen; das Ergebnis wurde zurückgehalten.`

// Werkzeuge, die Dateiinhalt schreiben. Notizen (.md) sind ausgenommen: Dort darf ein
// Ersatztext stehen, etwa in einer Beschreibung des Filters.
const WRITERS = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit'])

const writesPlaceholder = (e: Record<string, unknown>): boolean => {
  if (!WRITERS.has(String(e.tool))) return false
  const path = typeof e.file_path === 'string' ? e.file_path : ''
  if (path.toLowerCase().endsWith('.md')) return false
  const { tool: _tool, file_path: _path, ...content } = e
  return holdsPlaceholder(content)
}

const WRITE_DENIED =
  `${NAME}: Der Inhalt enthält einen Ersatztext "[redigiert: …]". Würde er geschrieben, ` +
  'ersetzte er das echte Secret in der Datei. Die betroffene Stelle unverändert lassen ' +
  'oder den Nutzer den Wert selbst eintragen lassen.'

const summary = (hits: readonly Hit[], tool: string): string =>
  `${NAME}: ${hits.length} ${hits.length === 1 ? 'Wert' : 'Werte'} redigiert (${tool})`

type Ran = {
  deny?: string
  result?: unknown
  context?: readonly string[]
  text?: string
  isError?: boolean
}

// Werkzeuge, deren Ergebnis umgeschrieben werden darf. Claude Code prüft ein eigenes
// `{ result }` gegen die Ausgabeform des Werkzeugs und verwirft den ganzen Aufruf, wenn
// sie nicht passt. Bei Bash (stdout, stderr) und Read (file.content) stehen die Texte in
// Zeichenketten-Feldern, und der Filter ersetzt nur Zeichenketten durch Zeichenketten.
// Bei jedem anderen Werkzeug geht die redigierte Fassung als Ablehnungstext an das Modell.
const REWRITABLE = new Set(['Bash', 'Read'])

const ranNote = (tool: string): string =>
  `${NAME}: ${tool} ist gelaufen. Nur die Ausgabe wurde redigiert; sie folgt hier als Text, ` +
  'weil sich das Ergebnis dieses Werkzeugs nicht umschreiben lässt. Den Aufruf nicht wiederholen.'

// Obergrenze für die Gegenprobe: Zahl der Werte mal Länge des Ergebnisses.
const MAX_PROBE = 50_000_000

// Ob im umgeschriebenen Ergebnis noch ein Originalwert steht, roh oder als JSON maskiert.
// Ist die Gegenprobe zu teuer, gilt das Ergebnis als nicht sauber.
const holdsOriginal = (result: unknown, originals: readonly string[]): boolean => {
  const values = [...new Set(originals)]
  if (values.length === 0) return false
  const flat = JSON.stringify(result) ?? ''
  if (values.length * flat.length > MAX_PROBE) return true
  return values.some(value => flat.includes(value) || flat.includes(JSON.stringify(value).slice(1, -1)))
}

// Reine Berechnung ohne Aufruf der Schnittstelle. Maßgeblich ist `text`: das Ergebnis, wie
// das Modell es liest. Ohne Treffer dort bleibt das Ergebnis unverändert (undefined).
const filter = (ran: Ran, tool: string, hits: Hit[]): Ran | undefined => {
  const hasText = typeof ran.text === 'string'
  const textHits: Hit[] = []
  const originals: string[] = []
  const text = hasText ? redactText(ran.text ?? '', textHits, originals) : ''
  const contextHits: Hit[] = []
  const context = ran.context?.map(line => redactText(line, contextHits))
  hits.push(...textHits, ...contextHits)

  // Ein Fehlerergebnis lässt sich nicht umschreiben.
  if (ran.isError === true) {
    if (!hasText) redactDeep(ran.result, hits)
    if (hits.length === 0) return undefined
    return {
      deny: `${NAME}: Die Fehlerausgabe von ${tool} enthielt Secrets und wurde redigiert.\n\n${text}`,
    }
  }
  if (hasText && hits.length === 0) return undefined

  const deep: Hit[] = []
  const result = redactDeep(ran.result, deep)
  if (!hasText) {
    hits.push(...deep)
    if (hits.length === 0) return undefined
  }

  // Umschreiben nur, wenn im Ergebnis mindestens so viel gefunden wurde wie im gelesenen Text
  // und im umgeschriebenen Ergebnis kein Wert mehr steht, der im Text ersetzt wurde.
  const covers = hasText
    ? deep.length >= textHits.length && !holdsOriginal(result, originals)
    : deep.length > 0
  // Einen Eintrag im `context`, den ein Hook darunter angehängt hat, darf dieser Hook weder
  // ändern noch weglassen; Claude Code verwirft sonst die ganze Antwort. Mit Treffer dort
  // bleibt nur die Ablehnung, ohne Treffer geht der `context` unverändert mit.
  if (REWRITABLE.has(tool) && covers && contextHits.length === 0) {
    return ran.context === undefined ? { result } : { result, context: ran.context }
  }
  const shown = hasText ? text : JSON.stringify(result, null, 2)
  return { deny: [ranNote(tool), shown, ...(context ?? [])].join('\n\n') }
}

// Größe dessen, was der Filter im Wiedereintritt durchsuchen müsste, in Zeichen.
const MAX_CATCH_SIZE = 1_000_000

const sizeOf = (ran: Ran): number => {
  const context = (ran.context ?? []).reduce((sum, line) => sum + line.length, 0)
  const body = typeof ran.text === 'string' ? ran.text.length : (JSON.stringify(ran.result) ?? '').length
  return body + context
}

export const register: Register = on => {
  on('tool.call', async ($, e, next) => {
    const tool = String(e.tool)

    if (writesPlaceholder(e as Record<string, unknown>)) {
      return { deny: WRITE_DENIED }
    }

    const ran = await next(e)
    if (ran.deny !== undefined) return ran

    const hits: Hit[] = []
    let answer: Ran | undefined
    try {
      answer = filter(ran as Ran, tool, hits)
    } catch {
      return { deny: HELD }
    }
    if (answer === undefined) return ran

    try {
      $.ui.toast(summary(hits, tool))
    } catch {
      // Eine fehlgeschlagene Anzeige darf kein Ergebnis zurückhalten.
    }
    return answer as typeof ran
  }).catch(async (_$, e, next) => {
    // In jedem Fehlerfall wird das Ergebnis zurückgehalten statt ungefiltert durchgelassen.
    if (next.error?.kind !== 're-entry') return { deny: HELD }
    // Wiedereintritt: Der Aufruf entstand unter einem eigenen Aufruf dieses Hooks, der Hook
    // selbst lief nicht.
    if (writesPlaceholder(e as Record<string, unknown>)) return { deny: WRITE_DENIED }
    const ran = await next(e)
    if (ran.deny !== undefined) return ran
    try {
      // Die Fehlerbehandlung hat wenig Zeit, vor 2.1.339 nur 1 Sekunde. Was darüber hinaus zu
      // rechnen wäre, wird zurückgehalten.
      if (sizeOf(ran as Ran) > MAX_CATCH_SIZE) return { deny: HELD }
      return (filter(ran as Ran, String(e.tool), []) ?? ran) as typeof ran
    } catch {
      return { deny: HELD }
    }
  })
}
