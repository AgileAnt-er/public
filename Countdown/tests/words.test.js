const assert = require('node:assert/strict');
const store = new Map();
global.window = {localStorage:{
  getItem:key=>store.get(key) || null,
  setItem:(key,val)=>store.set(key,val)
}};
require('../data.js');
require('../finales.js');
require('../words.js');
const W = window.Words;
assert.ok(W.check('fiets','fietsklok').valid);
assert.ok(!W.check('fiets','fietklokk').valid);
assert.ok(!W.check('appel','apelkast').valid);
assert.ok(W.check('Ĳsblokje','ijSblokje').valid);
assert.ok(W.check('ideeën','ideeenzzz').valid);
assert.ok(!W.check('tv','tv').valid);
assert.ok(!W.check('a-b','ab').valid);
assert.ok(!W.check('Amsterdam','amsterdam').valid);
assert.equal(W.best('dnabsietf')[0],'FIETSBAND');
assert.ok(W.best('dnabsietf').length<=8);
W.block('fietsband');
assert.ok(!W.check('fietsband','dnabsietf').valid);
assert.ok(!W.best('dnabsietf').includes('FIETSBAND'));
W.allow('zzzzzzz');
assert.ok(W.check('zzzzzzz','zzzzzzz').valid);
assert.ok(!W.check('zzzzzzz','zzzzzz').valid);
assert.equal(W.best('zzzzzzz')[0], 'ZZZZZZZ');
delete require.cache[require.resolve('../words.js')];
require('../words.js');
assert.deepEqual(window.Words.list(),{allowed:['ZZZZZZZ'],blocked:['FIETSBAND']});
W.reset('fietsband');
W.reset('zzzzzzz');
assert.ok(W.check('fietsband','dnabsietf').valid);
const answers = new Set();
for (const _ of window.quizPuzzles) {
  const {answer,scrambled} = W.puzzle();
  assert.equal(answer.length,9);
  assert.notEqual(answer,scrambled);
  assert.deepEqual([...answer].sort(),[...scrambled].sort());
  assert.ok(!W.check(scrambled,scrambled).valid);
  assert.ok(W.accepts({answer},answer));
  answers.add(answer);
}
assert.equal(answers.size,window.quizPuzzles.length);
console.log('Woorden en finales OK');
// Simuleer herladen tussen partijen en controleer ook de cyclusgrens.
let previous;
for(let cycle=0;cycle<2;cycle++){
 const seen=new Set();
 for(let i=0;i<window.quizPuzzles.length;i++){
  if(i%250===0){
   delete require.cache[require.resolve('../words.js')];
   require('../words.js');
  }
  const {answer}=window.Words.puzzle();
  assert.notEqual(answer,previous);
  assert.ok(!seen.has(answer));
  previous=answer;seen.add(answer)
 }
}

const selected=new Set();
for(const puzzle of window.quizPuzzles){
 const rack=puzzle.clue.replace(/[^A-Z]/g,"");
 for(const word of puzzle.chosen){
  selected.add(word);
  assert.ok(W.accepts(puzzle,word));
 }
 for(const word of puzzle.answers){
  assert.ok(W.check(word,rack).valid);
  assert.ok(W.accepts(puzzle,word.toLowerCase()));
 }
 assert.ok(!W.accepts(puzzle,rack));
}
assert.equal(selected.size,1643);
assert.equal(window.quizPuzzles.length,1622);
