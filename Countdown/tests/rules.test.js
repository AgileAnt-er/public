const test = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
require("../rules.js");
const {schedule, score} = window.Rules;
const ok = value => ({value, valid: true});
const rejected = value => ({value, valid: false});

test("formats, final round and fresh schedules", () => {
  for (const [format, letters, numbers] of [["short", 4, 2], ["normal", 6, 3], ["long", 10, 4]]) {
    const rounds = schedule(format);
    assert.equal(rounds.pop(), "C");
    assert.equal(rounds.filter(x => x === "L").length, letters);
    assert.equal(rounds.filter(x => x === "N").length, numbers);
    assert.equal(schedule(format).length, letters + numbers + 1);
  }
  assert.deepEqual(schedule("free"), []);
});

test("letters score ties, rejected words and bonus correctly", () => {
  const answers = [ok("paarden"), ok("schapen"), ok("katten")];
  assert.deepEqual(score("L", answers), [7, 7, 0]);
  assert.deepEqual(score("L", answers, null, true), [7, 7, 6]);
  assert.deepEqual(score("L", [rejected("speelgoed"), ok("kat")]), [0, 3]);
  assert.deepEqual(score("L", [ok("speelgoed"), ok("schapen")]), [18, 0]);
  assert.deepEqual(score("L", [ok("ĳs"), ok("idee\u0308n")], null, true), [3, 5]);
});

test("strict numbers rank by distance, and reward tied leaders", () => {
  assert.deepEqual(score("N", ["499", "501", "502"].map(ok), 500), [9, 9, 0]);
  assert.deepEqual(score("N", [rejected("500"), ok("508"), ok("507")], 500), [0, 0, 3]);
  assert.deepEqual(score("N", ["489", "533"].map(ok), 500), [0, 0]);
});

test("relaxed numbers score boundaries on both sides", () => {
  for (const sign of [-1, 1]) {
    const answers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(d => ok(String(500 + sign * d)));
    assert.deepEqual(score("N", answers, 500, true), [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0]);
  }
});

test("missing and invalid entries never score", () => {
  for (const type of ["L", "N"]) {
    assert.deepEqual(score(type, [ok(" "), rejected("123"), null], 123), [0, 0, 0]);
  }
  assert.deepEqual(score("N", [ok("123.1"), ok("fout"), ok("121")], 123), [0, 0, 8]);
});

test("conundrum allows one winner or none in either mode", () => {
  for (const relaxed of [false, true]) {
    assert.deepEqual(score("C", [rejected(""), ok(""), rejected("")], null, relaxed), [0, 10, 0]);
    assert.deepEqual(score("C", [rejected(""), rejected("")], null, relaxed), [0, 0]);
  }
});
