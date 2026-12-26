const zones=zoneData.map((pts,i)=>({
 pts,id:'S0'+(i+1),name:['Western meadows','Southern strip','Eastern meadows'][i],
 note:[
 'The curved watercourse and the diagonal middle bank match the old plan. Later plots and the square pond interrupt the crosswise pattern. The pond appears between the 1988 and 2003 photographs.',
 'The strongest LiDAR match. Two long boundaries enclose an elongated strip with regular transverse ridges. The fine ridges repeat about every 7–8 m in one sample. The heavy lines on the sheet are tens of metres apart. Later drainage or forestry could explain the finer pattern.',
 'The eastern block turns with the watercourse. Some faint lines run along its length, as on the sheet, but only parts of the internal pattern are visible. Later water management complicates the comparison.'
 ][i],
 centre:[[363,550],[375,599],[565,511]][i],
 label:[[352,488],[367,662],[669,486]][i]
}));
const sw=el('water'),rings=el('meadowRings'),marks=el('meadowPins'),rows=el('meadowList');
function waterVisible(on){
 sw.setAttribute('aria-pressed',String(on));sw.textContent='Stuwweiden · '+(on?'on':'off');
 rings.style.display=on?'block':'none';marks.hidden=!on;
}
sw.onclick=()=>waterVisible(marks.hidden);
function showZone(i,focus){
 waterVisible(true);
 const g=zones[i];
 rings.innerHTML=zones.map((v,j)=>'<polygon class="'+(i===j?'chosen':'')+'" points="'+v.pts.join(' ')+'"/>').join('');
 for(const box of [marks,rows])Array.from(box.children).forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
 el('waterNote').innerHTML='<strong>'+g.id+' · '+g.name+'</strong> '+g.note;
 if(focus){
  z=Math.max(2.6,Math.min(z,4));cx=g.centre[0]/960;cy=g.centre[1]/840;render()
 }
}
zones.forEach((g,i)=>{
 const b=document.createElement('button'),p=document.createElement('button');
 b.innerHTML='<strong>'+g.id+'</strong> '+g.name;p.textContent=g.id;p.title=g.name;p.setAttribute('aria-label',g.id+' '+g.name);
 p.style.left=g.label[0]/9.6+'%';p.style.top=g.label[1]/8.4+'%';
 p.onclick=()=>showZone(i,false);b.onclick=()=>showZone(i,true);
 rows.appendChild(b);marks.appendChild(p)
});
showZone(1,false);
el('match').onclick=()=>{
 l.value='beverlo';r.value='relief';slider.value=51;move();draw();
 visibility(false);waterVisible(true);z=1.95;cx=445/960;cy=544/840;render();
 if(!viewer.classList.contains('expanded'))viewer.scrollIntoView({block:'start'})
};
