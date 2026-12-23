const test=require("node:test");
const assert=require("node:assert/strict");
require("../calculation.js");
const {check}=globalThis.Calculation;
test("resultaten worden maar eenmaal gebruikt",()=>{
 const cards=[3,4,8,2,25,50];
 const first=check(cards,"3+4");
 assert.deepEqual(first.pool,[8,2,25,50,7]);
 const next=check(first.pool,"7*8");
 assert.equal(next.value,56);
 assert.equal(check(next.pool,"7x2").badLeft,true);
 assert.equal(check(next.pool,"56×2").value,112);
 assert.deepEqual(cards,[3,4,8,2,25,50]);
});
test("dubbele kaarten en gelijke tussenuitkomsten",()=>{
 assert.ok(check([4],"4+4").badRight);
 assert.equal(check([4,4],"4+4").value,8);
 assert.equal(check(check([3,4,7],"3+4").pool,"7×7").value,49);
});
test("ongeldige stappen gebruiken geen kaarten",()=>{
 for(const s of ["7/2","2-7","7/0","7+2+2","abc","7+","7+8"])assert.equal(check([7,2,0],s).pool,undefined);
 assert.equal(check([8,2],"8:2").value,4);
 assert.equal(check([8,2],"8−2").value,6);
});
