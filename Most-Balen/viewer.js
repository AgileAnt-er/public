const viewer=el('viewer'),map=el('map'),full=el('full'),planes=['rightPlane','leftPlane','overlays'].map(el);
let z=1,cx=.5,cy=.5,w=0,h=0,x=0,y=0;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const high=['recent','dhmvOrtho','relief','sky','atlasDetail','ferraris','vdm'];
function detail(box,key){
 const host=el(box),needed=new Set();
 if(high.includes(key)&&w*window.devicePixelRatio>(key==='recent'||key==='dhmvOrtho'?2400:1300)){
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   if(x+w*(i+1)/5<0||x+w*i/5>map.clientWidth||y+h*(j+1)/5<0||y+h*j/5>map.clientHeight)continue;
   const src='tiles/'+(key==='atlasDetail'?'atlas':key)+'-'+i+'-'+j+'.webp';needed.add(src);
   if([...host.children].some(im=>im.dataset.src===src))continue;
   const im=new Image();im.alt='';im.dataset.src=src;im.style.left=i*20+'%';im.style.top=j*20+'%';
   im.onerror=()=>{im.hidden=true;el('status').textContent='Alleen overzicht · controleer de map tiles'};
   im.src=src;host.appendChild(im)
  }
 }
 for(const im of [...host.children])if(!needed.has(im.dataset.src))im.remove();
}
function render(){
 const W=map.clientWidth,H=map.clientHeight;if(!W||!H)return;
 w=Math.min(W,H*8/7)*z;h=w*7/8;
 x=w<=W?(W-w)/2:clamp(W/2-cx*w,W-w,0);
 y=h<=H?(H-h)/2:clamp(H/2-cy*h,H-h,0);
 cx=(W/2-x)/w;cy=(H/2-y)/h;
 for(const p of planes)Object.assign(p.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});
 const units=[500,250,200,100,50,25,20,10,5,2,1].find(m=>m*w/2400<=Math.min(W*.25,135))||1;
 el('scale').textContent=units+' m';el('scale').style.width=units*w/2400+'px';
 el('factor').textContent=z.toLocaleString('nl-BE',{maximumFractionDigits:1})+'×';
 el('status').textContent=Math.round(2400*Math.min(1,W/w))+' m breed';
 detail('leftTiles',l.value);detail('rightTiles',r.value);
}
function zoom(next,px=map.clientWidth/2,py=map.clientHeight/2,tx=px,ty=py){
 const old=z;z=clamp(next,1,32);
 cx=(px-x)/w+(map.clientWidth/2-tx)/(w*z/old);
 cy=(py-y)/h+(map.clientHeight/2-ty)/(h*z/old);
 render()
}
function locationInMap(e){const b=map.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
el('plus').onclick=()=>zoom(z*1.5);el('minus').onclick=()=>zoom(z/1.5);
el('fit').onclick=()=>zoom(1);
map.addEventListener('wheel',e=>{e.preventDefault();zoom(z*Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-300,300)*.002),...locationInMap(e))},{passive:false});
map.ondblclick=e=>{if(!e.target.closest('button,#zoomTools'))zoom(z*2,...locationInMap(e))};
const contacts=new Map();
function gesture(){
 const [a,b]=[...contacts.values()];if(!b)return [...a,1];
 return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))]
}
map.onpointerdown=e=>{
 if(e.button!==0||e.target.closest('button,#zoomTools'))return;
 map.setPointerCapture(e.pointerId);contacts.set(e.pointerId,locationInMap(e))
};
map.onpointermove=e=>{
 if(!contacts.has(e.pointerId))return;
 const [ax,ay,ad]=gesture();contacts.set(e.pointerId,locationInMap(e));const [bx,by,bd]=gesture();
 zoom(z*bd/ad,ax,ay,bx,by)
};
map.onpointerup=map.onpointercancel=map.onlostpointercapture=e=>contacts.delete(e.pointerId);
map.onkeydown=e=>{
 if(e.target!==map)return;
 const step={ArrowUp:[0,-80],ArrowDown:[0,80],ArrowLeft:[-80,0],ArrowRight:[80,0]}[e.key];
 if(step){cx+=step[0]/w;cy+=step[1]/h;render()}
 else if(['+','=','-','0'].includes(e.key))zoom(e.key==='0'?1:e.key==='-'?z/1.5:z*1.5);
 else return;e.preventDefault()
};
function expand(on){
 viewer.classList.toggle('expanded',on);document.body.classList.toggle('mapOnly',on);
 full.textContent=on?'Volledig scherm verlaten':'Volledig scherm';full.setAttribute('aria-pressed',String(on));render()
}
full.onclick=async()=>{
 if(document.fullscreenElement===viewer){await document.exitFullscreen();return}
 if(viewer.classList.contains('expanded')){expand(false);return}
 expand(true);
 try{await viewer.requestFullscreen?.()}catch{/* Fixed viewport remains available in embedded browsers. */}
};
document.addEventListener('fullscreenchange',()=>expand(document.fullscreenElement===viewer));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement&&viewer.classList.contains('expanded'))expand(false)});
new ResizeObserver(render).observe(map);
for(const control of [l,r,el('swap')])control.addEventListener(control===el('swap')?'click':'change',render);
render();

// Same EPSG:4326 extent as the WMS images in fetch.py.
const gps=el('gps'),gpsPoint=el('gpsPoint'),locate=el('locate');
let tracking=null;
function gpsMessage(message){
 el('gpsInfo').hidden=!message;
 el('gpsStatus').textContent=message;
}
function stopGps(message=''){
 const previous=tracking;
 tracking=null;
 if(previous?.id!=null)navigator.geolocation.clearWatch(previous.id);
 gpsPoint.hidden=locate.hidden=true;
 gps.setAttribute('aria-pressed','false');
 gps.textContent='Gps · uit';
 gpsMessage(message);
}
locate.onclick=()=>{
 if(!tracking?.point)return;
 [cx,cy]=tracking.point;
 render();
};
gps.onclick=()=>{
 if(tracking)return stopGps();
 if(window.isSecureContext===false)return stopGps('Open de kaart via HTTPS om gps te gebruiken.');
 const geo=navigator.geolocation;
 if(!geo)return stopGps('Deze browser biedt geen locatie aan. Probeer de kaart via HTTPS te openen.');
 const session=tracking={};
 gps.setAttribute('aria-pressed','true');
 gps.textContent='Gps · aan';
 gpsMessage('Locatie zoeken…');
 try{
  session.id=geo.watchPosition(({coords})=>{
   if(tracking!==session)return;
   const {longitude,latitude,accuracy}=coords;
   const u=(longitude-5.21623)/.03430,v=(51.181495-latitude)/.018895;
   if(longitude<5.21623||longitude>5.25053||latitude<51.1626||latitude>51.181495){
    session.point=null;
    gpsPoint.hidden=locate.hidden=true;
    gpsMessage('Je bevindt je buiten het kaartgebied van De Most.');
    return;
   }
   const first=!session.point;
   session.point=[u,v];
   Object.assign(gpsPoint.style,{left:u*100+'%',top:v*100+'%',width:accuracy/12+'%',height:accuracy/10.5+'%'});
   gpsPoint.hidden=locate.hidden=false;
   gpsMessage('Nauwkeurigheid ± '+Math.ceil(accuracy)+' m');
   if(first)locate.onclick();
  },error=>{
   if(tracking!==session)return;
   stopGps(error.code===1?'Geen locatietoegang. Geef toestemming in je browser en controleer of locatie aanstaat.':error.code===3?'Geen locatie binnen 30 seconden. Probeer gps opnieuw.':'Locatie niet beschikbaar. Controleer je locatie-instellingen.');
  },{enableHighAccuracy:true,maximumAge:5000,timeout:30000});
 }catch{stopGps('Geen locatietoegang. Open de kaart via HTTPS en geef toestemming.')}
};
