from review_sheets import *
s="""<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>De Most · Herbeoordeling</title>
<style>body{background:#f9f8f1;color:#123b36;max-width:1060px;margin:auto;padding:16px;font:17px/1.5 system-ui}h1{font:42px Georgia}a{color:#085957}nav{display:flex;flex-wrap:wrap;gap:7px;position:sticky;top:0;padding:10px 0;background:#f9f8f1}nav a{font-weight:bold;padding:4px 8px;border:1px solid #769f90;border-radius:4px;text-decoration:none}table{border-collapse:collapse;width:100%;font-size:15px}td{padding:7px;border-bottom:1px solid #bac9c6}section{scroll-margin:120px;border-top:2px solid #215e52;margin-top:30px}img{width:100%;display:block}details{margin:14px 0}summary{cursor:pointer;font-weight:bold}@media print{nav,section>a{display:none}section{break-before:page;border:0}img{max-height:92vh;object-fit:contain}}</style>
<h1>De Most · Herbeoordeling van 13 markeringen</h1>
<p><b>Voorstel voor de hoofdkaart</b> — behoud B02, S01, S02 en S03. Archiveer B01. Vervang F02 en F08 door één onderzoeksvraag zonder precieze veldcontour. Verwijder de zes andere veldmarkeringen uit de historische selectie.</p>
<p>Ik trek de rangorde van de velden in. Een goed herkenbare perceelsgrens zegt weinig over wat zich binnen dat perceel heeft afgespeeld. De kaart is ongewijzigd.</p>
<details><summary>Toetsing, onzekerheid en bronnen</summary><p>Ik vergelijk de originele veldcontour zonder de extra rand van 5 m met de oude kaarten. Vervolgens controleer ik de begrenzing en het binnenvlak apart in reliëfbeelden en luchtfoto’s. Elk blad toont vier geselecteerde beelden op gelijke schaal. Het oordeel betreft historische herkenbaarheid, niet vondstkans, toegankelijkheid of veiligheid.</p>
<p>De drie stuwweiden zijn op het kaartblad zelf ingetekend. Het past dus vanzelf binnen die contouren. De onafhankelijke vraag is wat in het reliëf overblijft. Ook de B-cirkels zijn op het kaartblad gebaseerd. De gemiddelde kwadratische afwijking op de 13 paspunten is ongeveer 11 m, met een maximum van 24 m. Dat is geen foutmarge voor de andere kaarten. Sky view en hillshade zijn afgeleiden van dezelfde meting. Oude kaarten kunnen een gemeenschappelijke bron hebben.</p>
<p>Gebruikte bronnen — <a href="https://oar.onroerenderfgoed.be/publicaties/OAOE/200/OAOE200-001.pdf#page=51">Balen, 1848–53, aangeleverd fragment uit Van Driessche, p. 51</a>, Digitaal Vlaanderen <a href="https://geo.api.vlaanderen.be/histcart/wms?SERVICE=WMS&REQUEST=GetCapabilities">historische kaarten</a>, <a href="https://geo.api.vlaanderen.be/DHMV/wms?SERVICE=WMS&REQUEST=GetCapabilities">DHM II</a>, <a href="https://geo.api.vlaanderen.be/GRB/wms?SERVICE=WMS&REQUEST=GetCapabilities">GRB</a>, <a href="https://geo.api.vlaanderen.be/OKZ/wms?SERVICE=WMS&REQUEST=GetCapabilities">zomerfoto’s</a> en <a href="https://geo.api.vlaanderen.be/OMW/wms?SERVICE=WMS&REQUEST=GetCapabilities">winterfoto’s</a>. Vliegdata 1988 en 2003 gelden bij de vierkante vijver.</p></details>"""
ids=['F02-F08']+[r[0] for r in rows]
s+='<nav>'+''.join(f'<a href="#{k}">{k}</a>' for k in ids)+'</nav><table>'
for k,t,v,*_ in rows:s+=f'<tr><td><a href="#{k}">{k}</a></td><td>{t}</td><td>{v}</td></tr>'
s+='</table>'
with zipfile.ZipFile('review/De-Most-kaartbladen.zip','w') as z:
 for k in ids:
  f=Path('review/'+k+'.jpg');Image.open(f).verify();z.write(f,f.name)
  s+=f'<section id="{k}"><img alt="Kaartvergelijking {k}" src="data:image/jpeg;base64,{base64.b64encode(f.read_bytes()).decode()}"><a href="#">Terug naar overzicht</a></section>'
Path('review/De-Most-review.html').write_text(s+'</html>',encoding='utf8')
with zipfile.ZipFile('review/De-Most-kaartbladen.zip') as z:assert len(z.namelist())==14 and z.testzip()==None
print(len(s), len(rows))
