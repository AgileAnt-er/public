(() => {
  "use strict";

  const formats = {
    short: "LLNLLNC",
    normal: "LLNLLNLLNC",
    long: "LLNLLNLLNLLLLNC",
    free: ""
  };

  function schedule(format) {
    if (!Object.hasOwn(formats, format)) throw new RangeError("Onbekend spelformaat");
    return [...formats[format]];
  }

  function score(type, answers, target, relaxed = false) {
    if (type === "C") {
      // Only the host's ruling is needed, even without a typed answer.
      const winner = answers.findIndex(answer => answer?.valid);
      return answers.map((_, i) => i === winner ? 10 : 0);
    }
    if (type !== "L" && type !== "N") throw new RangeError("Onbekend rondetype");

    // For numbers the rank is the negative distance from the target.
    const ranks = answers.map(answer => {
      const value = String(answer?.value ?? "").trim();
      if (!answer?.valid || !value) return -Infinity;
      if (type === "L") {
        const letters = value.normalize("NFD").replace(/\p{M}/gu, "").replace(/[Ĳĳ]/g, "ij");
        return /^[a-zA-Z]{1,9}$/.test(letters) ? letters.length : -Infinity;
      }
      return /^\d+$/.test(value) ? -Math.abs(Number(value) - target) : -Infinity;
    });
    const best = Math.max(...ranks);
    return ranks.map(rank => {
      if (!Number.isFinite(rank) || (!relaxed && rank !== best)) return 0;
      if (type === "L") return rank === 9 ? 18 : rank;
      return Math.max(0, 10 + rank);
    });
  }

  window.Rules = Object.freeze({schedule, score});
})();
