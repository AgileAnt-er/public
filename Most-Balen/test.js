const fs=require('fs'),vm=require('vm'),s=fs.readFileSync('De-Most.html','utf8'),nodes={},assert=require('assert');
function create(){const classes=new Set();return {style:{},dataset:{},children:[],clientWidth:960,clientHeight:840,
 classList:{toggle(k,on){if(on)classes.add(k);else classes.delete(k)},contains(k){return classes.has(k)}},
 setAttribute(k,v){this[k]=v},appendChild(c){this.children.push(c);c.remove=()=>this.children.splice(this.children.indexOf(c),1)},
 querySelectorAll(){return Array.from({length:8},create)},addEventListener(k,f){this['event'+k]=f},
 getBoundingClientRect(){return {left:0,top:0}},setPointerCapture(){}}}
for(const [,id] of s.matchAll(/ id="(\w+)"/g))nodes[id]=create();
nodes.Left.value='beverlo';nodes.Right.value='relief';nodes.slide.value=53;nodes.management.hidden=true;
const context={Image:create,ResizeObserver:class {observe(){}},window:{devicePixelRatio:1},document:{body:create(),addEventListener(){},getElementById:id=>nodes[id],createElement:create}}
vm.runInNewContext(s.split('<script>')[1].split('</script>')[0],context);
assert.equal(nodes.poiPins.children.length,6);
assert.equal(vm.runInNewContext('Object.keys(data).length',context),12);
for(const k of ['recent','dhmvOrtho']){
 assert.equal(s.split('value="'+k+'"').length,3);
 assert(vm.runInNewContext('data.'+k,context).endsWith(fs.readFileSync(k+'.png').toString('base64')));
}
const paths=nodes.poiRings.innerHTML;
for(const layer of vm.runInNewContext('Object.keys(data)',context)){
 nodes.Left.value=layer; nodes.Left.onchange();
 const start=nodes.topmap.src;assert(start.startsWith('data:image/png'));
 nodes.swap.onclick();assert.equal(nodes.bottommap.src,start);
 for(let v of [0,45,100]){nodes.slide.value=v;nodes.slide.oninput();assert.equal(nodes.bar.style.left,v+'%');assert.equal(paths,nodes.poiRings.innerHTML)}
}
nodes.anb.onclick();assert(!nodes.management.hidden)
for(const m of s.matchAll(/href="#(\w+)"/g))assert(s.includes('id="'+m[1]+'"'));
console.log('PASS 12 layers, swap, slider, toggles, 6 selections, anchors')

const run=code=>vm.runInNewContext(code,context);
nodes.Left.value='recent';nodes.Right.value='sky';nodes.Left.onchange();nodes.Left.eventchange();
nodes.slide.value=38;nodes.slide.oninput();
run('zoom(5,400,320)');
function aligned(){
 assert.deepEqual(nodes.leftPlane.style,nodes.rightPlane.style);
 assert.deepEqual(nodes.overlays.style,nodes.rightPlane.style);
 assert.equal(nodes.clip.style.clipPath,'inset(0 62% 0 0)');
 assert.equal(nodes.bar.style.left,'38%');
}
aligned();
const pointer=(x,y,id=1)=>({target:{closest:()=>false},button:0,pointerId:id,clientX:x,clientY:y});
nodes.map.onpointerdown(pointer(240,270));const before=parseFloat(nodes.leftPlane.style.left);
nodes.map.onpointermove(pointer(350,265));aligned();assert(Math.abs(parseFloat(nodes.leftPlane.style.left)-before-110)<0.001);
nodes.map.onpointerdown(pointer(450,265,2));nodes.map.onpointermove(pointer(550,265,2));aligned();assert.equal(run('z'),10);
assert(nodes.leftTiles.children.length&&nodes.rightTiles.children.length);
for(const host of [nodes.leftTiles,nodes.rightTiles])for(const im of host.children)assert(fs.existsSync(im.src));
run('expand(true)');nodes.map.clientWidth=1800;nodes.map.clientHeight=850;run('render()');aligned();
assert(nodes.viewer.classList.contains('expanded'));run('expand(false)');nodes.fit.onclick();assert.equal(run('z'),1);
for(const k of ['ferraris','vdm','atlasDetail']){
 const prefix=k==='atlasDetail'?'atlas':k;
 nodes.Left.value=k;nodes.Right.value='atlas';nodes.Left.onchange();nodes.Left.eventchange();
 run('zoom(8)');
 const seen=new Set();
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  run('cx='+(i+.5)/5+';cy='+(j+.5)/5+';render()');
  aligned();
  for(const im of nodes.leftTiles.children){assert(fs.existsSync(im.src));seen.add(im.src)}
  assert(seen.has('tiles/'+prefix+'-'+i+'-'+j+'.webp'));
  assert.equal(nodes.rightTiles.children.length,0)
 }
 assert.equal(seen.size,25);
 nodes.swap.onclick();nodes.swap.eventclick();aligned();
 assert.equal(nodes.leftTiles.children.length,0);assert(nodes.rightTiles.children.length>0);
 nodes.fit.onclick()
}
console.log('PASS 75 historical tile paths, zoom, panning, independent overview and swap')
assert(!nodes.lead);
assert.strictEqual(nodes.poiPins.children[5].hidden,false);
assert.equal(nodes.poiRings.innerHTML.match(/<circle/g).length,2);
assert.equal(nodes.poiRings.innerHTML.match(/<polygon/g).length,3);
assert(nodes.poiRings.innerHTML.includes('<ellipse'));
assert(s.indexOf('id="sheet"')>s.indexOf('id="evidence"'));
assert(!s.includes('Original ranking 1–8'));
for(const [i,id] of ['B01','B02','S01','S02','S03','F02-F08'].entries()){
 nodes.list.children[i].onclick();
 assert(nodes.evidence.innerHTML.includes(id.replace('-',' / ')));
 assert(nodes.sheet.src==='data:image/jpeg;base64,'+fs.readFileSync('sheets/'+id+'.jpg').toString('base64'));
 assert(nodes.zoomSheet.href===nodes.sheet.src);
 assert(nodes.poiRings.innerHTML.includes('ring'+id));
 assert.equal(nodes.poiPins.children[i].hidden,false);
 nodes.poiPins.children[(i+1)%5].onclick();
 nodes.poiPins.children[i].onclick();
 assert.equal(nodes.zoomSheet.download,id+'.jpg');
}
for(const name of ['houses','water']){
 nodes[name].onclick();assert.equal(nodes[name]['aria-pressed'],'false');
 assert(!nodes.poiPins.children[5].hidden && nodes.poiRings.innerHTML.includes('<ellipse'));
 nodes[name].onclick();assert.equal(nodes[name]['aria-pressed'],'true')
}
nodes.viewer.classList.contains=()=>true;
nodes.match.onclick();assert.equal(nodes.Left.value,'atlasDetail');assert.equal(nodes.Right.value,'relief');
nodes.list.children[0].onclick();nodes.match.onclick();assert.equal(nodes.Left.value,'beverlo');
assert(s.includes('#ringS03{stroke-dasharray:8 5}'))
console.log('PASS all six embedded comparison sheets, markers, default layers, S03 dashes and LiDAR comparison')
assert(s.includes('lang="nl-BE"')&&s.includes('Links <select')&&s.includes('Rechts <select'));
for(const key of ['houses','water','anb']){
 nodes[key].onclick();assert(/ · (aan|uit)$/.test(nodes[key].textContent));
 nodes[key].onclick();assert(/ · (aan|uit)$/.test(nodes[key].textContent));
}
run('expand(true)');assert.equal(nodes.full.textContent,'Volledig scherm verlaten');
run('expand(false);zoom(1.5)');assert.equal(nodes.full.textContent,'Volledig scherm');assert.equal(nodes.factor.textContent,'1,5×');
assert(nodes.status.textContent.endsWith(' m breed'));
console.log('PASS Nederlandse bediening, laagstatus, schermweergave en decimale komma')
for(const side of ['Left','Right']){
 const menu=s.split('<select id="'+side+'">')[1].split('</select>')[0];
 assert.deepStrictEqual([...menu.matchAll(/value="(.*?)"/g)].map(m=>m[1]),['recent','dhmvOrtho','relief','sky','ferraris','atlas','atlasDetail','vdm','beverlo','air71','y24','grb']);
}
let success,failure,cleared=[];
context.navigator={geolocation:{
 watchPosition(ok,fail,options){success=ok;failure=fail;assert(options.enableHighAccuracy);return 0},
 clearWatch(id){cleared.push(id)}
}};
nodes.slide.value=38;nodes.slide.oninput();nodes.map.clientWidth=375;nodes.map.clientHeight=560;
run('expand(true);zoom(6)');
nodes.gps.onclick();
assert.equal(nodes.gps['aria-pressed'],'true');
const fix=(longitude,latitude,accuracy=12)=>({coords:{longitude,latitude,accuracy}});
success(fix(5.23338,51.1720475));
const point=nodes.gpsPoint;
assert(!point.hidden);
assert.equal(point.style.width,'1%');
for(const key of ['left','top'])assert(Math.abs(parseFloat(point.style[key])-50)<1e-6);
assert(Math.abs(run('cx')-.5)<1e-6);
success(fix(5.24,51.17));
assert(Math.abs(run('cx')-.5)<1e-6);
nodes.locate.onclick();
assert(Math.abs(run('cx')-parseFloat(point.style.left)/100)<1e-6);
run('zoom(9);expand(false)');aligned();
success(fix(4,51));assert(point.hidden&&nodes.locate.hidden);
assert(nodes.gpsStatus.textContent.includes('buiten'));
success(fix(5.24,51.17));assert(!point.hidden);
nodes.gps.onclick();assert(point.hidden&&nodes.gpsInfo.hidden);
assert.deepEqual(cleared,[0]);
const stale=success;
nodes.gps.onclick();stale(fix(5.24,51.17));assert(point.hidden);
failure({code:1});assert.equal(nodes.gps['aria-pressed'],'false');
assert(nodes.gpsStatus.textContent.includes('toestemming'));
context.window.isSecureContext=false;nodes.gps.onclick();assert(nodes.gpsStatus.textContent.includes('HTTPS'));
console.log('PASS laagvolgorde, gps in volledig scherm, positie, beweging, centreren, buitengebied, uitschakelen en foutmeldingen')
