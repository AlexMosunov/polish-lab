const { test, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
require("../rewards.js");

const rewards = globalThis.Rewards;
const day = "2026-03-29";
const nextDay = "2026-03-30";
const example = {
  id: "first",
  day,
  kind: "writing",
  keys: ["Zanosi się na burzę."],
  independent: 1,
  assisted: 0,
};

beforeEach(() => {
  const values = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
  });
  rewards.restore(null);
});

test("card activity and exercises share a seven-day strip with no double counting", () => {
  const days = { "2026-03-22": 3, "2026-03-23": 2, [day]: 5 };
  rewards.record(example);
  assert.deepEqual(
    rewards.stats(days, day).week.map((x) => x.active),
    [true, false, false, false, false, false, true],
  );
  assert.deepEqual(
    rewards.stats(days, nextDay).week.map((x) => x.active),
    [false, false, false, false, false, true, false],
  );
  assert.deepEqual(rewards.stats().earned, [false, false, false]);
});

test("a completed story earns a stamp even if hints were used", () => {
  const story = { ...example, kind: "story", independent: 2, assisted: 1 };
  assert.equal(rewards.record(story), true);
  assert.equal(
    rewards.record({ ...story, independent: 3, assisted: 0 }),
    false,
  );
  assert.deepEqual(rewards.stats().earned, [true, false, false]);
  assert.equal(rewards.read().events.length, 1);
  rewards.record({ ...story, id: "another", independent: 3, assisted: 0 });
  assert.deepEqual(rewards.stats().earned, [true, true, false]);
});

test("three different unassisted translations count, repeated or hinted ones do not", () => {
  rewards.record(example);
  rewards.record({ ...example, id: "retry" });
  rewards.record({
    ...example,
    id: "second",
    keys: ["drugi", "trzeci"],
    assisted: 1,
  });
  assert.equal(rewards.stats().unique, 2);
  assert.equal(rewards.stats().earned[1], false);
  rewards.record({ ...example, id: "third", keys: ["trzeci"] });
  assert.deepEqual(rewards.stats().earned, [false, true, false]);
});

test("next-day recall requires the same phrase and an independent follow-up", () => {
  rewards.record({ ...example, independent: 0, assisted: 1 });
  rewards.record({ ...example, id: "later", day: "2026-03-31" });
  rewards.record({
    ...example,
    id: "wrong",
    day: nextDay,
    keys: ["inna fraza"],
  });
  assert.equal(rewards.stats().earned[2], false);
  rewards.record({ ...example, id: "recall", day: nextDay });
  assert.equal(rewards.stats().earned[2], true);
  const backup = rewards.read();
  backup.events.reverse();
  assert.equal(rewards.restore(backup), true);
  assert.equal(rewards.stats().earned[2], true);
});

test("assisted recall on the next day does not count", () => {
  rewards.record(example);
  rewards.record({
    ...example,
    id: "next",
    day: nextDay,
    independent: 0,
    assisted: 1,
  });
  assert.equal(rewards.stats().earned[2], false);
});

test("past stamps survive missed days, leap years and year boundaries", () => {
  rewards.record({ ...example, id: "dec", day: "2025-12-31" });
  rewards.record({ ...example, id: "jan", day: "2026-01-01" });
  assert.equal(rewards.stats({}, "2026-04-04").earned[2], true);
  assert.equal(rewards.stats({}, "2024-03-01").week[5].day, "2024-02-29");
});

test("malformed imports and duplicate identifiers do not overwrite existing history", () => {
  rewards.record(example);
  for (const entry of [
    { id: "" },
    { day: "2026-02-29" },
    { keys: "abc" },
    { keys: [null] },
    { kind: "other" },
    { independent: -1 },
    { assisted: 1.5 },
  ]) {
    assert.equal(
      rewards.valid({ version: 1, events: [{ ...example, ...entry }] }),
      false,
    );
  }
  assert.equal(
    rewards.restore({ version: 1, events: [example, example] }),
    false,
  );
  assert.equal(rewards.restore({ version: 2, events: [] }), false);
  assert.equal(rewards.read().events.length, 1);
  assert.equal(rewards.restore(undefined), true);
  assert.deepEqual(rewards.read().events, []);
});

test("no draft is persisted and storage failures do not break a session", () => {
  localStorage.setItem = () => {
    throw new Error("quota exceeded");
  };
  rewards.record({ ...example, draft: "private draft" });
  assert.deepEqual(rewards.stats().latest, example);
  assert.equal(rewards.record(example), false);
});

test("failed imports preserve both stored rewards and unsaved session events", () => {
  rewards.record(example);
  const write = localStorage.setItem;
  localStorage.setItem = () => {
    throw new Error("quota exceeded");
  };
  assert.equal(rewards.restore({ version: 1, events: [] }), false);
  assert.deepEqual(rewards.read().events, [example]);
  const recent = { ...example, id: "second" };
  rewards.record(recent);
  assert.equal(rewards.restore(null), false);
  assert.deepEqual(rewards.read().events, [example, recent]);
  localStorage.setItem = write;
  assert.equal(rewards.restore(null), true);
  assert.deepEqual(rewards.read().events, []);
});
