// Отдельный этап без оценок и изменений интервалов повторения.
let practiceIndex = -1;
const drafts = new Map();
const tasks = () =>
  exercises.filter((item) => item.section === sections[$("section").value]);
const label = (ru, pl) => (locale === "pl" ? pl : ru);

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
  $("library").textContent = label("Весь словарь", "Cały słownik");
  $("lessonLink").textContent = label("На каждый день →", "Na co dzień →");
  $("practiceLink").hidden = active || !list.length;
  $("practiceLink").textContent =
    label("Сразу к переводу", "Przejdź do tłumaczenia") + " · " + list.length;
  $("trainer").hidden = active;
  $("mode").parentElement.hidden = active;
  $("practice").hidden = !active;
  if (!active) return;
  $("step").textContent = item
    ? label("Перевод", "Tłumaczenie") +
      " · " +
      (practiceIndex + 1) +
      " / " +
      list.length
    : label("Раздел пройден ✓", "Dział ukończony ✓");
  $("prompt").textContent =
    item?.russian ??
    label("Все предложения пройдены.", "To już wszystkie zdania.");
  $("draft").hidden =
    $("reveal").hidden =
    $("advance").hidden =
    $("listen").hidden =
      !item;
  $("draft").placeholder = label(
    "Напиши перевод на польском",
    "Napisz tłumaczenie po polsku",
  );
  $("draft").value = drafts.get(item) ?? "";
  $("model").hidden = true;
  $("model").textContent = item?.polish ?? "";
  $("listen").disabled = true;
  $("reveal").textContent = label("Показать ответ", "Pokaż odpowiedź");
  $("advance").textContent =
    practiceIndex === list.length - 1
      ? label("Завершить", "Zakończ")
      : label("Далее →", "Dalej →");
  $("advance").disabled = true;
  $("return").textContent = label("К карточкам", "Do fiszek");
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
