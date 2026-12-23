// Elke bit staat voor één fysieke kaart, ook bij gelijke getallen.
(function (root) {
  "use strict";

  function solve(numbers, target) {
    if (!Array.isArray(numbers) || numbers.length < 1 || numbers.length > 6 ||
        !Array.from(numbers).every(n => Number.isInteger(n) && n >= 1 && n <= 100) ||
        !Number.isSafeInteger(target) || target <= 0) {
      throw new RangeError("Gebruik één tot zes kaarten van 1 t/m 100 en een positief geheel doelgetal.");
    }

    const limit = 1 << numbers.length;
    const tables = Array.from({length: limit}, () => new Map());
    const sizes = new Uint8Array(limit);
    for (let mask = 1; mask < limit; mask++) {
      sizes[mask] = sizes[mask >> 1] + (mask & 1);
    }

    let best;
    let distance = Infinity;
    let used = Infinity;
    // Per deelverzameling en uitkomst volstaat de goedkoopste berekening.
    // De kosten zijn optelbaar en beïnvloeden de haalbare resultaten niet.
    function keep(mask, value, cost, left, op, right) {
      const table = tables[mask];
      const old = table.get(value);
      if (old && old.cost <= cost) return;
      const node = {value, cost, left, op, right};
      table.set(value, node);
      const diff = Math.abs(target - value);
      if (diff < distance || (diff === distance &&
          (sizes[mask] < used || (sizes[mask] === used && cost < best.cost)))) {
        best = node;
        distance = diff;
        used = sizes[mask];
      }
    }

    numbers.forEach((value, i) => keep(1 << i, value, 0));
    for (let size = 2; size <= numbers.length && distance !== 0; size++) {
      for (let mask = 1; mask < limit; mask++) {
        if (sizes[mask] !== size) continue;
        // Alle ongeordende opsplitsingen in twee disjuncte deelverzamelingen.
        for (let a = (mask - 1) & mask; a; a = (a - 1) & mask) {
          const b = mask ^ a;
          if (a > b) continue;
          for (const x of tables[a].values()) {
            for (const y of tables[b].values()) {
              const large = x.value >= y.value ? x : y;
              const small = large === x ? y : x;
              const high = large.value;
              const low = small.value;
              // Geef bij evenveel stappen voorrang aan kleine tussengetallen
              // en eenvoudige bewerkingen.
              const cost = x.cost + y.cost + (high >= 1000 ? 5 : high >= 100 ? 1 : 0);
              keep(mask, high + low, cost, large, "+", small);
              if (high > low) keep(mask, high - low, cost, large, "−", small);
              // ×1 en ÷1 kosten een extra kaart zonder nieuw resultaat.
              if (low > 1) {
                keep(mask, high * low, cost + 1, large, "×", small);
                if (high % low === 0) keep(mask, high / low, cost + 2, large, "÷", small);
              }
            }
          }
        }
      }
    }

    const steps = [];
    function explain(node) {
      if (!node.op) return;
      explain(node.left);
      explain(node.right);
      steps.push(`${node.left.value} ${node.op} ${node.right.value} = ${node.value}`);
    }
    explain(best);
    return {value: best.value, steps};
  }

  root.Numbers = {solve};
})(typeof window === "undefined" ? globalThis : window);
