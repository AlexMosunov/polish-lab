// Keep workbook names independent of the interface language.
const lessons = [
  { key: "1", section: "На каждый день", uk: "На щодень", pl: "Na co dzień" },
  {
    key: "2026-12-15",
    section: "15.12.2026 · Droga, pogoda i zdrowie",
    uk: "15.12 · Маршрут, погода й здоров’я",
    pl: "15.12 · Droga, pogoda i zdrowie",
  },
];
function sectionLabel(section, language) {
  return (
    lessons.find((lesson) => lesson.section === section)?.[language] ?? section
  );
}
