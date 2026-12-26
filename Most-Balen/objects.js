const groups={
 houses:{label:'Gebouwen',on:true},
 water:{label:'Stuwweiden',on:true},
 lead:{label:'F02/F08',on:false}
};
const objects=[
 ['B01','houses','Pelterweg',[469,281],[430,252],7,'Mogelijk gebouw','Een zwart streepje op het kaartblad van 1848–53 ligt vlak bij een begrenzing. De Atlas der Buurtwegen en Vandermaelen bevestigen hier geen gebouw. In de LiDAR is een lijn door het bos zichtbaar, zonder herkenbaar grondplan.'],
 ['B02','houses','Oostelijke bosrand',[733,328],[773,304],7,'Waarschijnlijk voormalig gebouw','Drie kaarten wijzen op bebouwing in dezelfde omgeving. In de Atlas der Buurtwegen staat een klein grondplan. De rechthoek in het reliëf van 2015 is niet gedateerd. Of ze bij het oude gebouw hoort, blijft onzeker.'],
 ['S01','water','Westelijke weiden',[363,550],[352,488],3,'Historisch stuwweideblok','Volg de gebogen noordrand en de lange schuine middenas. De vierkante vijver doorbreekt de oude percelen. Hij is nog niet herkenbaar op de foto van 1988, wel op die van 2003.'],
 ['S02','water','Zuidelijke strook',[375,599],[367,662],3,'Duidelijkste overeenkomst met LiDAR','De taps toelopende buitenranden zijn goed herkenbaar. De fijne ribbels liggen plaatselijk 7 à 8 meter uit elkaar, de zware lijnen op het oude blad tientallen meters. Bosbouw en drainage kunnen het fijnere patroon mede verklaren.'],
 ['S03','water','Oostelijke weiden',[565,511],[669,486],3.7,'Historisch blok met onzekere binnenindeling','De vakken op het oude blad lopen in de lengterichting. In de LiDAR zijn vooral de buitenbocht en enkele korte lijnen te volgen. De gele stippellijn geeft de onzekerheid over de begrenzing aan.'],
 ['F02-F08','lead','Pelterweg en mogelijke toegang',[632,327],[696,376],4.6,'Onbevestigde onderzoekspiste','Hoorden de geknikte lijn bij F02 en de mogelijke bebouwing bij F08 bij elkaar? De oude kaarten plaatsen de symbolen verschillend. De paarse ovaal toont de ruimere omgeving. De roze kaders hieronder zijn de vroegere veldselecties, geen bevestigde locaties. Beide liggen in ANB-beheer.']
].map(([id,group,name,centre,pin,zoom,confidence,note])=>({id,group,name,centre,pin,zoom,confidence,note}));
const list=el('list'),poiPins=el('poiPins'),rings=el('poiRings');
let selected='B02';
function paint(){
 for(const [key,g] of Object.entries(groups)){
  const b=el(key);b.textContent=g.label+' · '+(g.on?'aan':'uit');b.setAttribute('aria-pressed',String(g.on))
 }
 rings.innerHTML=objects.map((o,i)=>{
  const active=o.id===selected;
  const on=groups[o.group].on;
  o.pinButton.hidden=!on;
  for(const btn of [o.pinButton,o.row])btn.setAttribute('aria-pressed',String(active));
  if(!on)return '';
  const [x,y]=o.centre;
  const attr='class="'+o.group+(active?' chosen':'')+'" id="ring'+o.id+'"';
  if(o.group==='houses')return '<circle '+attr+' cx="'+x+'" cy="'+y+'" r="9"/>';
  if(o.group==='lead')return '<ellipse '+attr+' cx="622" cy="324" rx="60" ry="54"/>';
  return '<polygon '+attr+' points="'+zoneData[Number(o.id.slice(1))-1].join(' ')+'"/>';
 }).join('');
}
function selectObject(o,focus){
 selected=o.id;groups[o.group].on=true;paint();
 el('evidence').innerHTML='<strong>'+o.id.replace('-',' / ')+' · '+o.name+'</strong><p>'+o.note+'</p><b>'+o.confidence+'</b>';
 el('sheet').alt='Vier kaarten met toelichting voor '+o.name;
 el('sheet').src=plates[o.id];
 el('zoomSheet').href=plates[o.id];el('zoomSheet').download=o.id+'.jpg';
 if(focus){
  z=o.zoom;cx=o.centre[0]/960;cy=o.centre[1]/840;render()
 }
}
for(const [key,g] of Object.entries(groups))el(key).onclick=()=>{g.on=!g.on;paint()};
objects.forEach(o=>{
 const row=o.row=document.createElement('button'),p=o.pinButton=document.createElement('button');
 p.className=row.className=o.group;p.textContent=o.id.replace('-','/');
 p.title=o.name;p.setAttribute('aria-label',p.textContent+' '+o.name);
 p.style.left=o.pin[0]/9.6+'%';p.style.top=o.pin[1]/8.4+'%';
 row.innerHTML='<strong>'+p.textContent+'</strong> '+o.name;
 row.onclick=()=>selectObject(o,true);p.onclick=()=>selectObject(o,false);
 list.appendChild(row);poiPins.appendChild(p)
});
el('anb').onclick=()=>{const m=el('management');m.hidden=!m.hidden;el('anb').setAttribute('aria-pressed',String(!m.hidden));el('anb').textContent='ANB · '+(m.hidden?'uit':'aan')};
el('match').onclick=()=>{
 const obj=objects.find(o=>o.id===selected);
 l.value=obj.group==='lead'?'atlasDetail':'beverlo';r.value='relief';slider.value=60;move();draw();
 selectObject(obj,true);
 if(!viewer.classList.contains('expanded'))viewer.scrollIntoView({block:'start'})
};
selectObject(objects[1],false);
