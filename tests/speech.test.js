const test = require("node:test");
const assert = require("node:assert/strict");
require("../speech.js");

// The browser calls are mocked to exercise permission handling without a microphone.
class Element extends EventTarget {
  value = "";
  classList = { add() {} };
  ownerDocument = { createElement: () => new Element() };
  attributes = {};
  setAttribute(name, value) {
    this.attributes[name] = value;
  }
  after(node) {
    this.sibling = node;
  }
  remove() {
    this.removed = true;
  }
  click() {
    this.dispatchEvent(new Event("click"));
  }
  setRangeText(value, start, end) {
    this.value = this.value.slice(0, start) + value + this.value.slice(end);
    this.selectionStart = this.selectionEnd = start + value.length;
  }
}
class Recognition {
  static sessions = [];
  start() {
    Recognition.sessions.push(this);
  }
  stop() {
    this.stopped = true;
  }
  abort() {
    this.aborted = true;
    this.onend();
  }
  emit(transcript, isFinal = true) {
    const row = [{ transcript }];
    row.isFinal = isFinal;
    this.onresult({ results: [row] });
  }
}

function setup(t, locale = "uk", recognition = Recognition, prefixed = false) {
  const events = new EventTarget();
  globalThis.addEventListener = events.addEventListener.bind(events);
  globalThis.removeEventListener = events.removeEventListener.bind(events);
  globalThis[prefixed ? "webkitSpeechRecognition" : "SpeechRecognition"] =
    recognition;
  const field = new Element(),
    button = new Element(),
    status = new Element();
  const cleanup = SpeechInput.attach(field, button, status, locale);
  t.after(() => {
    cleanup();
    for (const name of [
      "SpeechRecognition",
      "webkitSpeechRecognition",
      "addEventListener",
      "removeEventListener",
    ])
      delete globalThis[name];
    Recognition.sessions = [];
  });
  return { field, button, status, events, cleanup };
}

test("no speech API keeps a visible keyboard fallback", (t) => {
  const { field, button, status } = setup(t, "uk", null);
  assert.equal(field.lang, "pl");
  assert.equal(button.hidden, true);
  assert.match(status.textContent, /клавіатури/);
  assert.equal(field.value, "");
});

test("no request until a click, final Polish text replaces the selected range once", (t) => {
  const { field, button, status } = setup(t, "pl", Recognition, true);
  const updates = [];
  field.value = "Idź tam.";
  field.selectionStart = 4;
  field.selectionEnd = 7;
  field.addEventListener("input", () => updates.push(field.value));
  assert.equal(Recognition.sessions.length, 0);
  assert.match(status.textContent, /nagrań/);
  button.click();
  const [session] = Recognition.sessions;
  assert.equal(session.lang, "pl-PL");
  assert.equal(button.sibling.hidden, false);
  session.emit("pro", false);
  assert.equal(field.value, "Idź tam.");
  button.click();
  assert.ok(session.stopped);
  session.emit("prosto");
  session.emit("duplicate");
  session.onend();
  assert.equal(field.value, "Idź prosto.");
  assert.deepEqual(updates, ["Idź prosto."]);
  assert.equal(button.sibling.hidden, true);
  assert.match(status.textContent, /Przejrzyj/);
});

test("cancel, pagehide and disposal prevent late transcripts, including after a retry", (t) => {
  const { button, field, events, cleanup } = setup(t);
  button.click();
  button.sibling.click();
  const [first] = Recognition.sessions;
  assert.ok(first.aborted);
  button.click();
  first.emit("wrong task");
  events.dispatchEvent(new Event("pagehide"));
  assert.ok(Recognition.sessions[1].aborted);
  button.click();
  cleanup();
  Recognition.sessions[2].emit("late");
  assert.equal(field.value, "");
  assert.ok(button.sibling.removed);
  button.click();
  assert.equal(Recognition.sessions.length, 3);
});

test("typed edits take precedence over a delayed result", (t) => {
  const { field, button } = setup(t);
  button.click();
  field.value = "Skręć";
  field.dispatchEvent(new Event("input"));
  const [session] = Recognition.sessions;
  session.emit("prosto");
  assert.ok(session.aborted);
  assert.equal(field.value, "Skręć");
});

test("denied permission, silence and network failure preserve the original draft", (t) => {
  const { button, field, status } = setup(t, "en");
  field.value = "Dzień dobry";
  for (const code of ["not-allowed", "network", "no-speech"]) {
    button.click();
    const session = Recognition.sessions.at(-1);
    session.onerror({ error: code });
    session.onend();
    session.emit("late");
    assert.match(status.textContent, /keyboard/);
    assert.equal(field.value, "Dzień dobry");
    assert.equal(button.disabled, false);
  }
});
test("an exposed API that throws on startup falls back to typing", (t) => {
  class Blocked extends Recognition {
    start() {
      throw new Error("blocked");
    }
  }
  const { button, status } = setup(t, "uk", Blocked);
  button.click();
  assert.match(status.textContent, /клавіатури/);
  assert.equal(button.sibling.hidden, true);
  assert.equal(button.disabled, false);
});
