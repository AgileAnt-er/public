import sys,base64,re,json
sys.path.insert(0,'work/deps')

from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
def uri(p):
 return 'data:image/'+('jpeg' if p.endswith('jpg') else 'png')+';base64,'+base64.b64encode(Path(p).read_bytes()).decode()
layers=dict(recent='Recente luchtfoto',dhmvOrtho='DHMV II · luchtfoto',relief='LiDAR · reliëfschaduw',sky='LiDAR · hemelzicht',ferraris='1777 · Ferraris',atlas='Atlas der Buurtwegen · overzicht',atlasDetail='Atlas der Buurtwegen · detail',vdm='1846–54 · Vandermaelen',beverlo='1848–53 · Beverloo / Balen',air71='1971 · zomer',y24='2024',grb='GRB · basiskaart')
sections=dict(list='Markeringen',access='Toegang',terrain='LiDAR lezen',history='Geschiedenis',archaeology='Archeologie en oorlog',plan='Onderzoekslogboek')
s="""<!doctype html><html lang="nl-BE"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>De Most in Balen | Historische atlas</title>
<style>
*{box-sizing:border-box}body{margin:auto;background:#faf8f0;color:#163735;font:17px/1.6 system-ui}main,nav{max-width:1000px;margin:auto;padding:0 4%}header{background:#123b39;color:#fff;padding:36px 0}header p{max-width:740px}h1,h2{font:normal 2.25em/1.13 Georgia;margin:1em 0 .45em}header h1{font-size:clamp(48px,8vw,84px);margin:14px 0}h2{font-size:1.55em}small{font:bold 12px system-ui;letter-spacing:2px;color:#efc575}nav{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:15px;padding-block:16px}a{color:#08685f;text-underline-offset:3px;overflow-wrap:anywhere}nav a{font-weight:bold}article{border-top:2px solid #9db9aa;margin:38px 0;padding-top:4px}img{width:100%;display:block}#map{position:relative;background:#ddd}#topmap{position:absolute;inset:0}#bar{position:absolute;top:0;bottom:0;border-left:3px solid #ffc04a}select,button{padding:9px;font:inherit;color:inherit;background:white;border:1px solid #91aba7;border-radius:4px;max-width:100%}input{width:100%;accent-color:#096757}table{border-collapse:collapse;font-size:.9em}td,th{padding:10px;text-align:left;vertical-align:top;border-bottom:1px solid #bac9bb}th{background:#dce7dc}blockquote{padding:4px 18px;border-left:4px solid #da9d39;background:#fff}li{margin:8px 0}.scroll{overflow:auto}#map b{position:absolute;right:2%;bottom:3%;background:#102e2be0;color:white;text-align:center;width:10.4%;font:12px system-ui;border-bottom:3px solid white}aside{font-size:.87em;margin:10px 0 22px} @media print{article{break-before:page}tr,img{break-inside:avoid}nav,button,input{display:none}}
[hidden]{display:none!important}#map{aspect-ratio:960/840;isolation:isolate}#management{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}#list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:10px 0}#list button{text-align:left;font-size:15px;line-height:1.35}#list strong{margin-right:8px}#list .managed strong{color:#ab4106}#list button.active,button[aria-pressed=true]{background:#ffdf8a;color:#153a38;border-color:#805912}#evidence{padding:14px 18px;background:#e1ece7;border-left:4px solid #11665a}#evidence p{margin:5px 0}button{cursor:pointer}button:hover{border-color:#ae6c17}#map b{pointer-events:none}#swap,#toggle,#anb{margin:3px 0}#compare{scroll-margin:10px}@media(max-width:600px){#pins button{font-size:10px;padding:2px 3px}#list button{font-size:13px;padding:7px}#map b{font-size:9px}#evidence{font-size:15px}select,button{font-size:14px;padding:6px}label{display:block;margin-bottom:4px}}
"""+Path("viewer.css").read_text(encoding="utf-8-sig")+Path("objects.css").read_text(encoding="utf-8-sig")+"""</style><nav id="index"><a href="#compare">Kaart</a>"""
for k,v in sections.items():s+=f'<a href="#{k}">{v}</a>'
s+='</nav><main><h2 id="compare">De Most door de tijd</h2><p>Zoom met het muiswiel of met twee vingers. Sleep de kaart om ze te verschuiven en verplaats de schuifregelaar om de kaartlagen te vergelijken. Dubbelklik om in te zoomen. Met <strong>Alles</strong> zie je opnieuw het hele gebied. Kies een markering of een naam onder de kaart om vier beelden van die plek te bekijken. Met <strong>Gps</strong> toon je je locatie als blauwe stip. De cirkel geeft de geschatte nauwkeurigheid aan. Geef je browser daarvoor locatietoegang. Bewaar de map <code>tiles</code> naast het HTML-bestand voor de hoogste resolutie.</p><section id="viewer"><div id="tools">'
for name,label,initial in [('Left','Links','beverlo'),('Right','Rechts','relief')]:
 s+=f'<label>{label} <select id="{name}">'+''.join(f'<option value="{k}" {"selected" if k==initial else ""}>{v}</option>' for k,v in layers.items())+'</select></label> '
s+="""
<button id="swap">Wissel</button><button id="lead" aria-pressed="false">F02/F08 · uit</button> <button id="water" aria-pressed="true">Stuwweiden · aan</button><button id="houses" aria-pressed="true">Gebouwen · aan</button><button id="anb" aria-pressed="false">ANB · uit</button><button id="gps" aria-pressed="false">Gps · uit</button><button id="full" aria-pressed="false">Volledig scherm</button><div id="gpsInfo" hidden><span id="gpsStatus" role="status"></span> <button id="locate" hidden>Centreer op mij</button></div><input id="slide" aria-label="Scheiding tussen beide kaartlagen" type=range value=53 min=0 max=100>
</div>
<div id="map" tabindex="0" aria-label="Kaarten vergelijken. Zoom met plus en min, verschuif met de pijltjestoetsen en druk op nul voor het volledige gebied.">
<div class="plane" id="rightPlane"><img id="bottommap" alt="Rechterkaart"><div class="tiles" id="rightTiles"></div></div>
<div id="clip"><div class="plane" id="leftPlane"><img id="topmap" alt="Linkerkaart"><div class="tiles" id="leftTiles"></div></div></div>
<div id="bar"></div><div class="plane" id="overlays"><img id="management" alt="Gebieden in beheer van het Agentschap voor Natuur en Bos" hidden src="@@"/><svg id="poiRings" viewBox="0 0 960 840" aria-hidden="true"></svg><div id="poiPins"></div><div id="gpsPoint" hidden aria-hidden="true"><i></i></div></div>
<div id="zoomTools"><button id="plus" aria-label="Inzoomen">+</button><span id="factor"></span><button id="minus" aria-label="Uitzoomen">−</button><button id="fit" aria-label="Toon het hele gebied">Alles</button></div><span id="status"></span><b id="scale"></b></div></section>
<div id="list"></div><div id="evidence" aria-live="polite"></div>
<img id="sheet" alt="Vier kaarten van het geselecteerde object">
<div id="actions"><button id="match">Vergelijk met LiDAR</button><a id="zoomSheet" download>Download de vier kaarten</a></div>
<aside>Roze cirkels duiden mogelijke gebouwen aan. Gele lijnen markeren de stuwweiden. Bij S03 is de vroegere indeling onzeker, vandaar de stippellijn. Schakel F02/F08 in om het gezamenlijke onderzoeksgebied in het paars te zien. De roze lijnen op de vergelijkingsbladen geven de ligging bij benadering aan.</aside>
<aside>Kies voor de perceelsgrenzen <strong>Atlas der Buurtwegen · detail</strong>. Op de overzichtskaart vind je de wegnummers en de naam Mosthuis.<br>Noorden boven · 2,4 × 2,1 km · Digitaal Vlaanderen Historische kaarten kunnen onderling verschuiven. De kaarten geven geen uitsluitsel over toegangsrechten.</aside>
<script>
const zoneData="""+json.dumps(json.loads(Path("registration.json").read_text())["zones"])+""";const plates="""+json.dumps({k:uri('sheets/'+k+'.jpg') for k in ['B01','B02','S01','S02','S03','F02-F08']})+""";const data="""+json.dumps({k:uri(k+'.png') for k in layers})+""";
const el=id=>document.getElementById(id),l=el('Left'),r=el('Right'),slider=el('slide');
function draw(){el('topmap').src=data[l.value];el('bottommap').src=data[r.value]}
function move(){el('bar').style.left=slider.value+'%';el('clip').style.clipPath='inset(0 '+(100-slider.value)+'% 0 0)'}
slider.oninput=move;l.onchange=r.onchange=draw;el('swap').onclick=()=>{[l.value,r.value]=[r.value,l.value];draw()};draw();move()
"""+Path("viewer.js").read_text(encoding="utf-8-sig")+"\n"+Path("objects.js").read_text(encoding="utf-8-sig")+"""</script>"""
s=s.replace("@@",uri("management.png"))
s+=Path("short.html").read_text(encoding="utf-8-sig")
Path('De-Most.html').write_text(s+'</main></html>',encoding='utf8')
print(len(s),s.count('<table>'),s.count('href="http'),s.count('data:image/'))
