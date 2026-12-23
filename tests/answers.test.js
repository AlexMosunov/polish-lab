const test = require("node:test");
const assert = require("node:assert/strict");
require("../answers.js");
require("../tasks.js");

const { check } = Answers;
test("accepts capitalization, every Polish mark and Unicode decomposition", () => {
  assert.equal(check("  Idź   prosto! ", "Idź prosto."), "correct");
  assert.equal(
    check(
      "Panie doktorze, od trzech dni".normalize("NFD"),
      "Panie doktorze od trzech dni",
    ),
    "correct",
  );
  assert.equal(check("Żółć".normalize("NFD"), "Żółć"), "correct");
  assert.equal(check("acelnoszz", "ąćęłńóśźż"), "accent");
  assert.equal(check("Bylo zimno", "Było zimno."), "accent");
  assert.equal(check("Zanosi sie na burze", "Zanosi się na burzę."), "accent");
  assert.equal(
    check("Zanosi sie na burze", "Zanosi się na burzę.", [
      "Zanosi sie na burze",
    ]),
    "correct",
  );
});

test("wrong words and ambiguous marks cannot earn automatic credit", () => {
  for (const [actual, target] of [
    ["żle", "źle"],
    ["laska", "łaska"],
    ["kat", "kąt"],
    ["paczki", "pączki"],
    ["wino", "vino"],
    ["lewo", "nie lewo"],
    ["Mam 6 jabłek", "Mam 5 jabłek"],
  ]) {
    assert.ok(["retry", "compare"].includes(check(actual, target)), actual);
  }
  assert.equal(check("Nie mam kataru", "Mam katar"), "retry");
  assert.equal(check("Mam", "Nie mam"), "retry");
  assert.equal(check("Skręć w prawo.", "Skręć w lewo."), "retry");
  assert.equal(check("   ", "Witaj"), "retry");
});

test("retries small typos and leaves other translations for review", () => {
  for (const text of [
    "lewoo",
    "lewoz",
    "leow",
    "lewoa",
    "lewo!",
    "lwo",
    "lewo ",
  ]) {
    const expected =
      text.trim().replace("!", "") === "lewo" ? "correct" : "retry";
    assert.equal(check(text, "lewo"), expected);
  }
  assert.equal(check("Idzie burza", "Zanosi się na burzę."), "compare");
  assert.equal(
    check("Idzie burza", "Zanosi się na burzę.", ["Idzie burza!"]),
    "correct",
  );
});

test("all 26 tasks have translations and accepted Polish alternatives", () => {
  const keys = Object.keys(WritingTasks);
  assert.equal(keys.length, 26);
  for (const [polish, task] of Object.entries(WritingTasks)) {
    assert.match(task.uk, /[а-яіїє]/iu);
    assert.match(task.en, /[a-z]/i);
    assert.ok(task.alternatives.length > 0);
    for (const answer of [polish, ...task.alternatives]) {
      assert.equal(
        check(answer, polish, task.alternatives, task.rules),
        "correct",
        answer,
      );
    }
  }
  const route = keys[3];
  const { alternatives, rules } = WritingTasks[route];
  assert.equal(
    check(route.replace("w lewo", "w prawo"), route, alternatives, rules),
    "retry",
  );
  assert.equal(
    check(route.replace("Po prawej", "Po lewej"), route, alternatives, rules),
    "retry",
  );
  const doctor = keys[16];
  assert.equal(
    check(
      "Pani doktor, od trzech dni mam zatkane prawe ucho",
      doctor,
      WritingTasks[doctor].alternatives,
    ),
    "correct",
  );
});

test("every curated key still matches the published lesson", () => {
  const vm = require("node:vm");
  const source = require("node:fs").readFileSync(
    require.resolve("../cards.js"),
    "utf8",
  );
  const pilot = vm.runInNewContext(
    source +
      "\nexercises.filter(item => item.section.startsWith('15.12.2026'))",
  );
  assert.deepEqual(
    Array.from(pilot, (item) => item.polish),
    Object.keys(WritingTasks),
  );
});

test("tiles accept curated variants and identify a single repair without mutating input", () => {
  const parts = ["Jak", "przejść", "z dworca", "do przychodni,", "jeśli", "chcę", "dojść", "przez park?"];
  const expected = Object.keys(WritingTasks)[0];
  const before = parts.slice();
  assert.deepEqual(Answers.checkTiles(parts, expected), {status: "retry", swap: [1, 6]});
  assert.deepEqual(parts, before);
  assert.deepEqual(Answers.checkTiles(["Teraz", "idę"], "Idę teraz.", ["Teraz idę."]), {status: "correct"});
  assert.deepEqual(Answers.checkTiles(["D", "C", "B", "A"], "A B C D"), {status: "retry"});
  assert.deepEqual(Answers.checkTiles(["A", "B", "A"], "A A B"), {status: "retry", swap: [1, 2]});
});

test("self-review needs a plausible, complete answer", () => {
  const [target, task] = Object.entries(WritingTasks)[0];
  const grade = text => check(text, target, task.alternatives, task.rules);
  for (const text of [
    "Jak przejsc z dworca do przychodnii",
    "Jak dojść z dworca do przychodni, jeśli chcę przejść przez miasto?",
    "Czy mogę tam dojść przez park?",
    "park park park dworca dworca przychodni przychodni",
    "Na ulicy wczoraj pogoda była dobra aż do wieczora.",
  ]) assert.equal(grade(text), "retry", text);
  assert.equal(grade("Jak mogę dotrzeć z dworca do przychodni przez park?"), "compare");
  assert.equal(grade("Jak dojsc z dworca do przychodni przez park?"), "accent");
  const sentence = "W niedzielę planujemy wycieczkę do lasu z przyjaciółmi.";
  assert.equal(check("W niedzielę planujemy", sentence), "retry");
  assert.equal(check("Na ulicy wczoraj pogoda była dobra aż do wieczora", sentence), "retry");
});
