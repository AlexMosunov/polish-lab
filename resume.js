// Keep transient drafts on this device only. Never include these in progress exports.
let ready = false;
let round = null;
const attemptIdFallback = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);
let attemptId = crypto.randomUUID?.() || attemptIdFallback();
function readSession() {
  try {
    const x = JSON.parse(preferences.read("resume", "null"));
    if (
      x?.v !== 1 ||
      !Array.isArray(x.order) ||
      !x.order.every((i) => Number.isInteger(i) && cards[i])
    )
      return null;
    if (
      x.order.length !== cards.length ||
      !Number.isInteger(x.position) ||
      x.position < 0 ||
      (x.writing && !Array.isArray(x.writing)) ||
      !Number.isInteger(x.practiceIndex)
    )
      return null;
    if (
      x.round &&
      !x.round.indices.every((i) => Number.isInteger(i) && cards[i])
    )
      return null;
    return x;
  } catch {
    return null;
  }
}
function saveSession() {
  if (!ready || screenName !== "study") return;
  if (round?.done || (practiceIndex >= 0 && !tasks()[practiceIndex])) {
    preferences.write("resume", "");
    return;
  }
  preferences.write(
    "resume",
    JSON.stringify({
      v: 1,
      selectedTopic,
      onlyFavorites,
      blocksOnly,
      attemptId,
      path: query.has("resume") ? originalPath : location.search,
      section: $("section").value,
      filter: $("filter").value,
      mode: $("mode").value,
      position,
      order,
      reverse,
      flipped,
      practiceIndex,
      round,
      typed: $("typed").value,
      writing: [...attempts].map(([item, attempt]) => ({
        polish: item.polish,
        attempt,
        draft: drafts.get(item),
      })),
      title: $("lessonName").textContent,
      step:
        practiceIndex < 0 ? $("position").textContent : $("step").textContent,
    }),
  );
}
let originalPath = location.search;
function restoreSession(x) {
  if (!x) return false;
  blocksOnly = !!x.blocksOnly;
  for (const row of x.writing || []) {
    const item = exercises.find((exercise) => exercise.polish === row.polish);
    if (!item) continue;
    attempts.set(item, row.attempt);
    drafts.set(item, row.draft || "");
  }
  selectedTopic = x.selectedTopic || "";
  onlyFavorites = !!x.onlyFavorites;
  originalPath = x.path;
  attemptId = x.attemptId;
  $("section").value = x.section;
  $("mode").value = x.mode;
  $("filter").value = x.filter;
  order = x.order;
  round = x.round;
  reverse = x.reverse;
  flipped = x.flipped;
  position = x.position;
  practiceIndex = x.practiceIndex;
  if (
    typeof x.draft === "string" &&
    practiceIndex >= 0 &&
    tasks()[practiceIndex]
  )
    drafts.set(tasks()[practiceIndex], x.draft);
  $("typed").value = x.typed;
  if (x.attempt && practiceIndex >= 0 && tasks()[practiceIndex])
    attempts.set(tasks()[practiceIndex], x.attempt);
  render();
  if (x.revealed && practiceIndex >= 0) $("reveal").click();
  return true;
}
function sessionTitle(x) {
  if (x.round) return label("Тренування", "Trening");
  if (x.onlyFavorites) return label("Обране", "Ulubione");
  if (x.selectedTopic) return TopicLabels[x.selectedTopic]?.[locale] || x.title;
  return (
    Array.from($("section").options).find(
      (option) => option.value === x.section,
    )?.textContent || x.title
  );
}
function homePanel() {
  Rewards.render($("collection"), locale, state.days);
  const x = readSession();
  $("continue").hidden = !x;
  if (x)
    $("continue").textContent =
      label("Продовжити", "Kontynuuj") +
      " · " +
      sessionTitle(x) +
      " · " +
      x.step.split(" · ").at(-1);
  const counts = Planner.queue(
    cards.map((_, i) => id(i)),
    state.cards,
    0,
    Date.now(),
  );
  $("due").textContent = counts.due;
  $("newCount").textContent =
    label("Нових слів і фраз", "Nowe słowa i zwroty") + " · " + counts.fresh;
}
function startRound(size) {
  round = {
    indices: Planner.queue(
      cards.map((_, i) => id(i)),
      state.cards,
      size,
      Date.now(),
    ).indices,
    done: false,
    known: 0,
    missed: 0,
  };
  showCard();
}
function moveRound(rating) {
  if (round.done) return;
  if (rating === false) {
    round.missed++;
    Planner.retry(round.indices, position);
  }
  if (rating === true) round.known++;
  if (position + 1 < round.indices.length) showCard(1);
  else {
    round.done = true;
    if (round.known + round.missed)
      Rewards.record({
        id: attemptId,
        kind: "session",
        day: day(),
        independent: round.known,
        assisted: round.missed,
      });
    render();
  }
}
function renderRound() {
  $("finishRound").hidden = !round?.done;
  if (!round) return;
  $("lessonName").textContent =
    label("Тренування", "Trening") + " · " + round.indices.length;
  $("options").hidden = $("shuffle").hidden = $("prev").hidden = true;
  $("trainer").hidden = round.done;
  if (round.done) {
    $("roundScore").textContent =
      label("Знаю", "Umiem") +
      " · " +
      round.known +
      "   /   " +
      label("Повторити", "Powtórz") +
      " · " +
      round.missed;
  }
}
function initSession() {
  const saved = readSession();
  const reload =
    performance.getEntriesByType("navigation")[0]?.type === "reload";
  if (query.has("resume") || (reload && saved?.path === location.search)) {
    if (!restoreSession(saved)) {
      location.replace("index.html");
      return;
    }
  } else if (query.has("daily")) {
    const size = Number(query.get("daily"));
    startRound([5, 10, 15].includes(size) ? size : 5);
  }
  ready = true;
  if (screenName === "study") {
    saveSession();
    $("study").addEventListener("input", saveSession);
    $("study").addEventListener("change", saveSession);
    $("study").addEventListener("click", saveSession);
  }
  window.addEventListener("pageshow", (event) => {
    if (event.persisted && screenName !== "study") location.reload();
  });
}
