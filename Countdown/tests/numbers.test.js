const test = require("node:test");
const assert = require("node:assert/strict");
require("../numbers.js");
const {solve} = globalThis.Numbers;

// Speel de getoonde berekening opnieuw met alleen de beschikbare kaarten.
function checked(cards, target) {
  const result = solve(Object.freeze(cards), target);
  const pool = cards.slice();
  for (const step of result.steps) {
    const [, a, op, b, value] = /^(\d+) ([+−×÷]) (\d+) = (\d+)$/.exec(step);
    for (const n of [+a, +b]) {
      const index = pool.indexOf(n);
      assert.ok(index >= 0, "Ontbrekende kaart in " + step);
      pool.splice(index, 1);
    }
    assert.ok(+value > 0);
    assert.equal(+value, {"+": +a + +b, "−": a - b, "×": a * b, "÷": a / b}[op]);
    pool.push(+value);
  }
  assert.ok(pool.includes(result.value));
  if (result.steps.length) assert.equal(pool.at(-1), result.value);
  return result;
}

test("exacte oplossingen, inclusief grote tussenresultaten", () => {
  assert.equal(checked([75, 2, 5, 6, 1, 4], 273).value, 273);
  assert.equal(checked([25, 50, 75, 100, 3, 6], 952).value, 952);
  assert.equal(checked([100, 75, 50, 25, 9, 10], 983).value, 983);
  assert.deepEqual(checked([100, 1, 2, 3, 4, 5], 100), {value: 100, steps: []});
});

test("dubbele kaarten en onhaalbaar doel", () => {
  assert.equal(checked([1, 1, 2, 2, 3, 3], 999).value, 81);
  assert.equal(checked([9, 9], 81).value, 81);
  assert.equal(checked([9, 8], 70).value, 72);
});

test("controleer afstand en minimaal aantal stappen onafhankelijk", () => {
  // Brute kracht: vervang telkens twee kaarten door één resultaat.
  for (const cards of [[5, 7, 8, 9], [1, 1, 10, 25], [2, 3, 6, 50]]) {
    const found = new Map();
    function visit(pool, count) {
      for (const n of pool) found.set(n, Math.min(found.get(n) ?? Infinity, count));
      pool.forEach((a, i) => pool.forEach((b, j) => {
        if (i === j) return;
        const rest = pool.filter((_, k) => k !== i && k !== j);
        for (const n of [a + b, a - b, a * b, a / b]) {
          if (n > 0 && Number.isInteger(n)) visit([...rest, n], count + 1);
        }
      }));
    }
    visit(cards, 0);
    for (let target = 1; target <= 999; target += 7) {
      const result = checked(cards, target);
      const distance = Math.abs(result.value - target);
      for (const [value, steps] of found) {
        const diff = Math.abs(value - target);
        assert.ok(distance < diff || (distance === diff && result.steps.length <= steps));
      }
    }
  }
});

test("ongeldige invoer", () => {
  for (const cards of [[], [0], [1.25], [-3], [1, 2, 3, 4, 5, 6, 7]]) {
    assert.throws(() => solve(cards, 100), RangeError);
  }
  assert.throws(() => solve([2, 3], NaN), RangeError);
});
