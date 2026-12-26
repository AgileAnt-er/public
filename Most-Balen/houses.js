const houses=[
 {id:'B01',name:'Pelterweg',x:469,y:281,dx:-43,dy:-23,note:'Possible building. A single elongated black mark on the 1848–53 sheet. The road atlas and Vandermaelen do not confirm a building here. LiDAR shows a boundary and parallel ground lines.'},
 {id:'B02',name:'Eastern woodland',x:733,y:328,dx:44,dy:-25,note:'Probable historical building. The detailed Atlas der Buurtwegen shows a footprint. Vandermaelen and the camp map show a black mark nearby. The rectangular feature in the 2015 relief is undated. Its connection to the building remains uncertain.'}
];
const houseSwitch=el('houses'),housePins=el('housePins'),houseList=el('houseList'),houseRings=el('houseRings');
function showHouses(on){
 houseSwitch.setAttribute('aria-pressed',String(on));houseSwitch.textContent='Buildings · '+(on?'on':'off');
 housePins.hidden=!on;houseRings.style.display=on?'block':'none';
}
houseSwitch.onclick=()=>showHouses(housePins.hidden);
function locateHouse(index,compare){
 showHouses(true);
 const b=houses[index];
 houseRings.innerHTML=houses.map((v,i)=>'<circle class="'+(i===index?'picked':'')+'" cx="'+v.x+'" cy="'+v.y+'" r="9"/>').join('');
 for(const box of [houseList,housePins])Array.from(box.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(index===i)));
 el('houseNote').textContent=b.id+' · '+b.note;
 if(compare){
  l.value='beverlo';r.value='relief';slider.value=62;move();draw();
  z=7;cx=b.x/960;cy=b.y/840;render();
  if(!viewer.classList.contains('expanded'))viewer.scrollIntoView({block:'start'})
 }
}
houses.forEach((v,i)=>{
 const b=document.createElement('button'),p=document.createElement('button');
 b.textContent=v.id+' · '+v.name;p.textContent=v.id;p.title=v.name+' — '+v.note;p.setAttribute('aria-label',v.id+' '+v.name);
 p.style.left=(v.x+v.dx)/9.6+'%';p.style.top=(v.y+v.dy)/8.4+'%';
 p.onclick=()=>locateHouse(i,false);b.onclick=()=>locateHouse(i,true);
 houseList.appendChild(b);housePins.appendChild(p)
});
locateHouse(1,false);
