// Writing practice does not affect scores or review intervals.
let practiceIndex = -1;
const drafts = new Map();
const tasks = () =>
  exercises.filter((item) => item.section === sections[$("section").value]);
const label = (uk, pl) => (locale === "pl" ? pl : uk);

function finishWords(indices) {
  if (
    !tasks().length ||
    $("filter").value !== "all" ||
    position !== indices.length - 1
  )
    return false;
  startPractice();
  return true;
}
function startPractice() {
  practiceIndex = 0;
  renderPractice();
  $("practice").scrollIntoView({ block: "nearest" });
}
function renderPractice() {
  const list = tasks();
  const active = practiceIndex >= 0;
  const item = list[practiceIndex];
  $("library").textContent = label("Увесь словник", "Cały słownik");
  $("mainLink").textContent = label("Основний", "Podstawowy") + " · " + mainCount;
  $("lessonTitle").textContent = label("На щодень", "Na co dzień");
  $("lessonLink").textContent = label("Слова й фрази", "Słowa i zwroty") + " · " + dailyCards.length;
  $("sentenceLink").textContent = label("Переклад речень", "Tłumaczenie zdań") + " · " + dailyExercises.length;
  $("practiceLink").hidden = active || !list.length;
  $("practiceLink").textContent =
    label("Одразу до перекладу", "Przejdź do tłumaczenia") + " · " + list.length;
  $("trainer").hidden = active;
  $("mode").parentElement.hidden = active;
  $("practice").hidden = !active;
  if (!active) return;
  $("step").textContent = item
    ? label("Переклад", "Tłumaczenie") +
      " · " +
      (practiceIndex + 1) +
      " / " +
      list.length
    : label("Розділ пройдено ✓", "Dział ukończony ✓");
  $("prompt").textContent =
    item?.russian ??
    label("Усі речення пройдено.", "To już wszystkie zdania.");
  $("draft").hidden =
    $("reveal").hidden =
    $("advance").hidden =
    $("listen").hidden =
      !item;
  $("draft").placeholder = label(
    "Напиши переклад польською",
    "Napisz tłumaczenie po polsku",
  );
  $("draft").value = drafts.get(item) ?? "";
  $("model").hidden = true;
  $("model").textContent = item?.polish ?? "";
  $("listen").disabled = true;
  $("reveal").textContent = label("Показати відповідь", "Pokaż odpowiedź");
  $("advance").textContent =
    practiceIndex === list.length - 1
      ? label("Завершити", "Zakończ")
      : label("Далі →", "Dalej →");
  $("advance").disabled = true;
  $("return").textContent = label("До карток", "Do fiszek");
}
$("practiceLink").onclick = startPractice;
$("draft").oninput = () => drafts.set(tasks()[practiceIndex], $("draft").value);
$("reveal").onclick = () => {
  $("model").hidden = false;
  $("reveal").hidden = true;
  $("listen").disabled = $("advance").disabled = false;
};
$("listen").onclick = () => pronounce(tasks()[practiceIndex].polish);
$("advance").onclick = () => {
  practiceIndex++;
  renderPractice();
};
$("back").onclick = () => {
  practiceIndex--;
  renderPractice();
};
$("return").onclick = () => {
  practiceIndex = -1;
  position = 0;
  showCard();
};
