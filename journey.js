// The story and the regular lesson have independent resume points.
let trip;
let unmountStory;
function readJourney() {
  try {
    const saved = JSON.parse(preferences.read("journey", "null"));
    if (
      saved?.version !== 1 ||
      typeof saved.id !== "string" ||
      ![5, 10, 15].includes(saved.minutes) ||
      !Array.isArray(saved.cards) ||
      !saved.cards.every((i) => Number.isInteger(i) && cards[i]) ||
      !Number.isInteger(saved.position) ||
      saved.position < 0 ||
      saved.position > saved.cards.length
    )
      return null;
    return saved;
  } catch {
    return null;
  }
}
function saveJourney() {
  preferences.write("journey", JSON.stringify(trip));
}
function newJourney(minutes) {
  const phrases = [
    "skrzyżowanie",
    "zanosi się na burzę",
    "mam zatkane ucho",
    "Panie doktorze, mam pytanie.",
    "skręcić w drugą ulicę w lewo",
    "boli mnie przy przełykaniu",
  ];
  const pilot = lessons.find((lesson) => lesson.key === "2026-12-15");
  const pool = phrases
    .map((phrase) =>
      cards.findIndex(
        (card) => card.section === pilot.section && card.polish === phrase,
      ),
    )
    .filter((i) => i >= 0);
  // Keep the story order for new learners, with overdue phrases first.
  const queue = Planner.queue(
    pool.map(id),
    state.cards,
    (minutes * 2) / 5,
    Date.now(),
    null,
  );
  return {
    version: 1,
    id: attemptId,
    minutes,
    cards: queue.indices.map((i) => pool[i]),
    position: 0,
    flipped: false,
    scene: null,
  };
}
function initJourney() {
  if (screenName !== "journey") return;
  const duration = query.get("story");
  const saved = readJourney();
  const reload =
    performance.getEntriesByType("navigation")[0]?.type === "reload";
  if (
    duration === "resume" ||
    (reload && saved?.minutes === Number(duration))
  ) {
    if (!saved) return location.replace("index.html");
    trip = saved;
  } else {
    trip = newJourney(
      [5, 10, 15].includes(Number(duration)) ? Number(duration) : 5,
    );
    saveJourney();
  }
  renderJourney();
}
function renderJourney() {
  if (screenName === "home") {
    const saved = readJourney();
    const complete = saved?.scene?.phase === "complete";
    $("sparrow").innerHTML = Story.portrait();
    $("postcard").hidden = !complete;
    $("storyResume").hidden = !saved || complete;
    $("storyTimes").hidden = !!saved && !complete;
    if (saved && !complete) {
      const current = saved.position + (saved.scene?.index || 0) + 1;
      $("storyResume").textContent =
        label("Продовжити пригоду", "Kontynuuj przygodę") +
        " · " +
        current +
        " / " +
        saved.minutes;
    }
  }
  if (!trip) return;
  $("library").href = "library.html?lesson=2026-12-15&story";
  const index = trip.cards[trip.position];
  $("warmup").hidden = index === undefined;
  if (index !== undefined) {
    $("warmStep").textContent =
      label("Картка", "Fiszka") +
      " · " +
      (trip.position + 1) +
      " / " +
      trip.cards.length;
    $("warmWord").textContent = cards[index].polish;
    $("warmAnswer").textContent = trip.flipped
      ? cardTranslation(cards[index])
      : t("reveal");
    $("warmGood").disabled = $("warmBad").disabled = !trip.flipped;
    return;
  }
  unmountStory?.();
  unmountStory = Story.mount($("scenes"), {
    locale,
    minutes: trip.minutes,
    resume: trip.scene,
    language: $("translation").value,
    speak: pronounce,
    check: Answers.check,
    attachMic: (field, button, status) =>
      SpeechInput.attach(field, button, status, locale),
    save(scene) {
      trip.scene = scene;
      saveJourney();
    },
    finish(result) {
      Rewards.record({ ...result, id: trip.id, kind: "story", day: day() });
      showEnding();
    },
  });
  showEnding();
}
function showEnding() {
  $("storyEnd").hidden = trip.scene.phase !== "complete";
  if ($("storyEnd").hidden) return;
  $("replay").href = "?story=" + trip.minutes;
  Rewards.render($("storyCollection"), locale, state.days);
}
function advanceWarmup(known) {
  if (!trip.flipped) return;
  recordReview(trip.cards[trip.position], known);
  if (!known) Planner.retry(trip.cards, trip.position);
  trip.position++;
  trip.flipped = false;
  saveJourney();
  renderJourney();
}
$("warmCard").onclick = () => {
  trip.flipped = !trip.flipped;
  saveJourney();
  renderJourney();
};
$("warmSpeak").onclick = () =>
  pronounce(cards[trip.cards[trip.position]].polish);
$("warmGood").onclick = () => advanceWarmup(true);
$("warmBad").onclick = () => advanceWarmup(false);
$("skipWarm").onclick = () => {
  trip.position = trip.cards.length;
  saveJourney();
  renderJourney();
};
$("clearDrafts").onclick = () => {
  if (
    !confirm(
      label(
        "Видалити незавершені заняття й чернетки? Оцінки та нагороди залишаться.",
        "Usunąć niedokończone lekcje i wersje robocze? Oceny i nagrody zostaną.",
      ),
    )
  )
    return;
  preferences.write("resume", "");
  if (readJourney()?.scene?.phase !== "complete")
    preferences.write("journey", "");
  location.replace("index.html");
};
