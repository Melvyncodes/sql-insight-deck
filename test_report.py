import json
import sqlite3
import unittest
from contextlib import closing
from build import ROOT, make_report


class ReportTests(unittest.TestCase):
    def setUp(self):
        self.report = make_report()

    def test_snapshot_is_current(self):
        self.assertEqual(self.report, json.loads((ROOT / "report.json").read_text()))

    def test_april_count_and_rate_change_leader(self):
        april = self.report["periods"]["April"]
        self.assertEqual(april["count"][0], {"label": "Mugs", "value": 12})
        self.assertEqual(april["rate"][0], {"label": "Tiles", "seconds": 8, "fired": 40, "value": 20.0})

    def test_rate_uses_all_pieces_as_denominator(self):
        mugs = next(row for row in self.report["periods"]["April"]["rate"] if row["label"] == "Mugs")
        self.assertEqual((mugs["seconds"], mugs["fired"], mugs["value"]), (12, 120, 10.0))

    def test_issues_and_form_totals_reconcile(self):
        for month, expected in [("April", 25), ("May", 19)]:
            for measure in ("count", "issue"):
                rows = self.report["periods"][month][measure]
                self.assertEqual(sum(row["value"] for row in rows), expected)
        self.assertEqual(self.report["periods"]["May"]["rate"][0]["label"], "Bowls")

    def test_impossible_load_is_rejected(self):
        with closing(sqlite3.connect(":memory:")) as db:
            db.executescript((ROOT / "inspections.sql").read_text())
            with self.assertRaises(sqlite3.IntegrityError):
                db.execute("INSERT INTO inspections VALUES ('K99','May','Tiles',2,2,1)")
