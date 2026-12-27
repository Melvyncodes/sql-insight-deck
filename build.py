"""Build the browser snapshot using only Python and SQLite."""
import json
from pathlib import Path
import sqlite3
from contextlib import closing

ROOT = Path(__file__).resolve().parent
QUERIES = ("count", "rate", "issue")


def make_report():
    queries = {key: (ROOT / "queries" / f"{key}.sql").read_text().strip()
               for key in QUERIES}
    with closing(sqlite3.connect(":memory:")) as db:
        db.row_factory = sqlite3.Row
        db.executescript((ROOT / "inspections.sql").read_text())
        # First load fixes period order as recorded in the sample.
        months = db.execute("SELECT month FROM inspections GROUP BY month ORDER BY MIN(load)").fetchall()
        periods = {
            row["month"]: {
                key: [dict(item) for item in db.execute(query, {"month": row["month"]})]
                for key, query in queries.items()
            }
            for row in months
        }
    return {"queries": queries, "periods": periods}


if __name__ == "__main__":
    (ROOT / "report.json").write_text(json.dumps(make_report(), indent=2) + "\n", encoding="utf-8")
    print("Built report.json")
