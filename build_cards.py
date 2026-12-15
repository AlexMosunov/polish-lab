"""Обновление словаря из Excel. Запускать после редактирования cards.xlsx."""
import csv
import json
from pathlib import Path
from openpyxl import load_workbook

folder = Path(__file__).parent
book = load_workbook(folder / "cards.xlsx", read_only=True)
rows = book.worksheets[0].values
if tuple(next(rows))[:3] != ("Раздел", "Польский", "Перевод"):
    raise ValueError("Проверь заголовки таблицы")

cards = []
for number, row in enumerate(rows, 2):
    if not any(row):
        continue
    section, polish, translation = (str(value or "").strip() for value in row[:3])
    if not polish or not translation:
        raise ValueError(f"Строка {number} — нужен польский текст и перевод")
    cards.append(dict(section=section, polish=polish, translation=translation))

if not cards:
    raise ValueError("Нет карточек")

# Второй лист содержит задания для самопроверки после раздела.
exercises = []
if "Практика" in book.sheetnames:
    for section, polish, russian in book["Практика"].iter_rows(min_row=2, max_col=3, values_only=True):
        if not any((section, polish, russian)):
            continue
        if not all((section, polish, russian)) or not any(c["section"] == section for c in cards):
            raise ValueError(f"Проверь задание и название раздела — {russian}")
        exercises.append(dict(section=section, polish=polish, russian=russian))

content = json.dumps(cards, ensure_ascii=False, indent=2)
content += ";\nconst exercises = " + json.dumps(exercises, ensure_ascii=False, indent=2)
(folder / "cards.js").write_text(
    "// Создано из cards.xlsx с помощью build_cards.py\nconst cards = " + content + ";\n",
    encoding="utf-8",
)
print(f"Карточек — {len(cards)}")

# GitHub показывает CSV как таблицу, которую можно читать без Excel.
preview = folder / "docs"
preview.mkdir(exist_ok=True)
with (preview / "dictionary.csv").open("w", encoding="utf-8", newline="") as output:
    writer = csv.writer(output, lineterminator="\n")
    writer.writerow(["Раздел", "Задание", "Польский", "Перевод"])
    for card in cards:
        writer.writerow([card["section"] or "Основной", "Карточка", card["polish"], card["translation"]])
    for item in exercises:
        writer.writerow([item["section"], "Письменный перевод", item["polish"], item["russian"]])
