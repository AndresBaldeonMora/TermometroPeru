import json
import urllib.error

import pytest

from termometro.bcrp import (
    BcrpError,
    _open,
    build_url,
    fetch_json,
    fetch_series,
    parse_payload,
    parse_period,
    parse_value,
)


def payload(rows, name="Titulo - Serie"):
    return {
        "config": {"title": "t", "series": [{"name": name, "dec": "2"}]},
        "periods": [{"name": n, "values": [v]} for n, v in rows],
    }


def test_build_url_uses_unpadded_months():
    url = build_url("PN01271PM", "2010-01", "2026-10")
    assert url.endswith("/PN01271PM/json/2010-1/2026-10/ing")
    assert url.startswith("https://estadisticas.bcrp.gob.pe/")


@pytest.mark.parametrize(
    ("raw", "expected"),
    [("Jan.2023", "2023-01"), ("Sep.2024", "2024-09"), ("Dec.2010", "2010-12")],
)
def test_parse_period(raw, expected):
    assert parse_period(raw) == expected


@pytest.mark.parametrize("raw", ["Ene.2023", "2023-01", "Jan", "Foo.2023", "Jan.xx"])
def test_parse_period_rejects_unknown(raw):
    with pytest.raises(BcrpError):
        parse_period(raw)


def test_parse_value_numbers_and_missing():
    assert parse_value("0.226446") == pytest.approx(0.226446)
    assert parse_value(" 3 ") == 3.0
    assert parse_value("n.d.") is None
    assert parse_value("") is None
    assert parse_value(None) is None


def test_parse_value_rejects_text():
    with pytest.raises(BcrpError):
        parse_value("abc")


def test_parse_payload_with_nd():
    title, points = parse_payload(
        payload([("Jan.2023", "1.5"), ("Feb.2023", "n.d."), ("Mar.2023", "2")])
    )
    assert title == "Titulo - Serie"
    assert points == [("2023-01", 1.5), ("2023-02", None), ("2023-03", 2.0)]


@pytest.mark.parametrize(
    "bad", [{}, {"config": {}, "periods": []}, {"config": {"series": []}}, None]
)
def test_parse_payload_rejects_malformed(bad):
    with pytest.raises(BcrpError):
        parse_payload(bad)


def test_parse_payload_rejects_bad_period_item():
    with pytest.raises(BcrpError):
        parse_payload({"config": {"series": [{"name": "x"}]}, "periods": [{"name": "Jan.2023"}]})


def test_fetch_json_retries_then_succeeds():
    calls = []
    waits = []

    def opener(url, timeout):
        calls.append(url)
        if len(calls) < 3:
            raise urllib.error.URLError("caido")
        return json.dumps({"ok": True}).encode("utf-8")

    result = fetch_json("http://x", opener=opener, retries=4, wait=1.0, sleep=waits.append)
    assert result == {"ok": True}
    assert len(calls) == 3
    assert waits == [1.0, 2.0]


def test_fetch_json_gives_up():
    def opener(url, timeout):
        raise TimeoutError("lento")

    waits = []
    with pytest.raises(BcrpError):
        fetch_json("http://x", opener=opener, retries=3, wait=0.5, sleep=waits.append)
    assert waits == [0.5, 1.0]


def test_fetch_json_invalid_json_is_retried_and_fails():
    with pytest.raises(BcrpError):
        fetch_json("http://x", opener=lambda u, t: b"<html>", retries=2, sleep=lambda s: None)


def test_fetch_series_end_to_end_with_fake_opener():
    body = json.dumps(payload([("Jan.2023", "1"), ("Feb.2023", "n.d.")])).encode("utf-8")
    title, points = fetch_series("PN1", "2023-01", "2023-02", opener=lambda u, t: body)
    assert title == "Titulo - Serie"
    assert points == [("2023-01", 1.0), ("2023-02", None)]


def test_open_rejects_non_https():
    with pytest.raises(BcrpError):
        _open("http://example.com", 5)
