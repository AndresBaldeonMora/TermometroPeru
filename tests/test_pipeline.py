import json
from datetime import date

import pytest

from termometro.bcrp import BcrpError
from termometro.cli import main
from termometro.config import INDICATORS
from termometro.pipeline import build, run

TITLES = {i.code: f"Titulo - {i.bcrp_title_contains}" for i in INDICATORS}


def months(n, start_year=2010):
    names = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
    return [f"{names[i % 12]}.{start_year + i // 12}" for i in range(n)]


def fake_fetch(overrides=None, nd_for=None):
    overrides = overrides or {}

    def fetch(code, start, end):
        from termometro.bcrp import parse_payload

        ind = next(i for i in INDICATORS if i.code == code)
        base = {
            "ipc_var": 0.2,
            "tc": 3.5,
            "tasa_ref": 4.0,
            "rin": 70000.0,
            "expo": 5000.0,
            "cobre": 400.0,
        }[ind.id]
        rows = [(m, str(base)) for m in months(30)]
        if nd_for == ind.id:
            rows[5] = (rows[5][0], "n.d.")
        payload = {
            "config": {"series": [{"name": overrides.get(code, TITLES[code])}]},
            "periods": [{"name": n, "values": [v]} for n, v in rows],
        }
        return parse_payload(payload)

    return fetch


TODAY = date(2012, 7, 15)


def test_build_all_six_indicators(tmp_path):
    meta, series, insights = build(TODAY, fake_fetch())
    assert [i["id"] for i in meta["indicators"]] == [i.id for i in INDICATORS]
    assert meta["updated"] == "2012-07-15"
    assert meta["source"] == "BCRPData"
    assert set(series) == {i.id for i in INDICATORS}
    assert insights and insights[0]["id"] == "ipc_var"


def test_cobre_is_converted_to_dollars():
    _, series, _ = build(TODAY, fake_fetch())
    assert series["cobre"][0][1] == pytest.approx(4.0)


def test_catalog_records_code_unit_and_quality():
    meta, _, _ = build(TODAY, fake_fetch(nd_for="tc"))
    tc = next(i for i in meta["indicators"] if i["id"] == "tc")
    assert tc["bcrp_code"] == "PN01206PM"
    assert tc["frequency"] == "monthly"
    assert tc["quality"]["no_data"] == 1
    assert tc["first"] == "2010-01"
    cobre = next(i for i in meta["indicators"] if i["id"] == "cobre")
    assert cobre["conversion"]["es"]


def test_nd_is_null_in_series():
    _, series, _ = build(TODAY, fake_fetch(nd_for="expo"))
    assert series["expo"][5][1] is None
    assert series["expo"][4][1] == 5000.0


def test_title_mismatch_aborts():
    code = INDICATORS[1].code
    with pytest.raises(BcrpError):
        build(TODAY, fake_fetch({code: "Otra cosa"}))


def test_run_writes_files_in_contract_shape(tmp_path):
    run(tmp_path, TODAY, fake_fetch())
    cat = json.loads((tmp_path / "catalog.json").read_text(encoding="utf-8"))
    assert {"updated", "source", "indicators"} <= set(cat)
    for ind in cat["indicators"]:
        assert {"id", "name", "unit", "frequency", "bcrp_code", "first", "last", "group"} <= set(
            ind
        )
        s = json.loads((tmp_path / "series" / f"{ind['id']}.json").read_text(encoding="utf-8"))
        assert s["id"] == ind["id"]
        assert all(len(p) == 2 and len(p[0]) == 7 for p in s["points"])
    ins = json.loads((tmp_path / "insights.json").read_text(encoding="utf-8"))
    assert ins[0]["headline"] is True


def test_run_is_idempotent(tmp_path):
    _, first = run(tmp_path, TODAY, fake_fetch())
    snapshot = {p.name: p.read_bytes() for p in tmp_path.rglob("*.json")}
    _, second = run(tmp_path, TODAY, fake_fetch())
    assert first
    assert second == []
    assert snapshot == {p.name: p.read_bytes() for p in tmp_path.rglob("*.json")}


def test_run_rewrites_only_what_changed(tmp_path):
    run(tmp_path, TODAY, fake_fetch())
    _, changed = run(tmp_path, TODAY, fake_fetch(nd_for="rin"))
    assert changed == ["series/rin.json", "catalog.json"]
    assert "series/tc.json" not in changed


def test_failure_does_not_write_partial_files(tmp_path):
    code = INDICATORS[-1].code
    with pytest.raises(BcrpError):
        run(tmp_path, TODAY, fake_fetch({code: "Otra cosa"}))
    assert list(tmp_path.rglob("*.json")) == []


def test_output_is_utf8_without_crlf(tmp_path):
    run(tmp_path, TODAY, fake_fetch())
    raw = (tmp_path / "catalog.json").read_bytes()
    assert b"\r\n" not in raw
    assert "Inflación".encode() in raw


def test_cli_reports_error_and_exit_code(tmp_path, monkeypatch, capsys):
    def boom(*a, **k):
        raise BcrpError("sin red")

    monkeypatch.setattr("termometro.cli.run", boom)
    assert main(["update", "--out", str(tmp_path)]) == 1
    assert "sin red" in capsys.readouterr().err


def test_cli_success_prints_summary(tmp_path, monkeypatch, capsys):
    def ok(out, today=None, start=None):
        return run(out, TODAY, fake_fetch(), start="2010-01")

    monkeypatch.setattr("termometro.cli.run", ok)
    assert main(["update", "--out", str(tmp_path)]) == 0
    out = capsys.readouterr().out
    assert "PN01271PM" in out and "actualizados" in out
