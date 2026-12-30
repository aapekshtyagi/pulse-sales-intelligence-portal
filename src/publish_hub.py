"""
Pulse - tracker -> JSON hub publisher (OUTLINE)
-----------------------------------------------
Runs at the end of each report job. Reads the already-calculated Excel tracker
(values, not formulas) and writes one compact JSON file per report into the
data-hub folder that the web app reads.

Structure only - sources, column rules and business logic are private.
"""
import json
import os
from datetime import datetime

HUB = os.path.join(os.path.dirname(__file__), "Pulse_Hub")


def write(name, payload):
    """Write <name> atomically so the web app never reads half a file."""
    os.makedirs(HUB, exist_ok=True)
    tmp = os.path.join(HUB, name + ".tmp")
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(payload, f, separators=(",", ":"), ensure_ascii=False)
    os.replace(tmp, os.path.join(HUB, name))


def build_report(key, tracker_path):
    """KPI row + dashboard tables (with colours / merges) + state map data."""
    # 1. open tracker with calculated values
    # 2. read the KPI cells and the dashboard ranges
    # 3. detect state rows for the map
    # ... private implementation
    return {"card": key, "generated": datetime.now().isoformat(timespec="minutes"),
            "kpis": [], "sheets": []}


def build_customer_360(raw_sheets):
    """Per-customer month lines, product mix, last invoices; detail split in 32 shards."""
    # ... private implementation
    return {}


if __name__ == "__main__":
    write("hub_example.json", build_report("example", "Example Tracker.xlsx"))
