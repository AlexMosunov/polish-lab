const { test } = require("node:test");
const assert = require("node:assert/strict");
require("../session.js");
test("unseen words are not overdue, exact duplicates share one slot", () => {
  const plan = Planner.queue(
    ["a", "b", "a", "c", "d"],
    { b: { due: 200 }, c: { due: 10 }, d: { due: 5 } },
    10,
    100,
  );
  assert.deepEqual(plan, { due: 2, fresh: 1, indices: [4, 3, 0, 1] });
});
test("retry once after two other cards without extending a round", () => {
  const indices = [1, 2, 3, 4, 5, 6, 7];
  Planner.retry(indices, 0);
  Planner.retry(indices, 3);
  assert.deepEqual(indices, [1, 2, 3, 1, 4, 5, 6]);
});
