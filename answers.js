// Both writing modes can share this checker. It never writes to the review log.
(() => {
  function normalize(value) {
    return String(value ?? "")
      .normalize("NFC")
      .toLocaleLowerCase("pl")
      .replace(/[\s.,;:!?…„”«»"'“()–—]+/gu, " ")
      .trim();
  }

  // A missing mark is acceptable in one direction only. In particular, ł
  // has no canonical Unicode decomposition and ź and ż are different letters.
  const plain = {
    ą: "a",
    ć: "c",
    ę: "e",
    ł: "l",
    ń: "n",
    ó: "o",
    ś: "s",
    ź: "z",
    ż: "z",
  };
  const withoutMarks = (text) => text.replace(/[ąćęłńóśźż]/g, (c) => plain[c]);
  const ambiguous = new Set(["łaska", "kąt", "sąd", "pączki", "bąk"]);

  function omittedMarks(input, reference) {
    if (input.length !== reference.length) return false;
    for (let i = 0; i < reference.length; i++) {
      if (input[i] !== reference[i] && input[i] !== plain[reference[i]])
        return false;
    }
    return true;
  }

  function hasAmbiguity(input, reference) {
    const words = input.split(" ");
    return reference
      .split(" ")
      .some((word, i) => words[i] !== word && ambiguous.has(word));
  }

  // A single typo is a reason to try again, never evidence of a match.
  function oneEdit(a, b) {
    if (Math.abs(a.length - b.length) > 1 || a === b) return false;
    if (a.length < b.length) return oneEdit(b, a);
    let i = 0;
    while (a[i] === b[i]) i++;
    if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] &&
        a[i + 1] === b[i] &&
        a.slice(i + 2) === b.slice(i + 2))
    );
  }

  const opposites = [
    ["w lewo", "w prawo"],
    ["po lewej", "po prawej"],
    ["lewe", "prawe"],
    ["lewo", "prawo"],
    ["wczoraj", "jutro"],
    ["rano", "wieczorem"],
  ];
  const contains = (text, phrase) =>
    (" " + text + " ").includes(" " + phrase + " ");

  // Similarity only unlocks manual comparison. It never awards credit.
  function plausible(input, reference) {
    const target = withoutMarks(reference);
    const sourceWords = input.split(" ");
    const targetWords = target.split(" ");
    const ratio = (a, b) => Math.min(a, b) / Math.max(a, b);
    const length = (s) => s.replaceAll(" ", "").length;
    const short = targetWords.length <= 4;
    if (ratio(length(input), length(target)) < (short ? 0.45 : 0.65) ||
        ratio(sourceWords.length, targetWords.length) < (short ? 0.5 : 0.65))
      return false;

    // Ignore short connectors and count repeated words only once.
    const terms = (list) => new Set(list.filter((word) => word.length >= 3));
    const source = terms(sourceWords);
    const expected = terms(targetWords);
    if (!expected.size || !source.size) return false;
    if (new Set(sourceWords).size < sourceWords.length * 0.6) return false;
    const shared = [...expected].filter((word) => source.has(word)).length;
    if (short && !shared) {
      // Allow one inflected keyword in a compact paraphrase (burza / burzę).
      return [...expected].some((word) => word.length >= 5 &&
        [...source].some((other) => word.slice(0, 4) === other.slice(0, 4) &&
          oneEdit(word, other)));
    }
    return shared >= Math.min(2, expected.size) &&
      shared >= Math.max(source.size, expected.size) * 0.5;
  }

  function check(text, expected, alternatives = [], rules = {}, tiles = false) {
    const input = normalize(text);
    if (!input) return "retry";
    const references = [expected, ...alternatives]
      .map(normalize)
      .filter(Boolean);
    if (references.includes(input)) return "correct";
    if (tiles) return "retry";
    for (const reference of references) {
      if (omittedMarks(input, reference)) {
        return hasAmbiguity(input, reference) ? "compare" : "accent";
      }
    }

    const words = withoutMarks(input);
    if (
      (rules.forbidden || []).some((phrase) =>
        contains(words, withoutMarks(normalize(phrase))),
      )
    ) {
      return "retry";
    }
    const contradiction = references.every((reference) => {
      const target = withoutMarks(reference);
      if (contains(words, "nie") !== contains(target, "nie")) return true;
      return opposites.some(
        ([first, second]) =>
          (contains(target, first) &&
            !contains(target, second) &&
            contains(words, second)) ||
          (contains(target, second) &&
            !contains(target, first) &&
            contains(words, first)),
      );
    });
    if (references.length && contradiction) return "retry";
    if (references.some((reference) => oneEdit(words, withoutMarks(reference))))
      return "retry";
    // A permutation of the exact same words is an order exercise.
    const bag = (s) => s.split(" ").sort().join(" ");
    if (references.some((ref) => bag(ref) === bag(input))) return "retry";
    // A missing landmark can change the task even when lengths match.
    const tokens = words.split(" ");
    if (rules.requiredGroups?.some((group) =>
      !group.some((prefix) => tokens.some((word) => word.startsWith(prefix)))))
      return "retry";
    if (!references.some((ref) => plausible(words, ref))) return "retry";
    return "compare";
  }

  // Tiles supply every word. Only a complete, authored ordering can pass.
  function checkTiles(parts, expected, alternatives = []) {
    const matches = (chunks) =>
      check(chunks.join(" "), expected, alternatives, {}, true) === "correct";
    if (matches(parts)) return { status: "correct" };

    // Find a repair against any accepted variant, including repeated words.
    const trial = parts.slice();
    for (let i = 0; i < trial.length; i++) {
      for (let j = i + 1; j < trial.length; j++) {
        [trial[i], trial[j]] = [trial[j], trial[i]];
        if (matches(trial))
          return { status: "retry", swap: [i, j] };
        [trial[i], trial[j]] = [trial[j], trial[i]];
      }
    }
    return { status: "retry" };
  }

  globalThis.Answers = { check, checkTiles };
})();
