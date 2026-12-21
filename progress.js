const key = "polish-lab-v2";
// Retain the legacy pair even when a learner changes display languages.
const id = (i) => JSON.stringify([cards[i].polish, cards[i].translation]);
const rec = (i) => state.cards[id(i)] || { streak: 0, due: 0, hard: false };
const day = () => new Date().toLocaleDateString("sv-SE");
const objectMap = (value) =>
  value && typeof value === "object" && !Array.isArray(value);
const nonnegative = (value) => Number.isSafeInteger(value) && value >= 0;
function validProgress(x) {
  return (
    objectMap(x?.cards) &&
    objectMap(x.days) &&
    Object.values(x.cards).every(
      (r) => nonnegative(r?.streak) && Number.isFinite(r.due),
    ) &&
    Object.values(x.days).every(nonnegative)
  );
}
let state = { cards: {}, days: {} };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (validProgress(saved)) state = saved;
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    return true;
  } catch {
    $("notice").textContent = t("storage");
    return false;
  }
}
const choices = {
  language: ["uk", "pl"],
  translation: ["en", "uk", "ru"],
  character: ["show", "hide"],
  theme: ["system", "light", "dark"],
};
function backup() {
  const settings = {};
  for (const [name, values] of Object.entries(choices))
    settings[name] = preferences.read(name, values[0]);
  return {
    cards: state.cards,
    days: state.days,
    settings,
    favorites: [...favorites],
    rewards: Rewards.read(),
  };
}
// localStorage has no transaction across keys. Undo earlier writes in reverse
// order on failure. Leave the live lesson and any in-memory rewards untouched.
function restoreBackup(x) {
  const previous = [];
  function replace(name, value) {
    const old = localStorage.getItem(name);
    if (value === null) localStorage.removeItem(name);
    else localStorage.setItem(name, value);
    previous.push([name, old]);
  }
  try {
    replace("polish-lab-resume", null);
    replace("polish-lab-journey", null);
    replace(key, JSON.stringify({ cards: x.cards, days: x.days }));
    for (const [name, value] of Object.entries(x.settings || {}))
      replace("polish-lab-" + name, value);
    if (x.favorites)
      replace("polish-lab-favorites", JSON.stringify(x.favorites));
    // Keep this last. A failed restore leaves the previous rewards intact.
    if (Rewards.restore(x.rewards)) return true;
  } catch {
    // The browser may reject any write, even when replacing a smaller backup.
  }
  for (const [name, value] of previous.reverse()) {
    try {
      if (value === null) localStorage.removeItem(name);
      else localStorage.setItem(name, value);
    } catch {
      // Continue restoring other keys if the browser blocks storage entirely.
    }
  }
  return false;
}
$("export").onclick = () => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(backup())], { type: "application/json" }),
  );
  link.download = "polish-lab-progress.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
$("import").onclick = () => $("file").click();
$("file").onchange = async () => {
  const file = $("file").files[0];
  if (!file) return;
  try {
    const x = JSON.parse(await file.text());
    if (
      !validProgress(x) ||
      !Rewards.valid(x.rewards) ||
      (x.settings !== undefined &&
        (!objectMap(x.settings) ||
          !Object.entries(x.settings).every(
            ([k, v]) => Object.hasOwn(choices, k) && choices[k].includes(v),
          ))) ||
      (x.favorites !== undefined &&
        (!Array.isArray(x.favorites) ||
          !x.favorites.every((f) => typeof f === "string")))
    )
      throw Error();
    if (!confirm(t("replace"))) return;
    if (!restoreBackup(x)) {
      $("notice").textContent = t("importStorage");
      alert(t("importStorage"));
      return;
    }
    location.replace("index.html");
  } catch {
    alert(t("invalid"));
  } finally {
    $("file").value = "";
  }
};
