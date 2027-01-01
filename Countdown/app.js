"use strict";
const $=s=>document.querySelector(s), app=$("#app"), panel=$("#panel");
const esc=v=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const logo='Count<em>down</em>', labels={L:"Letters",N:"Cijfers",C:"Conundrum"};
const btn=(a,t,c="",attrs="")=>`<button data-a="${a}" class="${c}" ${attrs}>${t}</button>`;
const primary=(a,t)=>btn(a,t,"primary");
const key="taalgetal.v1";
let g, home=true, deadline, audio, track, timer, tick, musicURL;
try{g=JSON.parse(localStorage.getItem(key))}catch{}
if(g?.phase==="running")g.phase="paused";
const defaults=()=>({names:["Ploeg 1","Ploeg 2","Ploeg 3"],count:2,format:"normal",mode:"strict",L:30,N:30,C:30,sound:[true,true,true,true]});
let cfg=g?structuredClone(g.cfg):defaults();
cfg.starts=[0,0,0];
const save=()=>{try{localStorage.setItem(key,JSON.stringify(g))}catch{$("#storage")?.replaceChildren("Opslaan niet beschikbaar")}};
const names=()=>g.cfg.names.slice(0,g.cfg.count);
const totals=()=>names().map((_,i)=>g.history.reduce((sum,r)=>sum+r.points[i],g.cfg.starts?.[i]??0));
const leaders=()=>totals().flatMap((v,i)=>v===Math.max(...totals())?[i]:[]);
const round=()=>g.history.length+1;
function soundOn(){
 try{audio??=new AudioContext();audio.resume()}catch{}
}
function note(freq,d=.2,delay=0){
 if(!audio)return;
 const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+delay;
 o.frequency.value=freq;v.gain.setValueAtTime(.001,t);v.gain.exponentialRampToValueAtTime(.1,t+.012);v.gain.exponentialRampToValueAtTime(.001,t+d);
 o.connect(v).connect(audio.destination);o.start(t);o.stop(t+d);
}
function cue(i){
 if(!g.cfg.sound[i])return;
 [[523,392,262],[330,495,660],[523,659,784],[392,523,659,784,1046]][i].forEach((f,j)=>note(f,.38,j*.13));
}
let fileName="", db;
function setRecording(file){
 if(musicURL)URL.revokeObjectURL(musicURL);
 musicURL=file?URL.createObjectURL(file):null;
 fileName=file?.name||"";
}
function keepRecording(file){
 setRecording(file);
 try{
 const tx=db.transaction("files","readwrite"),store=tx.objectStore("files");
 if(file)store.put(file,"clock");else store.delete("clock");
 tx.onabort=()=>alert("Audio kon niet blijvend worden opgeslagen.");
 }catch{alert("De audiokeuze geldt alleen voor deze sessie.")}
 options()
}
try{
 const open=indexedDB.open("taalgetal.audio",1);
 open.onupgradeneeded=()=>open.result.createObjectStore("files");
 open.onsuccess=()=>{
 db=open.result;
 const read=db.transaction("files").objectStore("files").get("clock");
 read.onsuccess=()=>{if(!musicURL&&read.result)setRecording(read.result)}
 }
}catch{}
function stop(){clearInterval(timer);track?.pause()}
function play(){
 soundOn();stop();g.phase="running";deadline=performance.now()+g.left;tick=-1;render();
 if(g.cfg.sound[0]){
 const seconds=(g.baseTime||g.duration)/1000;
 const clip=track=new Audio(musicURL||("media/Countdown Clock "+seconds+" Seconds.mp3"));
 clip.loop=!!musicURL;
 clip.onloadedmetadata=()=>{
 if(clip!==track)return;
 if(!musicURL)clip.playbackRate=clip.duration/(g.duration/1000);
 clip.currentTime=((g.duration-g.left)/1000*clip.playbackRate)%clip.duration;
 };
 clip.play().catch(()=>{if(g.phase==="running"&&track===clip)$("#storage").textContent="Kan dit audiobestand niet afspelen."})
 }
 timer=setInterval(update,35);
}
function update(){
 g.left=Math.max(0,deadline-performance.now());
 if(!g.left){stop();g.phase="expired";render();return}
 const secs=Math.ceil(g.left/1000);
 if(secs!==tick){tick=secs;save();$("#sec").textContent=secs}
 const angle=(g.duration-g.left)*.006;
 $("#hand").setAttribute("transform","rotate("+angle+" 150 150)");
 $("#arc").setAttribute("stroke-dasharray",sweep(angle)+" 360");
}
function pause(){
 if(g.phase!=="running")return;
 update();if(!g.left)return;stop();g.phase="paused";render()
}
const sweep=angle=>angle%360||(angle?360:0);
function dial(left,duration){
 const angle=(duration-left)*.006;
 return `<svg class="dial" viewBox="0 0 300 300" role="img" aria-label="Aftelklok">
 <defs>
 <linearGradient id="rim" x2=".28" y2="1"><stop stop-color="#f8ffff"/><stop offset=".25" stop-color="#8297b8"/><stop offset=".55" stop-color="#45526e"/><stop offset=".85" stop-color="#d7eaff"/><stop offset="1" stop-color="#79879c"/></linearGradient>
 <radialGradient id="face"><stop stop-color="#fff"/><stop offset=".86" stop-color="#f6fbff"/><stop offset="1" stop-color="#bbcce1"/></radialGradient>
 <linearGradient id="blue" x2="0" y2="1"><stop stop-color="#2265ad"/><stop offset="1" stop-color="#092858"/></linearGradient></defs>
 <circle cx="150" cy="150" r="146" fill="url(#blue)" stroke="url(#rim)" stroke-width="6"/>
 <circle cx="150" cy="150" r="133" fill="url(#face)" stroke="url(#rim)" stroke-width="4"/>
 <circle id="arc" cx="150" cy="150" r="65.5" fill="none" stroke="#ffe05a" stroke-width="131" pathLength="360" stroke-dasharray="${sweep(angle)} 360" transform="rotate(-90 150 150)"/>
 <path d="M150 19V281M19 150H281" stroke="#6781a1" stroke-width="1.2"/>
 ${Array.from({length:60},(_,i)=>`<path d="M150 21v${i%5?7:19}" stroke="#0a2956" stroke-width="${i%5?1.6:4.7}" transform="rotate(${i*6} 150 150)"/>`).join("")}
 <g id="hand" transform="rotate(${angle} 150 150)"><path d="M145 162L148 25L150 18L152 25L155 162Z" fill="#09264f"/></g>
 <circle cx="150" cy="150" r="9" fill="#0c3262" stroke="url(#rim)" stroke-width="2"/><circle cx="150" cy="150" r="3" fill="#ecf7ff"/></svg>`
}
function choices(field,items){
 return '<div class="choices">'+Object.entries(items).map(([v,t])=>btn("set:"+field+":"+v,t,"choice"+(cfg[field]==v?" active":""),'aria-pressed="'+(cfg[field]==v)+'"')).join("")+'</div>'
}
function times(c){
 return '<div class="row">'+Object.entries(labels).map(([k,t])=>`<label class="field">${t}<select data-time="${k}">${[30,45,60,90].map(n=>`<option value="${n}" ${n===c[k]?"selected":""}>${n} sec</option>`).join("")}</select></label>`).join("")+'</div>'
}
function tools(){return `<div class="row compact">${btn("rules","Spelregels","plain")}${btn("options","Instellingen","plain")}${btn("full",document.fullscreenElement?"Verklein":"⛶  Volledig scherm")}</div>`}
function setup(){
 cfg.draw??="manual";
 app.innerHTML=`<header><div class="logo">${logo}</div>${tools()}</header>
 <div class="setup"><div class="brand">${dial(cfg.L*1000,cfg.L*1000)}<h1>${logo}</h1><p class="eyebrow">Negen letters · Zes getallen</p></div>
 <div class="form"><div class="line"><h2>Nieuw spel</h2>${g?btn("resume","Spel hervatten"):""}</div>
 <div class="field"><label>Ploegen</label>${choices("count",{2:"Twee",3:"Drie"})}
 <div class="row">${cfg.names.slice(0,cfg.count).map((n,i)=>`<input data-name="${i}" aria-label="Ploeg ${i+1}" maxlength="24" value="${esc(n)}">`).join("")}</div></div>
 <label class="field starts">Startpunten per ploeg
 <span class="row">${cfg.names.slice(0,cfg.count).map((n,i)=>`<input type="number" min="0" step="1" data-start="${i}" aria-label="Startpunten ploeg ${i+1}" value="${cfg.starts[i]}">`).join("")}</span></label>
 <div class="field"><label>Kaarten trekken</label>${choices("draw",{manual:"Handmatig",auto:"Automatisch"})}
 <small>${cfg.draw==="auto"?"Kies per letter de soort en bij cijfers het aantal grote kaarten.":"Trek fysieke kaarten en voer ze zelf in."}</small></div>
 <div class="field"><label>Spelvorm</label>${choices("format",{short:"Kort",normal:"Standaard",long:"Lang",free:"Vrij"})}
 <small>${cfg.format==="free"?"Kies zelf de volgorde en het aantal rondes.":Rules.schedule(cfg.format).length+" rondes inclusief finale"}</small></div>
 <div class="field"><label>Puntentelling</label>${choices("mode",{strict:"Strikt",relaxed:"Relaxed"})}
 <small>${cfg.mode==="strict"?"Alleen de beste ploegen per ronde scoren.":"Elke ploeg scoort voor haar eigen antwoord."}</small></div>
 ${times(cfg)}<div class="error" role="alert"></div>${primary("new","Start spel  →")}</div></div>`
}
function prepare(type,tie=false){
 const duration=g.cfg[type]*1000;
 Object.assign(g,{type,tie,duration,baseTime:null,active:0,calc:false,work:[],attempts:null,draft:"",override:null,left:duration,phase:"ready",letters:"",cards:Array(6).fill(""),target:"",puzzle:null,excluded:[],chooser:g.history.filter(r=>r.type!=="C").length%g.cfg.count,answers:names().map(()=>({value:"",valid:false}))});
 render()
}
function next(){
 if(g.cfg.format==="free"){g.phase="choose";render()}
 else if(g.schedule[g.history.length])prepare(g.schedule[g.history.length]);
 else finish()
}
function finish(){g.phase="end";render();cue(3)}
function scores(){
 return '<div class="teams">'+names().map((n,i)=>`<div class="team ${g.phase==="ready"&&g.type!=="C"&&g.chooser===i?"turn":""}"><span>${esc(n)}</span><b>${totals()[i]}</b></div>`).join("")+'</div>'
}
function tiles(){
 return Array.from({length:9},(_,i)=>`<span class="tile ${i===g.letters.length?"next":""}">${g.letters[i]||""}</span>`).join("")
}
function board(ready){
 if(g.type==="C"&&ready)return "";
 if(g.cfg.draw==="auto")ready=false;
 if(g.type!=="N")return ready?`<div class="letters"><div class="board">${tiles()}</div><input id="letters" aria-label="Negen letters" autocomplete="off" value="${g.letters}"></div>`:`<div class="board">${tiles()}</div>`;
 return '<div class="board">'+[...g.cards,g.target].map((v,i)=>{
 const c="tile "+(i===6?"target":"num");
 return ready?`<input class="${c}" aria-label="${i===6?"Doelgetal":"Kaart "+(i+1)}" data-card="${i}" inputmode="numeric" maxlength="3" value="${v}">`:`<span class="${c}">${v}</span>`
 }).join("")+'</div>'
}
const points=()=>Rules.score(g.type,g.answers,+g.target,g.cfg.mode==="relaxed");
const eligible=()=>names().map((_,i)=>i).filter(i=>(!g.tie||leaders().includes(i)));
const actions=(...items)=>'<div class="actions">'+items.join("")+'</div>';
function drawControls(){
 const chooser=btn("chooser","Andere ploeg","plain");
 if(g.type==="L"){
  const pick=(v,label)=>btn(v?"vowel":"consonant",label,"",Draw.pool(g.letters,v).length?"":"disabled");
  return actions(chooser,pick(true,"Klinker"),pick(false,"Medeklinker"),
   btn("undoDraw","Stap terug","plain",g.letters?"":"disabled"),
   btn("start","▶  Start de klok","primary",g.letters.length===9?"":"disabled"));
 }
 if(!g.cards[0])return actions(chooser,...Array.from({length:5},(_,i)=>btn("drawNumbers:"+i,i+" groot · "+(6-i)+" klein")));
 if(!g.target)return actions(chooser,btn("resetDraw","Opnieuw kiezen"),primary("target","Loot doelgetal"));
 return actions(chooser,btn("resetDraw","Opnieuw kiezen"),btn("target","Nieuw doelgetal"),primary("start","▶  Start de klok"));
}
function stage(){
 const ready=g.phase==="ready",running=g.phase==="running",c=g.type==="C";
 if(ready)return `<div class="prep"><div class="prompt">${c?"De letters verschijnen zodra de klok start.":esc(names()[g.chooser])+" kiest de kaarten"}</div>
 <label class="override">Klok <select id="duration">${[30,45,60,90].map(t=>'<option value="'+t+'" '+(g.duration===1000*t?'selected':'')+'>'+t+' sec</option>').join("")}</select></label>
 ${board(true)}${g.type==="L"?'<div class="board blanks">'+answerTiles("").html+'</div>':""}
 ${!c&&g.cfg.draw==="auto"?drawControls():actions(!c?btn("chooser","Andere ploeg","plain"):"",g.type==="N"?btn("target","Loot doelgetal"):"",primary("start","▶  Start de klok"))}
 <div class="error" role="alert"></div></div>`;
 let controls;
 if(g.phase==="expired")controls=actions(btn(c?"finalAnswer":"done",c?"Naar oplossing →":"Naar antwoorden →","compact"));
 else if(running)controls=actions(btn("pause",c?"Stop de klok":"Ⅱ  Pauze","compact"));
 else if(c)controls=actions(...eligible().map(i=>btn("buzz:"+i,esc(names()[i])+" antwoordt")),primary("start","Hervat"));
 else controls=actions(primary("start","Hervat"),btn("extra","+ 10 sec"),btn("restart","Opnieuw"),btn("done","Naar antwoorden"));
 return dial(g.left,g.duration)+'<div class="time"><span id="sec">'+Math.ceil(g.left/1000)+'</span> sec</div>'+board(false)+controls
}
function answerTiles(value){
 let rack=g.letters,missing=false;
 const word=value.toUpperCase().replaceAll("Ĳ","IJ").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const html=Array.from({length:9},(_,i)=>{
 const ch=word[i]||"",fits=rack.includes(ch);
 if(fits)rack=rack.replace(ch,"");else missing=true;
 return '<span class="tile '+(!fits?"missing":i===word.length?"next":"")+'">'+(fits?esc(ch):"")+'</span>'
 }).join("");
 return {html,missing:missing||word.length>9}
}
function draftAnswer(){
 const value=g.draft||"";
 if(g.type==="N")return {value,valid:!!value};
 const result=Words.check(value,g.letters),tiles=answerTiles(value);
 return {value,valid:!tiles.missing&&(g.override??result.valid),...tiles,reason:result.reason}
}
function initAnswers(){
 g.active??=0;g.draft??="";
 g.attempts??=g.answers.map(a=>a.value?[a]:[]);
}
function bestAnswers(){
 const draft=draftAnswer();
 return g.attempts.map((list,i)=>{
 const items=i===g.active?[...list,draft]:list;
 const rank=a=>g.type==="L"?a.value.replace(/[ĳĲ]/g,"ij").length:-Math.abs(+a.value-g.target);
 return items.reduce((best,a)=>a.valid&&(!best.valid||rank(a)>rank(best))?a:best,{value:"",valid:false})
 })
}
function record(){
 const {value,valid}=draftAnswer();
 if(value)g.attempts[g.active].push({value,valid});
 g.draft="";g.override=null;g.answers=bestAnswers()
}
function answerScreen(){
 initAnswers();
 const letters=g.type==="L",calc=!letters&&g.calc;
 const revealing=letters&&g.shown;
 const choices=revealing?Words.best(g.letters):[];
 const alternatives=choices.slice(1).filter(w=>w.length===choices[0].length);
 const explanation=choices.length?"Langste woord · "+choices[0].length+" letters"+(alternatives.length?"　Ook mogelijk · "+alternatives.map(esc).join(" · "):""):"Geen passend woord gevonden.";
 const input='<input id="attempt" aria-label="Antwoord" autocomplete="off" maxlength="'+(letters?9:12)+'" '+(letters?'':'inputmode="numeric" placeholder="Uitkomst"')+' value="'+esc(g.draft)+'">';
 return board(false)+(letters?'<div class="letters"><div class="board" id="solutionTiles"></div>'+(revealing?"":input)+'</div>':'')+
 '<div id="teamsInput" class="actions"></div>'+(calc?calcPanel():revealing?'<div class="actions gold">'+explanation+'</div>':'<div class="actions">'+(letters?"":input+btn("calc","Rekenveld"))+
 '<span id="verdict"></span>'+btn("record","Poging toevoegen ↵")+'</div><div id="attempts"></div>')+
 actions(revealing?btn("back","Antwoorden wijzigen"):btn("show","Toon oplossing"),primary("commit","Punten toekennen"))
}
function assess(){
 initAnswers();
 const a=draftAnswer(),best=bestAnswers(),p=Rules.score(g.type,best,+g.target,g.cfg.mode==="relaxed");
 $("#teamsInput").innerHTML=names().map((n,i)=>btn("select:"+i,esc(n)+" · "+(esc(best[i].value)||"—")+"　+"+p[i],i===g.active?"selected":"")).join("");
 if(g.type==="L"){
 if(g.shown){
 $("#solutionTiles").innerHTML=answerTiles(Words.best(g.letters)[0]||"").html;
 return
 }
 $("#solutionTiles").innerHTML=a.html;
 $("#verdict").innerHTML=!a.value?"Typ een woord in de onderste rij":a.missing?'<span class="bad">× Letter ontbreekt · 0 punten</span>':btn("judge",a.valid?"✓ Geldig":"× Afgekeurd",a.valid?"ok":"bad")+btn("remember","Oordeel bewaren","plain compact")
 }else{
 const value=a.value||best[g.active].value;
 const pts=Rules.score("N",[{value,valid:true}],+g.target,true)[0];
 $("#verdict").textContent=value?(a.value?"":"Beste poging · ")+value+" · "+pts+(pts===1?" punt":" punten")+(g.cfg.mode==="strict"?" vóór vergelijking":""):g.calc?"":"Voer de uitkomst in";
 }
 if(g.type==="N"&&g.calc)updateCalc();
 else $('[data-a="record"]').disabled=!a.value;
 $("#attempts").innerHTML=g.attempts[g.active].map((x,i)=>btn("remove:"+i,esc(x.value)+" ×","compact "+(x.valid?"":"bad"))).join(" ");
 save()
}
function solution(){
 if(g.type==="L"){
 const words=Words.best(g.letters);
 return '<h2>Uit de woordenlijst</h2>'+(words.length?words.map(w=>esc(w)+" <small>"+w.length+"</small>").join("　"):"Geen woorden gevonden.")
 }
 if(g.type==="C"){
 const p=g.puzzle,accepted=p.answers||[p.answer];
 const shown=accepted.find(a=>Words.accepts({answer:a},p.solved||p.answer))||p.answer;
 const other=accepted.filter(a=>a!==shown);
 return '<h2>De oplossing</h2><strong>'+esc(shown)+'</strong>'+(other.length?'<br><small>Ook geldig · '+other.map(esc).join(" · ")+'</small>':"")
 }
 const s=Numbers.solve(g.cards.map(Number),+g.target);
 return '<h2>'+(s.value==g.target?"Exact bereikt":"Dichtst mogelijk · afwijking "+Math.abs(s.value-g.target))+'</h2>'+(s.steps.join("<br>")||s.value)
}
function content(){
 switch(g.phase){
 case "choose":return '<h2>Kies een ronde</h2>'+actions(...Object.keys(labels).map(k=>btn("pick:"+k,labels[k])),btn("end","Spel eindigen","plain"));
 case "end":return '<p class="eyebrow">'+(leaders().length>1?"Gedeelde overwinning":"Winnaar")+'</p><h1>'+leaders().map(i=>esc(names()[i])).join(" &amp; ")+'</h1>'+actions(leaders().length>1?primary("tie","Extra Conundrum"):"",btn("home","Nieuw spel"));
 case "between":return '<h2>Ronde '+g.history.length+' afgerond</h2>'+g.history.at(-1).points.map((p,i)=>esc(names()[i])+" <b class='gold'>+"+p+"</b>").join("　")+actions(primary("next",g.cfg.format!=="free"&&round()>g.schedule.length?"Eindstand":"Volgende ronde →"),btn("undo","Ronde heropenen","plain"));
 case "answers":return answerScreen();
 case "reveal":return board(false)+'<div class="section">'+(g.shown?'<div class="result">'+solution()+'</div>':'<h2>Tijd om</h2>')+actions(g.shown?"":btn("show","Toon oplossing"),g.type!=="C"?btn("back","Antwoorden wijzigen"):"",primary("commit","Punten toekennen"))+'</div>';
 default:return stage()
 }
}
function render(){
 if(home)return setup();
 save();
 const p=g.phase,active=!["end","choose","between"].includes(p);
 const clock=["running","paused","expired"].includes(p);
 app.innerHTML=`<header class="gamehead"><div class="logo">${logo}</div><div class="cap">${active?(g.tie?"Beslissing":"Ronde "+round()+(g.schedule.length?" / "+g.schedule.length:""))+" · "+labels[g.type]:p==="end"?"Eindstand":"Tussenstand"}</div><div class="row compact">${btn("history","Scores","plain")}${tools()}</div></header>
 <div class="game ${p} ${p==="answers"&&g.calc?"calculating":""}">${clock?"":scores()}${content()}<small id="storage"></small></div>`;
 if(p==="answers"){assess();$("#attempt, #expression")?.focus({preventScroll:true})}
 if(p==="ready")$("#letters, [data-card]")?.focus({preventScroll:true})
}
function error(msg){$(".error").textContent=msg}
function start(){
 if(g.type==="N"&&g.cfg.draw==="auto"&&!g.target)return;
 if(g.type==="L"&&g.letters.length!==9)return error("Vul negen letters in.");
 if(g.type==="L"&&g.phase==="ready"&&!/^[^AEIOU]*([AEIOU][^AEIOU]*){3,5}$/.test(g.letters)&&!confirm("Gewoonlijk kies je drie tot vijf klinkers. Toch starten?"))return;
 if(g.type==="N"){
 const nums=g.cards.map(Number);
 if(nums.some(n=>!(n>=1&&n<=10||[25,50,75,100].includes(n))||nums.filter(v=>v===n).length>(n<=10?2:1)))return error("Gebruik zes kaarten uit de set van 1–10 (elk twee keer) en 25, 50, 75, 100 (elk één keer).");
 if(+g.target<100||+g.target>999)return error("Vul een doelgetal van 100 tot 999 in of laat het loten.")
 }
 if(g.type==="C"&&!g.puzzle){g.puzzle=Words.puzzle();g.letters=g.puzzle.scrambled}
 if(g.phase==="ready")g.baseTime=g.duration;
 g.shown=false;play()
}
function commit(){
 const p=points(),{type,letters,cards,target,puzzle,answers,tie,chooser,duration}=g;
 g.history.push({type,letters,cards,target,puzzle,answers,tie,chooser,duration,attempts:g.attempts,points:p});
 if(p.some(Boolean))cue(2);
 g.phase="between";render()
}
function popup(title,body){
 panel.innerHTML='<div class="line"><h2>'+title+'</h2>'+btn("close","Sluiten")+'</div>'+body;
 panel.showModal()
}
function options(){
 const c=home?cfg:g.cfg;
 popup("Instellingen",times(c)+'<p class="hint">Een andere tijd geldt meteen voor een ongestarte ronde, anders vanaf de volgende ronde.</p><h3>Geluid</h3>'+["Klokgeluid","Doelgetal","Punten","Winnaar"].map((t,i)=>`<label class="line">${t}<input type="checkbox" data-sound="${i}" ${c.sound[i]?"checked":""}></label>`).join("")+'<label>Klokopname · '+esc(fileName||"automatisch per klokduur")+'<input type="file" id="music" accept="audio/*"></label>'+(musicURL?btn("defaultMusic","Gebruik de vier klokopnames"):"")+actions(btn("dict","Eigen woordenlijst"),home?"":btn("home","Naar startscherm"),!home&&g.cfg.format==="free"?btn("end","Spel eindigen"):""))
}
function dictionary(){
 const list=Words.list();
 popup("Eigen woordenlijst",'<p><input id="custom" maxlength="12" placeholder="Woord"></p>'+actions(btn("allow","Toelaten"),btn("block","Uitsluiten"))+'<p id="notice"></p>'+["allowed","blocked"].map((k,i)=>'<h3>'+["Toegelaten","Uitgesloten"][i]+'</h3>'+list[k].map(w=>btn("reset:"+w,esc(w)+" ×","compact")).join(" ")).join("")+'<p class="hint">Klik op een woord om de uitzondering te verwijderen. Woordbron <a href="woordenboek/LICENSE.txt" target="_blank">OpenTaal</a>.</p>')
}
function historyPanel(){
 if(!g.history.length)return popup("Scores corrigeren","Nog geen rondes gespeeld.");
 const headers=names().map(n=>`<th scope="col">${esc(n)}</th>`).join("");
 const rows=g.history.map((r,j)=>{
  const cells=r.points.map((p,i)=>`<td><input type="number" min="0" max="99" aria-label="${esc(names()[i])} ronde ${j+1}" data-score="${j}:${i}" value="${p}"></td>`).join("");
  return `<tr><th scope="row">${j+1}. ${labels[r.type]}</th>${cells}</tr>`;
 }).join("");
 popup("Scores corrigeren",`<div class="history"><table><thead><tr><th scope="col">Ronde</th>${headers}</tr></thead><tbody>${rows}</tbody></table></div>`+
 actions(primary("saveScores","Opslaan"),btn("undo","Laatste ronde heropenen")))
}
function rules(){
 popup("Spelregels",'<h3>Letters</h3><p>Kies negen letters met drie tot vijf klinkers. Maak het langste Nederlandse woord. Elke tegel telt één keer. IJ telt als I en J. Geen eigennamen of afkortingen. Eén punt per letter, 18 voor negen.</p><h3>Cijfers</h3><p>Benader het doel met maximaal zes kaarten. Gebruik +, −, × en ÷ zonder breuken of negatieve tussenstappen. Exact levert 10 punten op. Elke stap boven of onder het doel kost één punt. Vanaf 10 ernaast krijg je nul punten.</p><h3>Punten</h3><p>Strikt beloont alleen de beste geldige antwoorden, ook bij gelijkspel. Relaxed beloont elke geldige prestatie.</p><h3>Conundrum</h3><p>Roep stop en los het anagram op voor 10 punten. Fout? Alle ploegen mogen opnieuw antwoorden.</p><small>Spatie start en stopt de klok. Bij invoer start Enter de ronde.</small>')
}
panel.onclose=()=>{
 if(!home&&g.phase==="answers")assess()
};
document.addEventListener("input",e=>{
 const el=e.target,d=el.dataset;
 if(d.start!=null)cfg.starts[d.start]=el.value===""?0:+el.value;
 if(d.name!=null)cfg.names[d.name]=el.value;
 if(el.id==="letters"){
 g.letters=el.value=el.value.toUpperCase().replaceAll("Ĳ","IJ").normalize("NFD").replace(/[^A-Z]/g,"").slice(0,9);
 $(".board").innerHTML=tiles();save()
 }
 if(d.card!=null){
 const v=el.value=el.value.replace(/\D/g,"");
 if(d.card==="6")g.target=v;else g.cards[d.card]=v;save()
 }
 if(el.id==="expression")return typeCalc(el);
 if(el.id==="attempt"){
 if(g.type==="N")el.value=el.value.replace(/\D/g,"");
 g.draft=el.value;g.override=null;assess()
 }
 if(el.id==="guess"){
 const word=el.value.trim().toUpperCase().replaceAll("Ĳ","IJ").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 $("#verdict").innerHTML=!word?"":Words.accepts(g.puzzle,word)?primary("right:"+d.team,"Juist · 10 punten"):btn("wrong:"+d.team,"Fout")
 }
});
document.addEventListener("change",e=>{
 const el=e.target,d=el.dataset,c=home?cfg:g.cfg;
 if(el.id==="duration"){g.left=g.duration=+el.value*1000;save()}
 if(d.time){
 c[d.time]=+el.value;
 if(!home&&g.phase==="ready"&&g.type===d.time)g.duration=g.left=+el.value*1000;
 render()
 }
 if(d.sound!=null){c.sound[d.sound]=el.checked;if(!home)save()}
 if(el.id==="music"&&el.files[0]){
 keepRecording(el.files[0])
 }
});
document.addEventListener("click",async e=>{
 const el=e.target.closest("[data-a]");if(!el)return;
 const [a,k,v]=el.dataset.a.split(":"),i=+k;
 soundOn();
 if(a==="full"){
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{alert("Gebruik F11 voor volledig scherm.")}return
 }
 if(["rules","options","history"].includes(a)&&!home)pause();
 switch(a){
 case "rules":return rules();
 case "close":return panel.close();
 case "options":return options();
 case "defaultMusic":return keepRecording(null);
 case "dict":return dictionary();
 case "reset":case "allow":case "block":
 if(!Words[a](k||$("#custom").value))return $("#notice").textContent="Gebruik één tot negen letters.";
 if(!home&&g.phase==="answers"&&g.type==="L")g.override=null;
 return dictionary();
 case "history":return historyPanel();
 case "saveScores":
 if([...panel.querySelectorAll("input")].some(input=>!input.value||!input.reportValidity()))return;
 panel.querySelectorAll("input").forEach(input=>{const [r,t]=input.dataset.score.split(":");g.history[r].points[t]=+input.value});
 panel.close();break;
 case "home":panel.close();stop();home=true;cfg=structuredClone(g.cfg);cfg.starts=[0,0,0];break;
 case "resume":home=false;break;
 case "set":cfg[k]=k==="count"?+v:v;break;
 case "new":{
 if([...app.querySelectorAll("[data-start]")].some(el=>!el.checkValidity()||!Number.isSafeInteger(+el.value)))return error("Gebruik hele, niet-negatieve startpunten.");
 const ns=cfg.names.slice(0,cfg.count).map(n=>n.trim().toLowerCase());
 if(ns.includes("")||new Set(ns).size!==ns.length)return error("Geef elke ploeg een eigen naam.");
 if(g&&g.phase!=="end"&&!confirm("Het bewaarde spel vervangen door een nieuw spel?"))return;
 home=false;g={cfg:structuredClone(cfg),history:[],schedule:Rules.schedule(cfg.format)};return next()
 }
 case "pick":return prepare(k);
 case "next":if(g.tie)return finish();return next();
 case "end":panel.close();return finish();
 case "tie":return prepare("C",true);
 case "chooser":g.chooser=(g.chooser+1)%g.cfg.count;break;
 case "vowel":case "consonant":g.letters+=Draw.letter(g.letters,a==="vowel");break;
 case "undoDraw":g.letters=g.letters.slice(0,-1);break;
 case "resetDraw":g.cards=Array(6).fill("");g.target="";break;
 case "drawNumbers":g.cards=Draw.numbers(i);g.target="";break;
 case "target":
 g.target=String(100+Math.floor(Math.random()*900));cue(1);break;
 case "start":return start();
 case "pause":return pause();
 case "extra":g.duration+=10000;g.left+=10000;break;
 case "restart":g.left=g.duration=g.cfg[g.type]*1000;g.phase="ready";break;
 case "done":g.phase="answers";break;
 case "select":g.shown=false;record();g.active=i;break;
 case "calc":record();g.calc=true;break;
 case "quick":g.calc=false;break;
 case "equal":updateCalc(true);$("#expression").focus();return;
 case "undoStep":{
 const w=currentWork();
 if(w.text)w.text="";else w.steps.pop();
 break
 }
 case "clearSteps":g.work[g.active]={steps:[],text:""};break;
 case "addResult":{
 const w=currentWork();
 if(w.text||!w.steps.length)return;
 g.draft=String(w.steps.at(-1).value);record();
 g.work[g.active]={steps:[],text:""};break
 }
 case "record":record();break;
 case "remove":g.attempts[g.active].splice(i,1);g.answers=bestAnswers();break;
 case "judge":g.override=!draftAnswer().valid;assess();$("#attempt").focus();return;
 case "remember":{
 const ans=draftAnswer();
 if(!Words[ans.valid?"allow":"block"](ans.value))return alert("Gebruik één tot negen letters.");
 assess();$("#attempt").focus();return
 }
 case "buzz":
 popup(esc(names()[i]),'<p>Typ het antwoord. Bij een fout gaat de klok verder.</p><input id="guess" data-team="'+i+'" maxlength="12" placeholder="Antwoord" autocomplete="off"><p id="verdict"></p>');
 $("#guess").focus();return;
 case "right":g.puzzle.solved=$("#guess").value.trim().toUpperCase();panel.close();g.answers[i].valid=true;g.phase="reveal";g.shown=true;break;
 case "wrong":panel.close();return play();
 case "finalAnswer":g.phase="reveal";g.shown=true;break;
 case "show":if(g.phase==="answers")record();if(g.type!=="L")g.phase="reveal";g.shown=true;break;
 case "back":g.shown=false;g.phase="answers";break;
 case "commit":
 if(g.type==="N"&&g.work?.some(w=>w&&(w.steps.length||w.text))&&!confirm("Er staan nog berekeningen die niet als poging zijn toegevoegd. Alleen de toegevoegde pogingen tellen mee. Toch afronden?"))return;
 if(g.phase==="answers")record();return commit();
 case "undo":{
 if(g.phase!=="between"&&!confirm("De huidige ronde verlaten en de vorige heropenen?"))return;
 panel.close();const r=g.history.pop();Object.assign(g,r,{calc:false,work:[],attempts:r.attempts||null,baseTime:null,draft:"",active:0,override:null,phase:r.type==="C"?"ready":"answers",left:r.duration,excluded:[],shown:false});
 if(r.type==="C")g.answers.forEach(a=>a.valid=false);
 break
 }
 }
 render()
});
document.addEventListener("fullscreenchange",()=>{const b=$('[data-a="full"]');if(b)b.textContent=document.fullscreenElement?"Verklein":"⛶  Volledig scherm"});
document.addEventListener("keydown",e=>{
 if(e.repeat)return;
 if(e.key==="Enter"&&e.target.id==="guess"){e.preventDefault();$("#verdict button")?.click();return}
 if(home||panel.open)return;
 if(e.target.id==="expression"&&["Enter","="].includes(e.key)){e.preventDefault();updateCalc(true);return}
 if(e.key==="Enter"&&e.target.id==="attempt"){e.preventDefault();record();render();return}
 if(e.code==="Space"&&(!e.target.matches("input,select")||e.target.id==="letters"||e.target.dataset.card!=null)){
 e.preventDefault();if(g.phase==="running")pause();else if(["ready","paused"].includes(g.phase))start();
 }
 if(e.key==="Enter"&&g.phase==="ready"&&e.target.matches("input")){e.preventDefault();start()}
});
window.addEventListener("pagehide",()=>{if(!home)pause()});
render();
