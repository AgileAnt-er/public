// Elke stap verbruikt twee afzonderlijke waarden, ook als ze gelijk zijn.
(function(root){
  function check(pool, text) {
    const match = /^(\d*)([+×xX*\/:−÷-]?)(\d*)$/.exec(text.replace(/\s/g,""));
    if (!match) return {error:"Gebruik één bewerking per stap."};
    const [,left,sign,right] = match;
    const op = sign.replace(/[xX*]/,"×").replace(/[/:]/,"÷").replace("-","−");
    const remaining = pool.slice();
    function take(token) {
      if (!token) return true;
      const i = remaining.indexOf(Number(token));
      if (i < 0) return false;
      remaining.splice(i,1);
      return true;
    }
    const badLeft = !take(left), badRight = !take(right);
    const status = {left,op,right,badLeft,badRight};
    if (badLeft || badRight)
      return {...status,error:(badLeft?left:right)+" is niet beschikbaar."};
    if (!left || !op || !right) return {...status,incomplete:true};
    const a=Number(left), b=Number(right);
    if (op==="−" && a<b) return {...status,error:"Een negatieve uitkomst mag niet."};
    if (op==="÷" && !b) return {...status,error:"Delen door nul kan niet."};
    if (op==="÷" && a%b) return {...status,error:"De uitkomst moet een geheel getal zijn."};
    const value = op==="+"?a+b:op==="−"?a-b:op==="×"?a*b:a/b;
    return {...status,value,pool:[...remaining,value]};
  }
  root.Calculation={check};
})(typeof window==="undefined"?globalThis:window);
