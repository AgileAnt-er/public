// Nederlandse Scrabble-verdeling zonder blanco's, per ronde opnieuw gevuld.
((root)=>{
  const counts=[6,2,2,5,18,2,3,2,4,2,3,3,3,10,6,2,1,5,5,5,3,2,2,1,1,2];
  const deck=counts.map((n,i)=>String.fromCharCode(65+i).repeat(n)).join("");
  function take(bag){
    return bag.splice(Math.floor(Math.random()*bag.length),1)[0];
  }
  function pool(letters,vowel){
    const matches=c=>"AEIOU".includes(c)===vowel;
    if(letters.length>=9||[...letters].filter(matches).length>=(vowel?5:6))return [];
    let remaining=deck;
    for(const c of letters)remaining=remaining.replace(c,"");
    return [...remaining].filter(matches);
  }
  function numbers(large){
    if(!Number.isInteger(large)||large<0||large>4)throw new RangeError("Kies 0 tot 4 grote kaarten.");
    const big=[25,50,75,100],small=Array.from({length:20},(_,i)=>1+i%10);
    return Array.from({length:6},(_,i)=>String(take(i<large?big:small)));
  }
  root.Draw={pool,letter:(letters,vowel)=>take(pool(letters,vowel))||"",numbers};
})(globalThis);
