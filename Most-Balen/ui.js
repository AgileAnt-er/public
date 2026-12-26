const offsets=[[30,20],[45,3],[0,-34],[0,34],[-46,0],[-46,0],[0,-30],[48,-14]];
const pins=el('pins'),shapes=el('shapes'),listing=el('list'),t=el('toggle'),a=el('anb');
function visibility(on){
 pins.hidden=!on;shapes.style.display=on?'block':'none';
 t.setAttribute('aria-pressed',String(on));t.textContent='Fields · '+(on?'on':'off')
}
t.onclick=()=>visibility(pins.hidden);
a.onclick=()=>{const m=el('management');m.hidden=!m.hidden;a.setAttribute('aria-pressed',String(!m.hidden));a.textContent='ANB · '+(m.hidden?'off':'on')};
const mean=(pts,j)=>pts.reduce((x,p)=>x+p[j],0)/pts.length;
// Offset the clockwise convex display rings by 2 atlas units (about 5 m).
function outline(pts){
 return pts.map(([x,y],j)=>{
  function normal(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);return [dy/d,-dx/d]}
  const a=normal(pts[(j+pts.length-1)%pts.length],pts[j]),b=normal(pts[j],pts[(j+1)%pts.length]);
  const m=2/(1+a[0]*b[0]+a[1]*b[1]);
  return [x+m*(a[0]+b[0]),y+m*(a[1]+b[1])];
 })
}
function choose(i){
 visibility(true);
 const f=fields[i],key=f.keys[0];
 const plot=plots.features.find(x=>x.properties.CAPAKEY===key);
 const ring=plot.geometry.coordinates[0].map(([x,y])=>[(x-5.21623)/.03430*960,(51.181495-y)/.018895*840]);
 shapes.innerHTML='<path d="M'+ring.join(' L')+' Z"/>'+fields.map((g,j)=>{
 const x=mean(g.pts,0),y=mean(g.pts,1);
 return '<line stroke="white" stroke-width="3" x1="'+x+'" y1="'+y+'" x2="'+(x+offsets[j][0])+'" y2="'+(y+offsets[j][1])+'"/><polygon class="'+(i===j?'selected':'')+'" points="'+outline(g.pts).join(' ')+'"/>'}).join('');
 for(const box of [listing,pins])Array.from(box.children).forEach((btn,j)=>{btn.classList.toggle('active',i===j);btn.setAttribute('aria-pressed',String(i===j))});
 el('evidence').innerHTML='<strong>'+f.id+' · '+f.name+'</strong> &nbsp; GRB <code>'+key+'</code><p>'+f.why+'</p><b>'+(f.anb?'Inside ANB management. Confirm express authority covering detecting and ground disturbance here.':'Outside the mapped ANB shading. Match the parcel to your permission and check restrictions and hazards.')+'</b>';
}
fields.forEach((f,i)=>{
 const b=document.createElement('button'),p=document.createElement('button');
 b.innerHTML='<strong>'+f.id+'</strong>'+f.name+(f.anb?' · ANB':'');
 p.textContent=f.id;p.title=f.name;p.setAttribute('aria-label',f.id+' '+f.name);
 if(f.anb)b.className=p.className='managed';
 p.style.left=(mean(f.pts,0)+offsets[i][0])/9.6+'%';
 p.style.top=(mean(f.pts,1)+offsets[i][1])/8.4+'%';
 p.onclick=b.onclick=()=>choose(i);pins.appendChild(p);listing.appendChild(b)
});choose(0);
