"""Nahtlose Zimmerschleifen über Gemini Omni 1.2 Flash. Erstes und letztes Bild sind gleich. Schlüssel über stdin."""
import base64,json,pathlib,sys,time,urllib.error,urllib.request
from concurrent.futures import ThreadPoolExecutor
KEY=sys.stdin.read().strip();H=pathlib.Path(__file__).resolve().parent
A={'druckerei':'The printer at the press moves both arms: he pulls the printing sheet towards himself and pushes it back, his shoulders and head follow. The big black flywheel turns steadily. The typesetter on the right sets letters with quick small movements of his hands and nods. The woman in the doorway on the left turns her head and looks around the room. The hanging lamp sways slightly.',
'schreibstube':'The clerk reads: he raises the sheet of paper to his eyes, his head follows the lines, then he lowers it, taps a few keys of the typewriter with one hand and returns to his first pose. One paper note on the wall flutters.',
'karten':'The cartographer works on the map: his right hand glides over the paper and draws, his left hand smooths the sheet, his head and shoulders follow, once he looks up and back down. The quill stays standing in the inkwell all the time, nobody touches it. The hanging lamp and everything on the ceiling stay completely still.',
'kinderzimmer':'The two resting dragons, one moss green and one dark night blue, breathe, their flanks rise and fall. The green one lifts its head, blinks and lays it down again with a tiny wisp of smoke from its nostril. The blue one swings its tail tip and moves one wing. In the workshop on the left the cartographer moves his drawing hand and his head.',
'schaltraum':'The operator on the chair works: his left hand moves along the switches and presses several buttons, his right hand turns a knob, his head looks from one screen to the other. The coloured buttons light up in changing patterns, dial needles swing.',
'halle':'The butler turns his head slowly towards the viewer, smiles kindly, raises the silver tray a little with his forearm, lowers it again and turns his head back. His chest breathes. His back and legs stay straight the whole time: he never bows, never bends, never walks. The brass pendulum of the grandfather clock swings evenly, the chandelier glimmers. In the control room on the left the seated operator moves his hand over the switches and lights blink.',
'keller':'The small caretaker stays exactly on his spot between the pillar and the boiler, always the same small size, his feet never move. He slowly swings the lantern in his hand to the left and back, turns his head to the left and back to the fire, and nods. The fire in the boiler flickers, its light plays on the floor, small green and amber lights on the servers blink. Nobody walks, no second person appears.',
'dachboden':'The archivist turns a page of his book with one hand, nods while reading, looks up to the shelf and back into the book. The strings of paper tags sway in a draught.',
'wintergarten':'The blue flowers in front of the glass, the ivy on the wall and all plants inside sway clearly to and fro in a breeze, leaves tremble. The hanging lamp behind the glass swings gently, its light plays on the leaves. No animals, no insects.'}
A['werkstatt']='The maker on the stool works on the model house: his right hand carefully moves the tiny part to the model and back, his head leans in and out, his shoulders follow. The little tin robot turns its head and lifts and lowers its roof beam. The hanging lamp sways very slightly, the laptop screen glimmers softly.'
A['spieltisch']='The four players sit around the table. The storyteller behind the folding screen gestures with both hands and speaks, the man on the left nods, the man on the right turns his head to his neighbour and back, one hand moves a small miniature on the map a little and puts it back. The candle flames flicker.'
A['stadt-nacht']='Night. A tiny lit train crosses the distant viaduct from left to right and leaves, chimney smoke rises, a few windows switch on and off, light mist drifts, sparse fine snow falls.'
A['stadt-tag']='Winter morning. A tiny grey train crosses the distant viaduct and leaves, chimney smoke rises, light mist drifts, sparse fine snow falls.'
def film(n):
    b=base64.b64encode((H/f'z-{n}.jpg').read_bytes()).decode();im={"type":"image","mime_type":"image/jpeg","data":b}
    p=f"Seamless looping video. The first image is the first frame, the second identical image is the last frame. The camera is completely locked, no zoom, no pan, no cut, constant light. {A[n]} All these movements are clearly visible, slow, smooth and natural, spread over the whole length, and end exactly in the starting pose. Every figure keeps its place, size, face and clothes. Furniture, walls and the plain grey area outside the house stay perfectly still. Handmade miniature model figurines. No text, no sound."
    body=json.dumps({"model":"gemini-omni-1.2-flash","input":[im,im,{"type":"text","text":p}],"response_format":{"type":"video","aspect_ratio":"16:9","resolution":"720p","duration":"6s"}}).encode();s=time.time()
    try:
        with urllib.request.urlopen(urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/interactions",data=body,headers={"x-goog-api-key":KEY,"Content-Type":"application/json"}),timeout=400) as r:o=json.load(r)
    except urllib.error.HTTPError as e:return f"{n}: Fehler {e.code} "+e.read().decode()[:400].replace(KEY,'<geschwärzt>')
    d=[c for st in o.get('steps',[]) if st.get('type')=='model_output' for c in st.get('content',[]) if c.get('type')=='video']
    if not d or 'data' not in d[-1]:return f"{n}: kein Video, Felder {[list(x) for x in d]}"
    (H/f'f-{n}.mp4').write_bytes(base64.b64decode(d[-1]['data']));return f"{n}: ok {time.time()-s:.0f}s, Ausgabe-Token {o.get('usage',{}).get('total_output_tokens')}"
if len(KEY)<30:sys.exit('Kein Schlüssel')
with ThreadPoolExecutor(4) as p:
    for z in p.map(film,sys.argv[1:]):print(z,flush=True)
