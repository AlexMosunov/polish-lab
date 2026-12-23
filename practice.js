// Writing practice does not affect scores or review intervals.
let practiceIndex = -1;
const drafts = new Map();
const tasks = () =>
  exercises.filter(
    (item) =>
      (!blocksOnly || WordBlocks[item.polish]) &&
      (selectedTopic
        ? item.topic === selectedTopic
        : item.section === sections[$("section").value]),
  );
const attempts = new Map();
function attemptFor(item) {
  if (!attempts.has(item)) attempts.set(item, { status: "", assisted: false });
  return attempts.get(item);
}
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
let detachMic;
function stopMic() {
  detachMic?.();
  detachMic = undefined;
}
function renderPractice() {
  stopMic();
  const list = tasks();
  const active = practiceIndex >= 0;
  const item = list[practiceIndex];
  $("library").querySelector("span").textContent = label("Словник", "Słownik");
  $("mainLink").textContent =
    label("Основний", "Podstawowy") + " · " + mainCount;
  $("practiceLink").hidden = active || !list.length;
  $("practiceLink").textContent =
    label("Одразу до перекладу", "Przejdź do tłumaczenia") +
    " · " +
    list.length;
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

  const language = $("translation").value;
  const translation = WritingTasks[item?.polish]?.[language];
  $("prompt").lang = !item ? locale : translation ? language : "ru";
  $("prompt").textContent = item
    ? translation || (language === "ru" ? "" : "RU · ") + item.russian
    : label("Усі речення пройдено.", "To już wszystkie zdania.");
  $("draft").hidden = $("advance").hidden = $("listen").hidden = !item;
  $("draft").placeholder = label(
    "Напиши переклад польською",
    "Napisz tłumaczenie po polsku",
  );
  $("draft").value = drafts.get(item) ?? "";
  $("model").textContent = item?.polish ?? "";
  $("reveal").textContent = label("Показати відповідь", "Pokaż odpowiedź");
  $("advance").textContent =
    practiceIndex === list.length - 1
      ? label("Завершити", "Zakończ")
      : label("Далі →", "Dalej →");
  $("return").textContent = label("До карток", "Do fiszek");
  renderComposer(item);
  renderResult(item);
}

function renderResult(item) {
  const state = composition(item);
  const tiles = state?.tiles;
  let status = item ? attemptFor(item).status : "";
  // Older saves could offer self-review for a scrambled tile sequence.
  if (tiles && ["compare", "reviewed"].includes(status)) status = "retry";
  if (!tiles && status === "compare") status = checkDraft(item);
  const pair = tiles && status === "retry" ? tileFeedback(item, state).swap : null;
  markSwap(pair);
  const messages = {
    correct: label("Правильно ✓", "Dobrze ✓"),
    accent: label(
      "Зараховано ✓ Зверни увагу на польські літери.",
      "Zaliczone ✓ Zwróć uwagę na polskie litery.",
    ),
    retry: label(
      "Перевір написання й зміст. Спробуй ще раз.",
      "Sprawdź pisownię i sens. Spróbuj ponownie.",
    ),
    compare: label(
      "Можливі різні переклади. Порівняй свій варіант із прикладом.",
      "Są różne tłumaczenia. Porównaj swoją wersję z przykładem.",
    ),
    reviewed: label("Самоперевірку завершено.", "Sprawdzono samodzielnie."),
    shown: label("Приклад перекладу", "Przykładowe tłumaczenie"),
  };
  if (tiles) {
    messages.retry = pair
      ? label("Поміняй місцями два підкреслені блоки.", "Zamień miejscami dwa podkreślone bloki.")
      : label("Перевір порядок блоків і спробуй ще раз.", "Sprawdź kolejność i spróbuj ponownie.");
  }
  const showModel = !!status && status !== "retry";
  $("feedback").textContent = messages[status] || "";
  $("feedback").dataset.status = status;
  $("model").hidden = $("listen").disabled = !showModel;
  if (showModel || $("draft").hidden) stopMic();
  else if (!detachMic)
    detachMic = SpeechInput.attach(
      $("draft"),
      $("dictate"),
      $("speechStatus"),
      locale,
    );
  $("reveal").hidden = $("verify").hidden = !item || showModel;
  $("verify").disabled = !item || (tiles
    ? state.selected.length !== state.order.length
    : !currentAnswer(item).trim());
  $("getHint").hidden = showModel || !!tiles;
  $("accept").hidden = status !== "compare";
  $("advance").disabled = !showModel || status === "compare";
}
$("practiceLink").onclick = startPractice;
function editAnswer() {
  const item = tasks()[practiceIndex];
  if (!item) return;
  drafts.set(item, $("draft").value);
  attemptFor(item).status = "";
  renderResult(item);
}
$("draft").oninput = editAnswer;
function setResult(status) {
  const item = tasks()[practiceIndex];
  const attempt = attemptFor(item);
  attempt.status = status;
  // Seeing a model before a successful retry counts as help.
  if (["shown", "compare"].includes(status)) attempt.assisted = true;
  renderResult(item);
}
$("verify").onclick = () => {
  const item = tasks()[practiceIndex];
  const state = composition(item);
  if (state?.tiles) return setResult(tileFeedback(item, state).status);
  setResult(checkDraft(item));
};
function checkDraft(item) {
  const extra = WritingTasks[item.polish];
  return Answers.check(
    currentAnswer(item),
    item.polish,
    extra?.alternatives,
    extra?.rules,
  );
}
$("accept").onclick = () => setResult("reviewed");
$("reveal").onclick = () => setResult("shown");
$("listen").onclick = () => pronounce(tasks()[practiceIndex].polish);
$("advance").onclick = () => {
  const item = tasks()[practiceIndex];
  const attempt = attemptFor(item);
  const independent =
    !attempt.assisted && ["accent", "correct"].includes(attempt.status);
  Rewards.record({
    id: attemptId + ":" + item.polish,
    kind: "writing",
    day: day(),
    independent: Number(independent),
    assisted: Number(!independent),
    keys: [item.polish],
  });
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
