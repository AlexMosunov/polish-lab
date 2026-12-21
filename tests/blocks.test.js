const test = require("node:test");
const assert = require("node:assert/strict");
require("../tasks.js");
require("../blocks.js");

const { shuffle, toggle, assemble } = BlockBuilder;
test("all ten pilot tasks reconstruct the corresponding answer with short hints", () => {
  const keys = Object.keys(WritingTasks);
  assert.deepEqual(
    Object.keys(WordBlocks),
    [1, 3, 4, 5, 9, 11, 12, 16, 17, 21].map((i) => keys[i - 1]),
  );
  for (const [text, { blocks, hints }] of Object.entries(WordBlocks)) {
    const ids = blocks.map((_, i) => i);
    assert.equal(assemble(blocks, ids), text);
    assert.equal(hints.length, 3);
    for (const hint of hints) {
      assert.ok(text.includes(hint), hint);
      assert.match(hint, /^\S+( \S+){1,2}$/);
    }
    for (const n of [0, 0.5, 0.99999]) {
      const mixed = shuffle(blocks, () => n);
      assert.notDeepEqual(mixed, ids);
      assert.deepEqual(
        mixed.sort((a, b) => a - b),
        ids,
      );
      assert.equal(blocks.join(" "), text);
    }
  }
});
test("identical text can be selected twice using different positions, then removed separately", () => {
  const blocks = ["czy", "czy", "mam"];
  const first = toggle([], 0);
  const both = toggle(first, 1);
  assert.equal(assemble(blocks, both), "czy czy");
  assert.equal(assemble(blocks, first), "czy");
  assert.deepEqual(toggle(both, 0), [1]);
  assert.deepEqual(toggle(both, 1), [0]);
  assert.deepEqual(shuffle([]), []);
  assert.deepEqual(shuffle(["raz"]), [0]);
});

test("individual words keep punctuation and retain each original answer", () => {
  for (const [text, { blocks, words }] of Object.entries(WordBlocks)) {
    assert.ok(words.length > blocks.length);
    assert.ok(words.every(word => word && !/\s/.test(word)));
    assert.equal(assemble(words, words.map((_, i) => i)), text);
  }
});
