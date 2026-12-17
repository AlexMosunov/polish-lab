"""Run from the repository root with python -m unittest discover -s tests."""
import csv
import json
import shutil
import tempfile
import unittest
from pathlib import Path

from openpyxl import Workbook

from build_cards import CARD_HEADERS, ROOT, TOPICS, main, read_content


class DictionaryTests(unittest.TestCase):
    def test_published_data(self):
        with tempfile.TemporaryDirectory() as tmp:
            directory = Path(tmp)
            shutil.copyfile(ROOT / "cards.xlsx", directory / "cards.xlsx")
            main(directory)
            for name in ("cards.js", "topics.js", "docs/dictionary.csv"):
                self.assertEqual((directory / name).read_text(encoding="utf-8"),
                                 (ROOT / name).read_text(encoding="utf-8"), name)

        data = (ROOT / "cards.js").read_text(encoding="utf-8")
        cards, exercises = data.split("const cards = ")[1].rstrip(";\n").split(";\nconst exercises = ")
        cards, exercises = json.loads(cards), json.loads(exercises)
        with (ROOT / "docs/dictionary.csv").open(encoding="utf-8", newline="") as stream:
            preview = list(csv.DictReader(stream))
        self.assertEqual(len(preview), len(cards) + len(exercises))

        for item, row in zip(cards + exercises, preview):
            self.assertEqual(item["polish"], row["Польский"])
            self.assertEqual(item["topic"], row["Topic"])
            self.assertIn(item["topic"], TOPICS)
            if "translation" in item:
                self.assertEqual(item["translation"], f'{row["English"]} ({row["Русский"]})')
                self.assertEqual(item["uk"], row["Українська"])
        pilot = [c for c in cards if c["section"].startswith("15.12.2026")]
        self.assertGreaterEqual(len(pilot), 67)
        self.assertTrue(all(c["uk"] for c in pilot))

    def test_parentheses_and_invalid_columns(self):
        book = Workbook()
        sheet = book.active
        sheet.append(CARD_HEADERS)
        en = "snowman (plural: snowmen)"
        ru = "снеговик (мн. ч. bałwany)"
        legacy = f"{en} ({ru})"
        sheet.append(["", "bałwan", legacy, en, ru, "сніговик", "weather", ""])
        cards, _ = read_content(book)
        self.assertEqual((cards[0]["en"], cards[0]["ru"]), (en, ru))
        sheet["C2"] = None
        self.assertEqual(read_content(book)[0][0]["translation"], legacy)
        sheet["C2"] = "mismatched value"
        with self.assertRaisesRegex(ValueError, "column C"):
            read_content(book)
        sheet["G2"] = "typo"
        with self.assertRaisesRegex(ValueError, "unknown topic"):
            read_content(book)
