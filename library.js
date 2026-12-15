const $ = (id) => document.getElementById(id);
const materials = [...cards, ...exercises].map((card) => ({
  ...card,
  section: card.section === "На каждый день" ? "На щодень" : card.section || "Основний",
  type: card.russian
    ? "Письмовий переклад"
    : /[.!?]$/.test(card.polish)
      ? "Речення"
      : /\s/.test(card.polish)
        ? "Фрази"
        : "Слова",
}));
for (const section of new Set(materials.map((item) => item.section))) {
  const count = materials.filter((item) => item.section === section).length;
  $("section").add(new Option(section + " · " + count, section));
}
if (location.search.includes("lesson")) $("section").selectedIndex = 2;
function update() {
  const query = $("search").value.trim().toLowerCase();
  const found = materials.filter(
    (item) =>
      ($("section").value === "*" || item.section === $("section").value) &&
      (!$("type").value || item.type === $("type").value) &&
      [item.polish, item.translation || item.russian]
        .join(" ")
        .toLowerCase()
        .includes(query),
  );
  $("count").textContent =
    "Знайдено " + found.length + " з " + materials.length;
  $("results").replaceChildren(
    ...found.map((item) => {
      const row = document.createElement("article");
      for (const [tag, value] of [
        ["small", item.section + " · " + item.type],
        ["p", item.polish],
        ["div", item.translation || item.russian],
      ]) {
        const element = document.createElement(tag);
        element.textContent = value;
        row.append(element);
      }
      return row;
    }),
  );
}
for (const key of ["search", "section", "type"]) $(key).oninput = update;
update();
