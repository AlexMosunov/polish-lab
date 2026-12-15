const key = "polish-lab-v2";
let state = { cards: {}, days: {} };
try {
  const x = JSON.parse(localStorage.getItem(key));
  if (x && x.cards && x.days) state = x;
} catch {}
const day = () => new Date().toLocaleDateString("sv-SE"); // Ключ совпадает со старой версией. Перенос в другой раздел сохраняет результаты.
const id = (i) => JSON.stringify([cards[i].polish, cards[i].translation]);
const rec = (i) => state.cards[id(i)] || { streak: 0, due: 0, hard: false };
const save = () => {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    $("message").textContent = t("storage");
  }
};
$("export").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state)], { type: "application/json" }),
  );
  a.download = "polish-lab-progress.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("import").onclick = () => $("file").click();
$("file").onchange = async () => {
  try {
    const x = JSON.parse(await $("file").files[0].text());
    if (
      Array.isArray(x.cards) ||
      Array.isArray(x.days) ||
      !x.cards ||
      !x.days ||
      typeof x.cards !== "object" ||
      typeof x.days !== "object" ||
      Object.values(x.cards).some(
        (r) =>
          !r ||
          !Number.isInteger(r.streak) ||
          r.streak < 0 ||
          !Number.isFinite(r.due),
      ) ||
      Object.values(x.days).some((n) => !Number.isInteger(n) || n < 0)
    )
      throw Error();
    if (confirm(t("replace"))) {
      state = x;
      save();
      position = 0;
      showCard();
    }
  } catch {
    alert(t("invalid"));
  }
  $("file").value = "";
};
