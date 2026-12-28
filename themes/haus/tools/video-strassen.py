"""Nahtlose Straßenschleifen über Gemini Omni 1.2 Flash. Erstes und letztes Bild sind gleich. Schlüssel über stdin.
Aufruf: QUELLE=<Ordner mit <name>.jpg> video-strassen.py <name> …   Schreibt f-<name>.mp4 in denselben Ordner."""
import base64,json,os,pathlib,sys,time,urllib.error,urllib.request
from concurrent.futures import ThreadPoolExecutor
KEY=sys.stdin.read().strip();H=pathlib.Path(os.environ['QUELLE'])
R="In the cutaway house the printing press wheel turns slowly, the small figures move their hands a little, the coloured control panel buttons and the cellar server lights blink. Thin smoke rises from two chimneys. "
A={
'fruehling-tag':R+"The blossoming trees and garden flowers sway gently in a light breeze.",
'sommer-tag':R+"The green trees and the garden sway gently in a warm breeze.",
'herbst-tag':R+"The orange trees sway in the wind, faint mist drifts in the far distance.",
'winter-tag':R+"The bare branches move slightly, the lights of the fir tree twinkle, faint mist drifts in the far distance.",
'fruehling-nacht':R+"The blossoming trees sway gently, the street lamps glimmer, one or two neighbour windows switch on and off.",
'sommer-nacht':R+"The green trees sway gently, the street lamps glimmer, one or two neighbour windows switch on and off.",
'herbst-nacht':R+"The orange trees sway in the wind, the street lamps glimmer, one or two neighbour windows switch on and off.",
'winter-nacht':R+"The lights of the fir tree twinkle, the street lamps glimmer, one or two neighbour windows switch on and off."}
def film(n):
    b=base64.b64encode((H/f'{n}.jpg').read_bytes()).decode();im={"type":"image","mime_type":"image/jpeg","data":b}
    p=f"Seamless looping video. The first image is the first frame, the second identical image is the last frame. The camera is completely locked, no zoom, no pan, no cut, constant light. {A[n]} Everything else stays perfectly still. No falling leaves, no falling snow, no new objects, no people in the street, no vehicles. Handmade miniature model, calm. No text."
    body=json.dumps({"model":"gemini-omni-1.2-flash","input":[im,im,{"type":"text","text":p}],"response_format":{"type":"video","aspect_ratio":"16:9","resolution":"720p","duration":"4s"}}).encode();s=time.time()
    try:
        with urllib.request.urlopen(urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/interactions",data=body,headers={"x-goog-api-key":KEY,"Content-Type":"application/json"}),timeout=400) as r:o=json.load(r)
    except urllib.error.HTTPError as e:return f"{n}: Fehler {e.code} "+e.read().decode()[:400].replace(KEY,'<geschwärzt>')
    d=[c for st in o.get('steps',[]) if st.get('type')=='model_output' for c in st.get('content',[]) if c.get('type')=='video']
    if not d or 'data' not in d[-1]:return f"{n}: kein Video, Felder {[list(x) for x in d]}"
    (H/f'f-{n}.mp4').write_bytes(base64.b64decode(d[-1]['data']));return f"{n}: ok {time.time()-s:.0f}s, Ausgabe-Token {o.get('usage',{}).get('total_output_tokens')}"
if len(KEY)<30:sys.exit('Kein Schlüssel')
with ThreadPoolExecutor(8) as p:
    for z in p.map(film,sys.argv[1:]):print(z,flush=True)
