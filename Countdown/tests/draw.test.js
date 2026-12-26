const test=require("node:test");
const assert=require("node:assert/strict");
require("../draw.js");
test("Nederlandse letterverdeling en grenzen",()=>{
 assert.equal(Draw.pool("",true).length,37);
 assert.equal(Draw.pool("",false).length,63);
 assert.equal(Draw.pool("E",true).filter(c=>c==="E").length,17);
 assert.ok(!Draw.pool("Q",false).includes("Q"));
 assert.equal(Draw.letter("AEIOU",true),"");
 assert.equal(Draw.letter("BCDFGH",false),"");
 for(let i=0;i<100;i++){
  let rack="";
  while(rack.length<9){
   const vowel=Math.random()<.5;
   rack+=Draw.letter(rack,vowel)||Draw.letter(rack,!vowel);
  }
  assert.match(rack,/^[^AEIOU]*([AEIOU][^AEIOU]*){3,5}$/);
  assert.equal(Draw.letter(rack,false)+Draw.letter(rack,true),"");
 }
});
test("zes geldige kaarten voor elke verdeling",()=>{
 for(let n=0;n<=4;n++)for(let i=0;i<100;i++){
  const cards=Draw.numbers(n).map(Number);
  assert.equal(cards.length,6);
  assert.equal(cards.filter(x=>x>10).length,n);
  for(const x of cards){
   assert.ok((x>=1&&x<=10)||[25,50,75,100].includes(x));
   assert.ok(cards.filter(y=>x===y).length<=(x>10?1:2));
  }
 }
});
