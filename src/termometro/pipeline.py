import json
import os
from datetime import date
from pathlib import Path

from .bcrp import BcrpError, fetch_series
from .config import INDICATORS, SOURCE_URL, START
from .insights import ipc_insights
from .quality import clean


def dumps(obj, indent=None):
    separators = (",", ":") if indent is None else None
    return json.dumps(obj, ensure_ascii=False, indent=indent, separators=separators) + "\n"


def write_if_changed(path, text):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and path.read_text(encoding="utf-8") == text:
        return False
    tmp = path.with_suffix(path.suffix + ".tmp")
    with open(tmp, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)
    os.replace(tmp, path)
    return True


QUALITY_KEYS = (
    "raw_points",
    "points",
    "no_data",
    "duplicates",
    "conflicting_duplicates",
    "out_of_range",
)


def entry_for(ind, title, report):
    conversion = {"es": ind.conversion_es, "en": ind.conversion_en} if ind.conversion_es else None
    return {
        "id": ind.id,
        "name": ind.name,
        "short": ind.short,
        "unit": ind.unit,
        "frequency": "monthly",
        "bcrp_code": ind.code,
        "bcrp_title": title,
        "first": report["first"],
        "last": report["last"],
        "group": ind.group,
        "decimals": ind.decimals,
        "kind": ind.kind,
        "aggregation": {"es": ind.aggregation_es, "en": ind.aggregation_en},
        "conversion": conversion,
        "quality": {k: report[k] for k in QUALITY_KEYS},
    }


def build(today=None, fetch=fetch_series, start=START, end=None):
    today = today or date.today()
    end = end or f"{today.year}-{today.month:02d}"
    series, catalog = {}, []
    for ind in INDICATORS:
        title, raw = fetch(ind.code, start, end)
        if ind.bcrp_title_contains not in title:
            raise BcrpError(
                f"{ind.code}: el titulo {title!r} no contiene {ind.bcrp_title_contains!r}"
            )
        points, report = clean(raw, ind.low, ind.high, ind.scale, start)
        if not points:
            raise BcrpError(f"{ind.code}: sin datos validos")
        series[ind.id] = points
        catalog.append(entry_for(ind, title, report))
    meta = {
        "updated": today.isoformat(),
        "source": "BCRPData",
        "source_url": SOURCE_URL,
        "start": start,
        "indicators": catalog,
    }
    return meta, series, ipc_insights(series["ipc_var"])


def run(out_dir, today=None, fetch=fetch_series, start=START, end=None):
    meta, series, insights = build(today, fetch, start, end)
    out = Path(out_dir)
    changed = []
    for sid, points in sorted(series.items()):
        if write_if_changed(out / "series" / f"{sid}.json", dumps({"id": sid, "points": points})):
            changed.append(f"series/{sid}.json")
    if write_if_changed(out / "insights.json", dumps(insights, indent=1)):
        changed.append("insights.json")
    if write_if_changed(out / "catalog.json", dumps(meta, indent=1)):
        changed.append("catalog.json")
    return meta, changed
