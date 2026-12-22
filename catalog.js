function readFavorites() {
  try {
    const list = JSON.parse(preferences.read("favorites", "[]"));
    if (Array.isArray(list)) return new Set(list);
  } catch {}
  return new Set();
}

const favorites = readFavorites();
let selectedTopic = "";
let onlyFavorites = false;
function cardTranslation(card) {
  const language = $("translation").value;
  return card[language] || "EN · " + card.en;
}
function catalogName() {
  if (selectedTopic) return TopicLabels[selectedTopic][locale];
  if (onlyFavorites) return label("Обране", "Ulubione");
  return $("section").selectedOptions[0].textContent;
}
function renderTopics() {
  const group = $("topics");
  group.replaceChildren();
  for (const [name, labels] of Object.entries(TopicLabels)) {
    const count = cards.filter((card) => card.topic === name).length;
    if (!count) continue;
    const a = document.createElement("a");
    a.className = "action";
    a.href = "?topic=" + encodeURIComponent(name);
    a.textContent = labels[locale] + " · " + count;
    group.append(a);
  }
}
function selectGrouping(byTopic) {
  $("topics").hidden = !byTopic;
  $("byDate").hidden = byTopic;
  $("dateTab").setAttribute("aria-pressed", String(!byTopic));
  $("topicTab").setAttribute("aria-pressed", String(byTopic));
}
$("dateTab").onclick = () => selectGrouping(false);
$("topicTab").onclick = () => selectGrouping(true);
$("translation").value = preferences.read("translation", "en");
$("translation").onchange = () => {
  preferences.write("translation", $("translation").value);
  render();
};
function libraryRoute() {
  const lesson = lessons.find(
    (item) => item.section === sections[$("section").value],
  );
  const scope = onlyFavorites
    ? "?favorites"
    : $("section").value === "0"
      ? "?main"
      : lesson
        ? "?lesson=" + lesson.key
        : selectedTopic
          ? "?topic=" + selectedTopic
          : "";
  $("library").href = "library.html" + scope;
}
