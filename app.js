// An empty section cell denotes the main deck.
const sections = [
  "",
  ...new Set(cards.map((card) => card.section).filter(Boolean)),
];
sections.forEach((name, index) =>
  $("section").add(new Option(name, String(index))),
);
const mainCount = cards.filter((card) => !card.section).length;
let order = cards.map((_, i) => i),
  position = 0,
  reverse = false,
  flipped = false;
function filteredIndices() {
  if (round) return round.indices;
  const selected = $("section").value;
  const filter = $("filter").value;
  const matching = order.filter((i) => {
    if (selected !== "" && cards[i].section !== sections[selected])
      return false;
    if (selectedTopic && cards[i].topic !== selectedTopic) return false;
    if (onlyFavorites && !favorites.has(id(i))) return false;
    const text = cards[i].polish;
    const type = /[.!?]$/.test(text)
      ? "sent"
      : /\s/.test(text)
        ? "phrases"
        : "words";
    const record = rec(i);
    return (
      filter === "all" ||
      (filter === "due" && record.due <= Date.now()) ||
      (filter === "hard" && record.hard) ||
      filter === type
    );
  });
  if (!onlyFavorites) return matching;

  // One review per progress key. Prefer the richer copy even after shuffling.
  const unique = new Map();
  for (const i of matching) {
    const key = id(i);
    if (!unique.has(key) || cards[i].uk) unique.set(key, i);
  }
  return [...unique.values()];
}

// Keep a completed round visible until the next rating.
function refreshProgress() {
  const count = state.days[day()] || 0;
  const size = $("progress").max;
  const series = Math.max(1, Math.ceil(count / size));
  const completed = count - (series - 1) * size;
  $("today").textContent = count;
  $("goal").textContent = count >= size ? t("goal") : "";
  $("series").textContent =
    t("series") + " " + series + " · " + completed + " / " + size;
  $("progress").value = completed;
}
setInterval(refreshProgress, 1000 * 30);
document.addEventListener("visibilitychange", refreshProgress);
function render() {
  $("lessonName").textContent = catalogName();
  libraryRoute();
  renderPractice();
  renderRound();
  const indices = filteredIndices();
  $("master").textContent = new Set(
    cards.flatMap((_, i) => (rec(i).streak >= 3 ? [id(i)] : [])),
  ).size;
  if (screenName === "home") homePanel();
  renderJourney();
  if (position >= indices.length) position = 0;
  refreshProgress();
  $("position").textContent = indices.length
    ? `${position + 1} / ${indices.length}`
    : "0 / 0";
  $("writing").hidden = $("mode").value !== "write" || !indices.length;
  for (const k of ["prev", "next", "speak", "face"])
    $(k).disabled = !indices.length;
  for (const k of ["good", "bad"]) $(k).disabled = !indices.length || !flipped;
  if (!indices.length) {
    $("word").textContent = t("empty");
    $("side").textContent = "";
    $("answer").hidden = true;
    $("hint").textContent = t("choose");
    return;
  }
  const card = cards[indices[position]];
  $("side").textContent = reverse ? label("ПЕРЕКЛАД", "TŁUMACZENIE") : "POLSKI";
  $("word").textContent = reverse ? cardTranslation(card) : card.polish;
  $("answer").textContent = reverse ? card.polish : cardTranslation(card);
  $("answer").hidden = !flipped;
  $("hint").textContent = flipped ? t("rate") : t("reveal");
}
function showCard(offset = 0) {
  const indices = filteredIndices();
  position = indices.length
    ? (((position + offset) % indices.length) + indices.length) % indices.length
    : 0;
  flipped = false;
  reverse =
    ["en", "write"].includes($("mode").value) ||
    ($("mode").value === "mix" && Math.random() < 0.5);
  $("typed").value = "";
  $("message").textContent = "";
  render();
}
function recordReview(i, known) {
  const record = rec(i),
    streak = known ? record.streak + 1 : 0;
  state.cards[id(i)] = {
    streak,
    hard: !known,
    due: known
      ? Date.now() + [1, 3, 7, 14, 30][Math.min(streak - 1, 4)] * 86400000
      : 0,
  };
  state.days[day()] = (state.days[day()] || 0) + 1;
  save();
  refreshProgress();
}
function rateCard(known) {
  const indices = filteredIndices();
  if (!indices.length || !flipped) return;
  const i = indices[position];
  recordReview(i, known);
  if (round) return moveRound(known);
  if (finishWords(indices)) return;
  if (filteredIndices().includes(i)) position++;
  showCard();
}
$("face").onclick = () => {
  flipped = !flipped;
  render();
};
$("good").onclick = () => rateCard(true);
$("bad").onclick = () => rateCard(false);
$("prev").onclick = () => {
  if (position || !tasks().length) showCard(-1);
};
$("next").onclick = () => {
  if (round) return moveRound(null);
  if (!finishWords(filteredIndices())) showCard(1);
};
for (const k of ["mode", "filter", "section"])
  $(k).onchange = () => {
    if (k === "section") {
      blocksOnly =
        query.has("blocks") &&
        $("section").value === String(sections.indexOf(requested?.section));
      selectedTopic = "";
      onlyFavorites = false;
      practiceIndex = -1;
      $("filter").value = tasks().length ? "all" : "due";
      if (tasks().length) order = cards.map((_, i) => i);
    }
    position = 0;
    showCard();
  };
$("shuffle").onclick = () => {
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  position = 0;
  showCard();
};
$("check").onclick = () => {
  const indices = filteredIndices();
  if (!indices.length) return;
  flipped = true;
  render();
  $("message").textContent = ["correct", "accent"].includes(
    Answers.check($("typed").value, cards[indices[position]].polish),
  )
    ? t("match")
    : t("compare");
};
$("typed").onkeydown = (e) => {
  if (e.key === "Enter") $("check").click();
};
$("speak").onclick = () => pronounce(cards[filteredIndices()[position]].polish);
function pronounce(text) {
  if (!window.speechSynthesis) return alert(t("noSpeech"));
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "pl-PL";
  const v = speechSynthesis.getVoices().find((v) => v.lang.startsWith("pl"));
  if (v) u.voice = v;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
showCard();
setLanguage(locale);
$("lang-uk").onclick = () => setLanguage("uk");
$("lang-pl").onclick = () => setLanguage("pl");

const requested = lessons.find((lesson) => lesson.key === query.get("lesson"));
if (requested && sections.includes(requested.section)) {
  $("section").value = String(sections.indexOf(requested.section));
  $("section").onchange();
  if (query.has("practice") && tasks().length) startPractice();
} else if (query.has("main")) {
  $("section").value = "0";
  $("section").onchange();
  $("filter").value = "all";
  showCard();
}

if (query.has("favorites") || Object.hasOwn(TopicLabels, query.get("topic"))) {
  onlyFavorites = query.has("favorites");
  selectedTopic = onlyFavorites ? "" : query.get("topic");
  $("filter").value = "all";
  showCard();
}
initSession();

initJourney();
