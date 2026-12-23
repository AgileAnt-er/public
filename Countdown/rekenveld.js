"use strict";
function currentWork(){
 g.work??=[];
 return g.work[g.active]??={steps:[],text:""}
}
function calcPanel(){
 return `<section class="calc">
 <div class="calcTop"><div id="available"></div>${btn("quick","Alleen uitkomst","compact")}</div>
 <div id="steps"></div>
 <div class="actions">
 <div class="expression"><div aria-hidden="true" id="mirror"></div>
 <input id="expression" autocomplete="off" spellcheck="false" maxlength="16" aria-label="Bewerking" value="${esc(currentWork().text)}"></div>
 ${primary("equal","=")}${btn("undoStep","Stap terug","compact")}${btn("clearSteps","Opnieuw","compact")}
 </div>
 <div id="feedback" aria-live="polite"></div></section>
 <div class="actions"><span id="verdict"></span>${btn("addResult","Poging toevoegen")}</div><div id="attempts"></div>`
}
function updateCalc(evaluate=false){
 const w=currentWork(),last=w.steps.at(-1),pool=last?.pool||g.cards.map(Number);
 const result=Calculation.check(pool,w.text);
 if(evaluate&&result.pool){
  w.steps.push(result);w.text="";render();return
 }
 const token=(text,bad)=>bad?'<mark>'+esc(text)+'</mark>':esc(text);
 $("#mirror").innerHTML=!w.text?'<span>Typ een som</span>':result.left===undefined?token(w.text,true):
 token(result.left,result.badLeft)+esc(result.op)+token(result.right,result.badRight);
 $("#available").innerHTML='Beschikbaar '+pool.map(n=>'<b>'+n+'</b>').join("");
 $("#steps").innerHTML=w.steps.map(s=>'<span>'+s.left+' '+s.op+' '+s.right+' = <strong>'+s.value+'</strong></span>').join("");
 $("#feedback").className=result.error?"invalid":"hint";
 $("#feedback").textContent=result.error||(evaluate?"Vul twee getallen en een bewerking in.":last&&!w.text?"Typ een bewerking om verder te gaan met "+last.value+", of begin een nieuwe som.":"Gebruik + − × ÷ en druk op = of Enter.");
 $("#expression").setAttribute("aria-invalid",String(!!result.error));
 $('[data-a="undoStep"]').disabled=!last&&!w.text;
 $('[data-a="clearSteps"]').disabled=!last&&!w.text;
 const add=$('[data-a="addResult"]');
 add.disabled=!last||!!w.text;
 add.textContent=last?"Poging toevoegen · "+last.value:"Poging toevoegen";
 save()
}
function typeCalc(el){
 const w=currentWork();
 const value=el.value.replace(/\s/g,"");
 const evaluate=value.endsWith("=");
 let text=evaluate?value.slice(0,-1):value;
 if(!w.text&&w.steps.length&&/^[+×xX*\/:−÷-]/.test(text))text=w.steps.at(-1).value+text;
 if(el.value!==text)el.value=text;
 w.text=text;
 updateCalc(evaluate)
}
