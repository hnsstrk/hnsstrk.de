// Erkennung und Ersetzung von Secrets und Gerätekennungen.
// Nur lokale Muster, kein Modellaufruf: Was hier geprüft wird, verlässt den Rechner nicht.
//
// Laufzeit: Jedes Muster beginnt mit festem Text oder an einem Wortanfang und hat nur
// begrenzte Wiederholungen vor seinem ersten festen Zeichen. Damit bleibt die Suche auch
// in mehreren Megabyte ohne Leerzeichen linear.

export type Hit = { art: string; length: number }

export const placeholder = (art: string, length: number): string =>
  `[redigiert: ${art}, ${length} Zeichen]`

// Form des Ersatztexts; der Schreibschutz in register.ts erkennt ihn daran.
export const PLACEHOLDER_PATTERN = /\[redigiert: [^\]\n]{1,60}, \d+ Zeichen\]/

type Span = { start: number; end: number; art: string }

const hasDigit = (text: string): boolean => /\d/.test(text)
const hasLetter = (text: string): boolean => /[A-Za-z]/.test(text)

// Ziffer, Base64-Zeichen oder Großbuchstabe hinter Kleinbuchstabe: kein Wort der Sprache.
const looksOpaque = (text: string): boolean =>
  hasDigit(text) || /[+/=]/.test(text) || /[a-z][A-Z]/.test(text)

// ---------------------------------------------------------------------------
// Werte, die kein Secret sind: Verweise und Platzhalter aus Dokumentation. Jeder Eintrag ist
// eine Entscheidung, einen Wert durchzulassen; jeder ist durch einen Test belegt.

// Verweis: Der Wert steht woanders. ${NAME}, $(befehl), $NAME und %NAME% nur in Großbuchstaben,
// {{ vorlage }}, op://…, process.env.…, os.environ[…].
const REFERENCE =
  /^(?:\$\{|\$\(|\$[A-Z_][A-Z0-9_]*$|%[A-Z_][A-Z0-9_]*%$|\{\{|op:\/\/|process\.env\b|os\.environ\b)/
const SHELL_NAME = /^\$([A-Za-z_][A-Za-z0-9_]*)$/
const PATH = /^(?:\/|~\/|\.\.?\/)/

const isReference = (value: string, allowPath: boolean): boolean => {
  if (REFERENCE.test(value)) return true
  // $db_password: eine Shell-Variable, deren Name selbst auf ein Secret weist.
  const shell = SHELL_NAME.exec(value)
  if (shell !== null && nameKind(shell[1] ?? '') !== undefined) return true
  // Ein Pfad gilt nur hinter Schlüssel- und Token-Namen als Verweis (SSH_KEY=/pfad/datei); ein
  // Passwort darf wie ein Pfad aussehen. Mit "%" ist der Wert URL-kodiert, mit "+" oder "="
  // und ohne Punkt ist er Base64.
  if (!allowPath || !PATH.test(value) || value.includes('%')) return false
  return !(/[+=]/.test(value) && !value.includes('.'))
}

// Maske (***, xxx, …), Typ- und Leerwerte aus Quelltext und JSON, die Beispielwörter
// aus Dokumentation (nutzer:passwort@host, user:pass@host, changeme) und
// die Kennzeichnung bereits verdeckter Werte (REDACTED).
const MASK = /^[*x•.·…#_-]+$/i
const PLAIN_WORD = /^(?:null|none|true|false|undefined|string|passwor[dt]|pass|changeme|redacted)$/i
// your_api_key_here, dein-passwort.
const PHRASE = /^(?:your|dein)[-_ ]?[a-z][a-z_ -]*$/i
const WRAPPED = /^(?:<([^<>]*)>|\[([^[\]]*)\]|\{([^{}]*)\})$/
const NAME_ONLY = /^[A-Za-z_][A-Za-z_-]*$/

const isPlaceholderWord = (text: string): boolean =>
  text === '' || MASK.test(text) || PLAIN_WORD.test(text) || PHRASE.test(text)

// Geklammert (<token>, {password}) oder abgeschnitten (abc...) ist ein Wert nur dann ein
// Platzhalter, wenn der Kern ein Platzhalterwort oder selbst ein Secret-Name ist.
const isPlaceholderCore = (core: string): boolean =>
  isPlaceholderWord(core) || (NAME_ONLY.test(core) && nameKind(core) !== undefined)

const isPlaceholderValue = (value: string): boolean => {
  const text = value.trim()
  if (isPlaceholderWord(text) || PLACEHOLDER_PATTERN.test(text)) return true
  const wrapped = WRAPPED.exec(text)
  if (wrapped !== null) return isPlaceholderCore((wrapped[1] ?? wrapped[2] ?? wrapped[3] ?? '').trim())
  if (text.endsWith('...') || text.endsWith('…')) return isPlaceholderCore(text.replace(/[.…]+$/, '').trim())
  return false
}

// Für Regeln, deren Wert ein Passwort ist, gilt ein Pfad nicht als Verweis.
const isRealValue = (value: string, allowPath = false): boolean =>
  !isReference(value, allowPath) && !isPlaceholderValue(value)

// Ein Wert der Regeln mit festem Umfeld (Adresse, .netrc, curl -u): kein Verweis, kein Platzhalter.
const isRealPassword = (value: string): boolean => isRealValue(value)

// ---------------------------------------------------------------------------
// Gruppe A: feste Form. Gruppe C: Gerätekennung am Feldnamen.

type Groups = { pre?: string; secret: string; feld?: string }

type Rule = {
  // Benannte Gruppen: `pre` bleibt stehen, `secret` folgt unmittelbar und wird ersetzt.
  pattern: RegExp
  art: string | ((groups: Groups) => string)
  accept?: (secret: string) => boolean
}

const skArt = ({ secret }: Groups): string => {
  if (secret.startsWith('sk-ant-')) return 'Anthropic-Schlüssel'
  if (secret.startsWith('sk-or-')) return 'OpenRouter-Schlüssel'
  return 'API-Schlüssel (sk-)'
}

// Anfang einer festen Form: eine Wortgrenze, oder die Stelle unmittelbar hinter einem maskierten
// Zeilenumbruch oder Tabulator (\n, \r, \t als Backslash und Buchstabe, wie in der Zeichenkette
// einer JSON-Datei). Dessen Buchstabe gehört zur Maskierung, nicht zum Wert.
const START = '(?<=^|[^A-Za-z0-9_]|\\\\[nrt])'

// Feste Form mit eindeutigem Präfix: [Art, Muster hinter einem solchen Anfang].
const PREFIXED: readonly (readonly [string, string])[] = [
  ['GitHub-Token', 'gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,}'],
  ['GitLab-Token', 'gl(?:pat|dt|rt|ptt|cbt|ft|soat|imt|agent|oas|ffct)-[A-Za-z0-9_.-]{20,}'],
  ['npm-Token', 'npm_[A-Za-z0-9]{36}\\b'],
  ['PyPI-Token', 'pypi-AgEIcHlwaS5vcmc[A-Za-z0-9_-]{50,}'],
  ['Hugging-Face-Token', 'hf_[A-Za-z0-9]{30,}'],
  ['Stripe-Schlüssel', '(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{10,}|whsec_[A-Za-z0-9]{24,}'],
  ['SendGrid-Token', 'SG\\.[A-Za-z0-9_-]{16,}\\.[A-Za-z0-9_-]{16,}'],
  ['1Password-Dienstkonto-Token', 'ops_eyJ[A-Za-z0-9+/=_-]{100,}'],
  [
    '1Password Secret Key',
    'A3-[A-Z0-9]{6}-(?:[A-Z0-9]{11}|[A-Z0-9]{6}-[A-Z0-9]{5})-[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}\\b',
  ],
  ['age-Schlüssel', 'AGE-SECRET-KEY-1[A-Z0-9]{50,}'],
  ['HashiCorp-Vault-Token', 'hv[sb]\\.[A-Za-z0-9_-]{24,}'],
  ['Terraform-Cloud-Token', '[A-Za-z0-9]{14}\\.atlasv1\\.[A-Za-z0-9_=-]{60,}'],
  ['DigitalOcean-Token', 'do[opr]_v1_[a-f0-9]{64}\\b'],
  ['Databricks-Token', 'dapi[a-f0-9]{32}(?:-\\d)?\\b'],
  ['Perplexity-Schlüssel', 'pplx-[A-Za-z0-9]{32,}'],
  ['Notion-Token', 'ntn_[A-Za-z0-9]{40,}'],
  ['Linear-Schlüssel', 'lin_api_[A-Za-z0-9]{40}'],
  ['Postman-Schlüssel', 'PMAK-[a-f0-9]{24}-[a-f0-9]{34}'],
  ['Pulumi-Token', 'pul-[a-f0-9]{40}\\b'],
  ['Doppler-Token', 'dp\\.(?:pt|st|ct|sa|scim|audit)\\.[A-Za-z0-9.]{40,}'],
  ['Shopify-Token', 'shp(?:at|ca|pa|ss)_[a-fA-F0-9]{32}'],
  ['Grafana-Token', 'glsa_[A-Za-z0-9]{32}_[A-Fa-f0-9]{8}|glc_[A-Za-z0-9+/=]{32,}'],
  ['Sentry-Token', 'sntry[us]_[A-Za-z0-9+/=_-]{40,}'],
  ['Heroku-Schlüssel', 'HRKU-AA[A-Za-z0-9_-]{40,}'],
  ['Twilio-Schlüssel', 'SK[0-9a-fA-F]{32}\\b'],
  ['Google-API-Schlüssel', 'AIza[0-9A-Za-z_-]{35}'],
  ['Google-OAuth-Client-Secret', 'GOCSPX-[A-Za-z0-9_-]{20,}'],
  ['Firecrawl-Schlüssel', 'fc-[0-9a-f]{32}\\b'],
  ['Slack-Token', '(?:xox[abeoprs]|xapp)-[A-Za-z0-9-]{10,}'],
  ['Telegram-Bot-Token', '\\d{8,10}:[A-Za-z0-9_-]{35}\\b'],
  ['AWS-Zugangsschlüssel-Kennung', '(?:A3T[A-Z0-9]|AKIA|ASIA|ABIA|ACCA)[0-9A-Z]{16}\\b'],
]

// Eine Vorlage im Quelltext (`${name}=${wert}`, <wert>) ist kein Cookie.
const isCookieValue = (secret: string): boolean => !/`|\$\{|</.test(secret.slice(0, 200))

const RULES: readonly Rule[] = [
  {
    pattern: new RegExp(`(?<secret>${START}eyJ[A-Za-z0-9_-]{8,}\\.eyJ[A-Za-z0-9_-]{8,}\\.[A-Za-z0-9_-]{8,})`, 'g'),
    art: 'JWT',
  },
  {
    // sk-ant- und sk-or- sind eindeutig. Sonst hat ein echter Schlüssel einen langen Abschnitt
    // ohne Bindestrich; ein Bezeichner wie eine CSS-Klasse mit "sk-" am Anfang nicht.
    pattern: new RegExp(`(?<secret>${START}sk-[A-Za-z0-9_-]{20,})`, 'g'),
    art: skArt,
    accept: secret =>
      hasDigit(secret) && (/^sk-(?:ant|or)-/.test(secret) || /[A-Za-z0-9_]{20,}/.test(secret)),
  },
  ...PREFIXED.map(
    ([art, source]): Rule => ({ pattern: new RegExp(`(?<secret>${START}(?:${source}))`, 'g'), art }),
  ),
  {
    pattern:
      /(?<secret>(?<![A-Za-z0-9_~.-])[A-Za-z0-9_~.]{3}\dQ~[A-Za-z0-9_~.-]{31,34}(?![A-Za-z0-9_~.-]))/g,
    art: 'Azure-Client-Secret',
  },
  {
    // Die Adresse selbst ist das Secret.
    pattern:
      /(?<pre>\bhooks\.slack\.com\/(?:services|workflows|triggers)\/)(?<secret>[A-Za-z0-9/_+-]{20,})/g,
    art: 'Slack-Webhook',
  },
  {
    pattern: /(?<pre>\bdiscord(?:app)?\.com\/api\/webhooks\/\d{1,24}\/)(?<secret>[A-Za-z0-9_-]{20,})/g,
    art: 'Discord-Webhook',
  },
  {
    pattern: /(?<pre>\bwebhook\.office\.com\/webhookb2\/)(?<secret>[^\s"'<>\\]{20,})/g,
    art: 'Teams-Webhook',
  },
  {
    // Der Nutzername darf fehlen (redis://:passwort@host).
    // Anführungszeichen und Kommas gehören zum umgebenden JSON, nicht zur Adresse.
    pattern: /(?<pre>:\/\/[^\s:/@"'`<>\\,]{0,128}:)(?<secret>[^\s@/"'`<>\\]{3,512})(?=@)/g,
    art: 'Passwort in Adresse',
    accept: isRealPassword,
  },
  {
    pattern: /(?<pre>\b(?:Bearer|Basic)\s{1,8})(?<secret>[A-Za-z0-9._~+/=-]{16,})/g,
    art: 'Zugangstoken',
    // Ein Wort der Sprache ist kürzer als 20 Zeichen am Stück.
    accept: secret => looksOpaque(secret) || secret.length >= 20,
  },
  {
    // Authorization ohne bekanntes Schema, mit beliebigem Schema-Wort oder ganz ohne.
    pattern:
      /(?<pre>(?<![A-Za-z0-9_])Authorization\\{0,3}["']?[ \t]{0,4}[:=][ \t]{0,4}\\{0,3}["']?(?:[A-Za-z][A-Za-z0-9_-]{0,20}[ \t]+)?)(?<secret>[^\s"'\\,;]{12,})/gi,
    art: 'Authorization-Wert',
    accept: secret => isRealValue(secret) && (looksOpaque(secret) || secret.length >= 20),
  },
  {
    // Cookie und Set-Cookie als Feld in JSON oder Quelltext: der Wert zwischen den Anführungszeichen.
    pattern:
      /(?<pre>(?<![A-Za-z0-9_.$])(?:Set-)?Cookie\\{0,3}["']?[ \t]{0,4}[:=][ \t]{0,4}\\{0,3}["'])(?<secret>[^\s=;"'\\]{1,128}=[^\n\r"'\\]+)/gi,
    art: 'Cookie',
    accept: isCookieValue,
  },
  {
    // Kopfzeile in Anführungszeichen (Schalter -H von curl): bis zum schließenden Zeichen.
    pattern: /(?<pre>(?<=["'])(?:Set-)?Cookie:[ \t]{0,4})(?<secret>[^\s=;"'\\]{1,128}=[^\n\r"'\\]+)/gi,
    art: 'Cookie',
    accept: isCookieValue,
  },
  {
    // Kopfzeile ohne Anführungszeichen: der Rest der Zeile, auch mit JSON als Wert.
    pattern:
      /(?<pre>(?<!["'A-Za-z0-9_.$])(?:Set-)?Cookie:[ \t]{0,4})(?<secret>[^\s=;"'\\]{1,128}=[^\n\r]+)/gi,
    art: 'Cookie',
    accept: isCookieValue,
  },
  {
    // Eintrag aus .netrc mit den Wörtern login und password, auch über Zeilen verteilt.
    pattern:
      /(?<pre>\b(?:machine|login)[ \t]+\S{1,256}\s{1,8}(?:login[ \t]+\S{1,256}\s{1,8})?password[ \t]+)(?<secret>\S+)/g,
    art: 'Passwort in .netrc',
    accept: isRealPassword,
  },
  {
    // curl -u nutzer:passwort und --user nutzer:passwort, in derselben Befehlszeile.
    pattern:
      /(?<pre>\bcurl\b[^\n|;&]{0,200}?[ \t](?:-u|--user)[ \t=]{1,4}["']?[^\s:"']{1,128}:)(?<secret>[^\s"']+)/g,
    art: 'Passwort hinter curl -u',
    accept: isRealPassword,
  },
  {
    pattern: /(?<pre>\bsshpass[ \t]{1,4}-p[ \t]{0,4}["']?)(?<secret>[^\s"']+)/g,
    art: 'Passwort hinter sshpass',
    accept: isRealPassword,
  },
  {
    // redis.conf und CONFIG SET: requirepass WERT, masterauth WERT.
    pattern:
      /(?<pre>(?:^[ \t]*(?:\d{1,7}[\t→][ \t]*)?|\bconfig[ \t]{1,4}set[ \t]{1,4})(?:requirepass|masterauth)[ \t]{1,8}["']?)(?<secret>[^\s"']{6,})/gim,
    art: 'Redis-Passwort',
    accept: isRealPassword,
  },
  {
    // .pgpass: host:port:datenbank:nutzer:passwort, eine Zeile je Eintrag, auch hinter der
    // Zeilennummer, mit der Read den Text an das Modell gibt.
    pattern:
      /^(?<pre>(?:[ \t]*\d{1,7}[\t→])?[^\s:#][^\s:]{0,254}:(?:\*|\d{2,5}):[^\s:]{1,64}:[^\s:]{1,64}:)(?<secret>(?:[^\s:\\]|\\.){1,256})(?=[ \t\r]*$)/gm,
    art: 'Passwort in .pgpass',
    accept: isRealPassword,
  },
  {
    // Ziffern auch mit Bindestrich oder Leerzeichen gruppiert, ICCID mit F am Ende, Feldname
    // auch in der Zelle davor (| IMSI | wert |).
    pattern:
      /(?<pre>\b\w*(?<feld>IMSI|IMEI|ICCID)\w*\\{0,3}["']?\s{0,8}[:=>|]\s{0,8}\\{0,3}["']?)(?<secret>\d(?:[ -]?\d){13,21}[Ff]?)(?![A-Za-z0-9])/gi,
    art: groups => (groups.feld ?? 'Gerätekennung').toUpperCase(),
  },
]

const collectRules = (text: string, spans: Span[]): void => {
  for (const rule of RULES) {
    for (const match of text.matchAll(rule.pattern)) {
      const groups = match.groups as Groups
      if (rule.accept !== undefined && !rule.accept(groups.secret)) continue
      const start = match.index + (groups.pre ?? '').length
      spans.push({
        start,
        end: start + groups.secret.length,
        art: typeof rule.art === 'string' ? rule.art : rule.art(groups),
      })
    }
  }
}

// Privater Schlüssel (PEM, OpenSSH, PGP): alles zwischen BEGIN und END. Fehlt END, bis zum Ende.
const KEY_BEGIN = /-----BEGIN [A-Z0-9 ]{0,40}PRIVATE KEY(?: BLOCK)?-----/g
const KEY_END = '-----END'

const collectPrivateKeys = (text: string, spans: Span[]): void => {
  let end = -1
  for (const match of text.matchAll(KEY_BEGIN)) {
    const start = match.index + match[0].length
    // Das zuletzt gefundene END gilt weiter, solange es hinter dem Anfang liegt.
    if (end < start) {
      end = text.indexOf(KEY_END, start)
      if (end === -1) end = text.length
    }
    if (end - start >= 20) spans.push({ start, end, art: 'privater Schlüssel' })
  }
}

// ---------------------------------------------------------------------------
// Gruppe B: Wert hinter einem Namen.

type NameKind = 'secret' | 'password' | 'key' | 'auth' | 'weak' | undefined

const PASSWORD_WORDS = ['password', 'passwd', 'passwort', 'passphrase', 'kennwort']
const PASSWORD_PARTS = new Set([...PASSWORD_WORDS, 'pwd'])
const SECRET_PARTS = new Set([
  'apikey',
  'secretkey',
  'privatekey',
  'privkey',
  'accesskey',
  'authkey',
  'masterkey',
  'signingkey',
  'encryptionkey',
  'licensekey',
  'credential',
  'credentials',
])

// Namensteile hinter dem Secret-Wort, die nur die Darstellung nennen (SECRET_KEY_BASE,
// client-key-data, private_key_pem).
const SUFFIX_PARTS = new Set([
  'data',
  'base',
  'pem',
  'b64',
  'base64',
  'value',
  'val',
  'raw',
  'str',
  'string',
  'text',
  'hex',
  'plain',
  'old',
  'new',
  'current',
  'secondary',
  'backup',
  'live',
  'prod',
  'dev',
  'test',
  'confirm',
  'confirmation',
  'repeat',
])

// Vor "key": Diese Wörter machen den Schlüssel sicher zu einem Secret ...
const KEY_STRONG = new Set([
  'api',
  'secret',
  'private',
  'auth',
  'access',
  'encryption',
  'signing',
  'master',
  'license',
  'licence',
])

// ... und diese zu einem Ordnungs-, Such- oder Übersetzungsschlüssel.
const KEY_HARMLESS = new Set([
  // Zwischenspeicher und Datenbank: cacheKey, sort_key, primary_key, partitionKey.
  'cache',
  'sort',
  'primary',
  'partition',
  // Übersetzungsdateien: translation_key, i18nKey.
  'translation',
  'i18n',
  // Wiederholungsschutz einer Anfrage, eine UUID: idempotency_key.
  'idempotency',
])

// Vor "pass": Dienste und Konten, deren Passwort so abgekürzt wird (DB_PASS, SMTP_PASS).
const PASS_OWNERS = new Set([
  'db',
  'database',
  'sql',
  'mysql',
  'pg',
  'postgres',
  'redis',
  'mongo',
  'smtp',
  'mail',
  'email',
  'imap',
  'pop',
  'ftp',
  'sftp',
  'ssh',
  'ldap',
  'proxy',
  'http',
  'api',
  'auth',
  'login',
  'user',
  'admin',
  'root',
  'sudo',
  'mqtt',
  'rabbit',
  'rabbitmq',
  'vpn',
  'wifi',
  'wlan',
  'backup',
  'master',
  'app',
  'service',
  'keystore',
  'truststore',
  'key',
  'ssl',
  'tls',
  'cert',
])

const VERB_PARTS = new Set([
  // Schalter und Abbruchobjekt der HTTP-Bibliothek axios: withCredentials, withXSRFToken, cancelToken.
  'with',
  'cancel',
])

const AUTH_OWNERS = new Set(['basic', 'http', 'registry', 'proxy', 'docker', 'npm', 'smtp'])

// Vor "token": Blätterwerte.
const TOKEN_HARMLESS = new Set([
  // Blätterwerte von Schnittstellen: nextPageToken, continuation_token.
  'page',
  'next',
  'continuation',
])

const classify = (name: string): NameKind => {
  // Arbeitsverzeichnis der Shell, kein Passwort.
  if (name === 'PWD' || name === 'OLDPWD') return undefined
  const parts = name
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .map(part => part.replace(/\d+$/, ''))
    .filter(part => part !== '')
  if (parts.includes('public') || parts.includes('pub')) return undefined

  let count = parts.length
  if (parts[count - 1] === 'id' && parts[count - 2] === 'secret') return 'secret'
  for (let stripped = 0; stripped < 2 && count > 1 && SUFFIX_PARTS.has(parts[count - 1] ?? ''); stripped++) {
    count -= 1
  }
  const last = parts[count - 1]
  if (last === undefined) return undefined
  const before = parts.slice(0, count - 1)
  // Ein Verb vorn benennt meist eine Funktion oder einen Wahrheitswert; der Name zählt dann
  // nur noch für Werte in eindeutiger Tokenform.
  const strict = (kind: NameKind): NameKind =>
    kind !== undefined && before.length > 0 && VERB_PARTS.has(before[0] ?? '') ? 'weak' : kind

  if (PASSWORD_PARTS.has(last) || PASSWORD_WORDS.some(word => last.endsWith(word))) {
    return strict('password')
  }
  // "pass" heißt auch "bestanden" (did_pass): nur hinter einem Dienst- oder Kontowort oder in
  // einem ganz großgeschriebenen Namen wie in einer .env-Datei (MINIO_PASS).
  if (last === 'pass') {
    const isOwned = before.some(part => PASS_OWNERS.has(part)) || ENV_NAME.test(name)
    return before.length > 0 && isOwned ? 'password' : undefined
  }
  // "auth" allein (Docker-config.json, .npmrc) oder hinter einem Dienstwort; isAfterAuth nicht.
  if (last === 'auth') return before.every(part => AUTH_OWNERS.has(part)) ? 'auth' : undefined
  if (last === 'key') {
    if (before.some(part => KEY_STRONG.has(part))) return strict('secret')
    if (before.some(part => KEY_HARMLESS.has(part))) return undefined
    return before.length === 0 ? 'key' : strict('secret')
  }
  if (last.endsWith('token')) {
    return before.some(part => TOKEN_HARMLESS.has(part)) ? undefined : strict('secret')
  }
  if (last.endsWith('secret') || SECRET_PARTS.has(last)) return strict('secret')
  return undefined
}

// Dieselben Namen kommen in einem Ergebnis oft tausendfach vor.
const KINDS = new Map<string, NameKind>()

const nameKind = (name: string): NameKind => {
  if (KINDS.has(name)) return KINDS.get(name)
  const kind = classify(name)
  if (KINDS.size >= 2000) KINDS.clear()
  KINDS.set(name, kind)
  return kind
}

const IDENTIFIER = /^[A-Za-z_$][\w$.-]*$/
const DOTTED_LETTERS = /^[A-Za-z_$]+(?:\.[A-Za-z_$]+)+$/
const PASSWORD_LABEL = /passwor|passwd|kennwort|passphrase/i

const TOKEN_SHAPE = /^[A-Za-z0-9+/=_-]{16,}$/
const digitCount = (text: string): number => text.match(/\d/g)?.length ?? 0

const acceptValue = (kind: NameKind, value: string, quoted: boolean): boolean => {
  if (kind === undefined || !isRealValue(value, kind !== 'password')) return false
  switch (kind) {
    case 'password':
      // Beschriftung oder Bezeichner ohne Ziffer ("Passwort bestätigen", hashedPassword).
      if (!hasDigit(value) && PASSWORD_LABEL.test(value)) return false
      // Verweis auf eine Variable: Bezeichner mit "_" oder ".", der selbst ein Secret-Name ist.
      if (/[_.]/.test(value) && IDENTIFIER.test(value) && nameKind(value) !== undefined) return false
      if (!quoted && DOTTED_LETTERS.test(value)) return false
      if (quoted) return value.length >= 4
      return value.length >= 8 || (value.length >= 5 && /[^A-Za-z]/.test(value))
    case 'secret':
      if (value.length < 16 || /\s/.test(value) || !hasLetter(value)) return false
      if (hasDigit(value)) return true
      // Ohne Ziffer: Base64 mit "+" oder "=", oder 20 Buchstaben einer Schreibung am Stück.
      if (/^[A-Za-z0-9+/_-]{20,}={0,2}$/.test(value) && /[+=]/.test(value)) return true
      return /^(?:[a-z]{20,}|[A-Z]{20,})$/.test(value)
    case 'key':
      // Ein Feld, das nur "key" heißt, ist meist ein Suchschlüssel: nur Werte in Tokenform.
      return TOKEN_SHAPE.test(value) && hasDigit(value) && hasLetter(value)
    case 'weak':
      return value.length >= 20 && TOKEN_SHAPE.test(value) && hasLetter(value) && digitCount(value) >= 4
    case 'auth':
      // Base64 (Docker, npm) oder nutzer:passwort im Klartext.
      if (/^[A-Za-z0-9+/=_-]{12,}$/.test(value)) return hasLetter(value) && looksOpaque(value)
      return /^[A-Za-z0-9._-]{1,64}:[^\s/]\S{5,}$/.test(value) && hasDigit(value)
  }
}

const namedArt = (name: string): string => `Wert von ${name.slice(0, 40)}`

type Value = { start: number; end: number; quoted: boolean }

const MAX_QUOTED = 2048
const OPENER = /\\{0,3}["']/y
const BARE = /[^\s"'`,;()[\]{}<>\\]+/y
// Satzzeichen, hinter denen der Wert weitergeht: Der folgende Abschnitt enthält Buchstabe oder Ziffer.
const BARE_MORE =
  /(?:[,;()[\]{}<>]+(?=[^\s"'`,;()[\]{}<>\\]*[A-Za-z0-9])[^\s"'`,;()[\]{}<>\\]+)+/y
const REST_OF_LINE = /[^\r\n]+/y
const LINE_END = /[,;()[\]{}<>]*((?:[ \t]+#[^\n]*)?\r?(?:\n|$))/y
const PROSE_AHEAD = /^ [A-Za-zÄÖÜäöü]/
const BACKSLASH = 92

// Wert in Anführungszeichen, auch maskierten (JSON in einer Zeichenkette): alles bis zum
// schließenden Zeichen derselben Tiefe, in derselben Zeile.
const scanQuoted = (text: string, at: number): { value?: Value; after: number } => {
  OPENER.lastIndex = at
  const open = OPENER.exec(text)
  if (open === null) return { after: at }
  const depth = open[0].length - 1
  const quote = open[0].charCodeAt(depth)
  const start = at + open[0].length
  const limit = Math.min(text.length, start + MAX_QUOTED)
  let slashes = 0
  for (let i = start; i < limit; i++) {
    const code = text.charCodeAt(i)
    if (code === 10 || code === 13) break
    if (code === BACKSLASH) {
      slashes += 1
      continue
    }
    if (code === quote && (depth === 0 ? slashes % 2 === 0 : slashes <= depth)) {
      return { value: { start, end: depth === 0 ? i : i - slashes, quoted: true }, after: start }
    }
    slashes = 0
  }
  return { after: start }
}

const scanBare = (text: string, at: number): Value | undefined => {
  BARE.lastIndex = at
  const bare = BARE.exec(text)
  return bare === null ? undefined : { start: at, end: at + bare[0].length, quoted: false }
}

// Satzzeichen mitten im Wert (YAML, INI): Der Wert reicht bis zum Zeilenende, wenn bis dorthin
// kein Leerraum mehr kommt. Mitten in einer Zeile wäre das Quelltext, etwa ein Objekt.
const extendBare = (text: string, bare: Value): Value => {
  BARE_MORE.lastIndex = bare.end
  const more = BARE_MORE.exec(text)
  if (more === null) return bare
  LINE_END.lastIndex = bare.end + more[0].length
  const tail = LINE_END.exec(text)
  return tail === null ? bare : { ...bare, end: LINE_END.lastIndex - (tail[1] ?? '').length }
}

// Ob vor dem Namen in seiner Zeile nur Einrückung, eine Zeilennummer oder ein Listenstrich steht.
const isLineStart = (text: string, start: number): boolean => {
  for (let i = start - 1; i >= Math.max(0, start - 40); i--) {
    const code = text.charCodeAt(i)
    if (code === 10) return true
    const isDigit = code >= 48 && code <= 57
    if (code !== 32 && code !== 9 && code !== 45 && code !== 0x2192 && !isDigit) return false
  }
  return start <= 40
}

const scanRestOfLine = (text: string, at: number): Value | undefined => {
  REST_OF_LINE.lastIndex = at
  const rest = REST_OF_LINE.exec(text)
  if (rest === null) return undefined
  const comment = rest[0].search(/\s#/)
  const value = (comment === -1 ? rest[0] : rest[0].slice(0, comment)).trimEnd()
  return value === '' ? undefined : { start: at, end: at + value.length, quoted: true }
}

// Zeile im Stil einer .env-Datei: GROSSER_NAME=wert am Zeilenanfang, auch hinter
// Zeilennummer, Dateiname (grep), "export" oder einem Listenstrich.
const ENV_NAME = /^[A-Z_][A-Z0-9_]*$/
const ENV_LINE_START = /^(?:[^=]*[:\t→|])?[ \t]*(?:-[ \t]+|export[ \t]+)?$/

const isEnvLine = (text: string, start: number, name: string, matched: string): boolean => {
  if (matched !== `${name}=` || !ENV_NAME.test(name)) return false
  const from = Math.max(0, start - 240)
  const before = text.slice(from, start)
  const lineBreak = before.lastIndexOf('\n')
  if (lineBreak === -1 && from > 0) return false
  return ENV_LINE_START.test(before.slice(lineBreak + 1))
}

const findValue = (
  text: string,
  at: number,
  kind: NameKind,
  envLine: boolean,
  isColon: boolean,
  lineStart: boolean,
): Value | undefined => {
  const quoted = scanQuoted(text, at)
  if (quoted.value !== undefined) {
    const { start, end } = quoted.value
    return acceptValue(kind, text.slice(start, end), true) ? quoted.value : undefined
  }
  if (envLine) {
    const line = scanRestOfLine(text, quoted.after)
    if (line !== undefined && acceptValue(kind, text.slice(line.start, line.end), true)) return line
  }
  const token = scanBare(text, quoted.after)
  if (token === undefined) return undefined
  // Vergleich (==) und Aufruf oder Indexzugriff im Quelltext sind keine Werte.
  const head = text.slice(token.start, token.end)
  if (head.startsWith('=')) return undefined
  const next = text.charCodeAt(token.end)
  if (!envLine && (next === 40 || next === 91) && IDENTIFIER.test(head)) return undefined
  if (!isRealValue(head)) return undefined
  // Ein Schlüssel oder Token enthält kein "&"; dahinter folgt der nächste Parameter einer Adresse.
  const cut = kind === 'password' ? -1 : head.indexOf('&')
  if (cut !== -1) token.end = token.start + cut
  const bare = kind === 'password' && lineStart ? extendBare(text, token) : token
  const value = text.slice(bare.start, bare.end)
  // Hinter einem Doppelpunkt: Ein Wort aus Buchstaben, dem weitere Wörter folgen, ist Fließtext.
  if (isColon && /^[A-Za-z]+$/.test(value) && PROSE_AHEAD.test(text.slice(bare.end, bare.end + 2))) {
    return undefined
  }
  return acceptValue(kind, value, false) ? bare : undefined
}

// Der Lookbehind lässt den Namen nur an einem Wortanfang beginnen, die Längengrenze hält
// jeden Versuch kurz. Hinter einem maskierten Zeilenumbruch oder Tabulator (\n, \r, \t als
// Backslash und Buchstabe) beginnt ebenfalls ein Name.
const NAMED =
  /(?:(?<![A-Za-z0-9_.-])|(?<=\\[nrt]))(?<q>(?:\\{0,3}["'])?)(?<name>[A-Za-z_][A-Za-z0-9_.-]{0,80})\k<q>[ \t]{0,8}(?<sep>=>|:=|[:=])[ \t]{0,8}/g

// Kommandozeilen-Schalter: --token=WERT, --password WERT, --api-key WERT.
const FLAG =
  /(?:(?<![A-Za-z0-9_-])|(?<=\\[nrt]))--?(?<name>[A-Za-z][A-Za-z0-9_.-]{1,60})(?<sep>=|[ \t]{1,4})/g

// Zeile einer Tabelle aus Name und Wert, nur durch Leerzeichen oder Tabulator getrennt: Name am
// Zeilenanfang (auch hinter maskiertem Umbruch oder der Zeilennummer von Read), dann ein
// Tabulator oder mindestens zwei Leerzeichen, dann der Wert.
const TABLE_ROW =
  /(?:(?<=^|\n)|(?<=\\[nrt]))[ \t]{0,8}(?:\d{1,7}[\t\u2192])?(?<name>[A-Za-z_][A-Za-z0-9_.-]{0,80})(?:\t[ \t]*|[ ]{2,}[ \t]*)(?=[^\s=:])/g

const collectTable = (text: string, spans: Span[]): void => {
  TABLE_ROW.lastIndex = 0
  for (let match = TABLE_ROW.exec(text); match !== null; match = TABLE_ROW.exec(text)) {
    const name = match.groups?.name ?? ''
    const kind = nameKind(name)
    if (kind === undefined) continue
    const at = TABLE_ROW.lastIndex
    const value = findValue(text, at, kind, false, false, kind === 'password')
    if (value === undefined) continue
    spans.push({ start: value.start, end: value.end, art: namedArt(name) })
    TABLE_ROW.lastIndex = value.end
  }
}

// XML-Element, dessen Name auf ein Secret weist.
const XML_ELEMENT =
  /<(?<name>[A-Za-z_][A-Za-z0-9_.:-]{0,60})(?:\s[^<>]{0,200})?>(?<secret>[^<>\n]{1,4096})(?=<\/)/g

const collectNamed = (text: string, spans: Span[]): void => {
  for (const pattern of [NAMED, FLAG]) {
    pattern.lastIndex = 0
    for (let match = pattern.exec(text); match !== null; match = pattern.exec(text)) {
      const { q = '', sep = '' } = match.groups ?? {}
      let { name = '' } = match.groups ?? {}
      // Direkt hinter einem Backslash kann der erste Buchstabe zu einem maskierten Zeilenumbruch
      // gehören (\nMINIO_PASS). Ist der Rest selbst ein Secret-Name, gilt der Rest.
      if (
        pattern === NAMED &&
        q === '' &&
        /^[nrt]./.test(name) &&
        text.charCodeAt(match.index - 1) === BACKSLASH &&
        nameKind(name.slice(1)) !== undefined
      ) {
        name = name.slice(1)
      }
      const kind = nameKind(name)
      if (kind === undefined) continue
      const at = pattern.lastIndex
      // Nur ein Passwort reicht bis zum Zeilenende; ein Schlüssel oder Token hat keine Leerzeichen.
      const envLine =
        pattern === NAMED && kind === 'password' && isEnvLine(text, match.index, name, match[0])
      const isNamed = pattern === NAMED
      const lineStart = isNamed && kind === 'password' && isLineStart(text, match.index)
      const value = findValue(text, at, kind, envLine, isNamed && sep === ':', lineStart)
      // Hinter einem Schalter mit Leerzeichen folgt oft der nächste Schalter, kein Wert.
      if (value === undefined || (pattern === FLAG && text.charCodeAt(value.start) === 45)) continue
      spans.push({ start: value.start, end: value.end, art: namedArt(name) })
      pattern.lastIndex = value.end
    }
  }
  for (const match of text.matchAll(XML_ELEMENT)) {
    const { name = '', secret = '' } = match.groups ?? {}
    const local = name.slice(name.lastIndexOf(':') + 1)
    const value = secret.trim()
    if (!acceptValue(nameKind(local), value, true)) continue
    const start = match.index + match[0].length - secret.length + secret.indexOf(value)
    spans.push({ start, end: start + value.length, art: namedArt(local) })
  }
}

// ---------------------------------------------------------------------------

/**
 * Ersetzt jedes erkannte Secret in `text` und trägt es in `hits` ein. Alle Muster laufen
 * über den ursprünglichen Text; überlappende Fundstellen werden zu einer vereinigt.
 * `found` nimmt die ersetzten Originalwerte auf, für die Gegenprobe in register.ts.
 */
export const redactText = (text: string, hits: Hit[], found?: string[]): string => {
  const spans: Span[] = []
  collectPrivateKeys(text, spans)
  collectRules(text, spans)
  collectNamed(text, spans)
  collectTable(text, spans)
  if (spans.length === 0) return text

  // Die Sortierung ist stabil: Bei gleichem Anfang gewinnt die Art der früheren Regel.
  spans.sort((a, b) => a.start - b.start)
  const merged: Span[] = []
  for (const span of spans) {
    const last = merged[merged.length - 1]
    if (last !== undefined && span.start < last.end) {
      last.end = Math.max(last.end, span.end)
    } else {
      merged.push({ ...span })
    }
  }

  const out: string[] = []
  let position = 0
  for (const { start, end, art } of merged) {
    hits.push({ art, length: end - start })
    found?.push(text.slice(start, end))
    out.push(text.slice(position, start), placeholder(art, end - start))
    position = end
  }
  out.push(text.slice(position))
  return out.join('')
}

// Kopfzeilen, deren Wert nur zusammen mit dem Namen als Secret erkennbar ist.
const HEADER_KEYS = new Set(['authorization', 'proxy-authorization', 'cookie', 'set-cookie'])

/**
 * Wie redactText, für beliebig verschachtelte Werte: Zeichenketten in Listen und
 * Objekten, dazu Objektfelder, deren Name selbst auf ein Secret weist.
 */
export const redactDeep = (value: unknown, hits: Hit[]): unknown => {
  if (typeof value === 'string') return redactText(value, hits)
  if (Array.isArray(value)) return value.map(item => redactDeep(item, hits))
  if (value === null || typeof value !== 'object') return value
  const out: Record<string, unknown> = {}
  for (const [key, item] of Object.entries(value)) {
    if (typeof item !== 'string') {
      out[key] = redactDeep(item, hits)
    } else if (acceptValue(nameKind(key), item, true)) {
      const art = namedArt(key)
      hits.push({ art, length: item.length })
      out[key] = placeholder(art, item.length)
    } else if (HEADER_KEYS.has(key.toLowerCase())) {
      out[key] = redactText(`${key}: ${item}`, hits).slice(key.length + 2)
    } else {
      out[key] = redactText(item, hits)
    }
  }
  return out
}

/**
 * Ob irgendeine Zeichenkette in `value` einen Ersatztext enthält.
 */
export const holdsPlaceholder = (value: unknown): boolean => {
  if (typeof value === 'string') return PLACEHOLDER_PATTERN.test(value)
  if (Array.isArray(value)) return value.some(holdsPlaceholder)
  if (value === null || typeof value !== 'object') return false
  return Object.values(value).some(holdsPlaceholder)
}
