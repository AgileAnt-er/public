(() => {
  'use strict';
  const storageKey = 'quiz.words.v1';
  const normalize = word => String(word ?? '').trim().replace(/[ĳĲ]/g,'ij')
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
  const signature = word => [...word].sort().join('');
  const validForm = word => /^[A-Z]{1,9}$/.test(word);
  const dictionary = new Map();
  for (const word of window.quizLexicon.split(' ')) {
    dictionary.set(normalize(word), word.toUpperCase());
  }
  const allowed = new Set(), blocked = new Set();
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey));
    if (saved) {
      for (const word of saved.allowed) if (validForm(word)) allowed.add(word);
      for (const word of saved.blocked) if (validForm(word)) blocked.add(word);
    }
  } catch { /* Opslag kan uitgeschakeld zijn. */ }

  function list() {
    return { allowed: [...allowed].sort(), blocked: [...blocked].sort() };
  }
  function change(word, group) {
    const key = normalize(word);
    if (!validForm(key)) return false;
    allowed.delete(key);
    blocked.delete(key);
    if (group) group.add(key);
    try { window.localStorage.setItem(storageKey, JSON.stringify(list())); }
    catch { /* De lijst blijft beschikbaar voor deze sessie. */ }
    return true;
  }
  function fits(word, letters) {
    for (const c of word) {
      if (!letters.includes(c)) return false;
      letters = letters.replace(c, '');
    }
    return true;
  }
  function check(word, letters) {
    const key = normalize(word);
    if (!validForm(key)) return {valid:false, reason:'Gebruik 1 tot 9 letters, zonder spaties of leestekens.'};
    if (!fits(key, normalize(letters))) return {valid:false, reason:'Onvoldoende passende letters op het bord.'};
    if (blocked.has(key)) return {valid:false, reason:'Uitgesloten in je eigen woordenlijst.'};
    if (allowed.has(key)) return {valid:true, reason:'Goedgekeurd in je eigen woordenlijst.'};
    if (!dictionary.has(key)) return {valid:false, reason:'Niet gevonden in de woordenlijst.'};
    return {valid:true, reason:'Geldig woord'};
  }
  let index;
  function best(letters) {
    const rack = normalize(letters).replace(/[^A-Z]/g,'');
    if (!validForm(rack)) return [];
    if (!index) {
      index = new Map();
      for (const key of dictionary.keys()) {
        const sig = signature(key);
        if (!index.has(sig)) index.set(sig, []);
        index.get(sig).push(key);
      }
    }
    // Hoogstens 511 niet-lege combinaties bij negen tegels.
    const found = new Set();
    for (let mask = 1; mask < (1 << rack.length); mask++) {
      let subset = '';
      for (let i=0; i<rack.length; i++) if (mask & (1 << i)) subset += rack[i];
      for (const key of index.get(signature(subset)) || []) {
        if (!blocked.has(key)) found.add(dictionary.get(key));
      }
    }
    for (const key of allowed) if (fits(key, rack)) found.add(dictionary.get(key) || key);
    return [...found].sort((a,b) => b.length-a.length || a.localeCompare(b,'nl')).slice(0,8);
  }
  const puzzleKey = "taalgetal.puzzles.v1";
  let bag = [], last = "";
  try {
    const saved = JSON.parse(window.localStorage.getItem(puzzleKey));
    if (saved && Array.isArray(saved.bag)) {
      bag = saved.bag.filter(w=>window.quizPuzzles.includes(w));
      // Nieuwe opgaven sluiten achteraan aan op de oorspronkelijke 69.
      const priorSize = Number.isInteger(saved.size) ? saved.size : 69;
      bag.push(...window.quizPuzzles.slice(priorSize));
      last = saved.last;
    }
  } catch { /* Session-only when local storage is unavailable. */ }
  function puzzle() {
    if (!bag.length) bag = [...window.quizPuzzles];
    const options = bag.length>1 ? bag.filter(w=>w!==last) : bag;
    last = options[Math.floor(Math.random()*options.length)];
    bag.splice(bag.indexOf(last),1);
    try { window.localStorage.setItem(puzzleKey, JSON.stringify({bag,last,size:window.quizPuzzles.length})); } catch {}
    const answer = last.toUpperCase();
    const chars = [...answer];
    for (let i=chars.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [chars[i],chars[j]] = [chars[j],chars[i]];
    }
    if (chars.join('')===answer) chars.push(chars.shift());
    return {answer, scrambled:chars.join('')};
  }
  window.Words = { check, best, puzzle, list, allow:w=>change(w,allowed),
    block:w=>change(w,blocked), reset:w=>change(w) };
})();
