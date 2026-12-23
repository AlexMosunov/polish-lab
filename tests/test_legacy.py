"""Protect the published progress keys and lesson order from accidental edits."""

import hashlib
import json
import unittest
from pathlib import Path


def fingerprint(rows):
    encoded = json.dumps(rows, ensure_ascii=False, separators=(",", ":")).encode(
        "utf-8"
    )
    return hashlib.sha256(encoded).hexdigest()


class LegacyContent(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # Baseline: main at de20fa0. Additional rows can be appended without changing these hashes.
        data = (Path(__file__).resolve().parents[1] / "cards.js").read_text(
            encoding="utf-8"
        )
        cards, tasks = (
            data.split("const cards = ")[1].rstrip(";\n").split(";\nconst exercises = ")
        )
        cls.cards = json.loads(cards)[:627]
        cls.tasks = json.loads(tasks)[:46]

    def test_original_cards(self):
        rows = [(c["section"], c["polish"], c["translation"]) for c in self.cards]
        self.assertEqual(len(rows), 627)
        self.assertEqual(
            fingerprint(rows),
            "2800a36718079d387a8e7a405d2df7e5ae6046213bbadb3e69dd7971e9623bc6",
        )

    def test_original_writing_tasks(self):
        rows = [(t["section"], t["polish"], t["russian"]) for t in self.tasks]
        self.assertEqual(len(rows), 46)
        self.assertEqual(
            fingerprint(rows),
            "1efdb86d4c6ef6a424c8db6b27866f97fbcd11ca34c4916f55dfeb2f841b615f",
        )

    def test_original_progress_pairs(self):
        keys = sorted({(c["polish"], c["translation"]) for c in self.cards})
        self.assertEqual(len(keys), 625)
        self.assertEqual(
            fingerprint(keys),
            "573b632742e03436c1a89b3e27799ec3a9b4535490630ef5ce3c8bc49468fa7a",
        )
