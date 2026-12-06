import pytest

from termometro.insights import ipc_insights, label_en, label_es, status, yoy_compounded


def series(values, start_year=2020):
    out = []
    for i, v in enumerate(values):
        out.append([f"{start_year + i // 12}-{i % 12 + 1:02d}", v])
    return out


def test_yoy_compounds_twelve_months():
    pts = series([1.0] * 12)
    yoy = yoy_compounded(pts)
    assert all(v is None for _, v in yoy[:11])
    assert yoy[11][1] == pytest.approx((1.01**12 - 1) * 100)


def test_yoy_none_when_window_has_gap():
    pts = series([1.0] * 5 + [None] + [1.0] * 12)
    yoy = dict(yoy_compounded(pts))
    assert yoy["2020-12"] is None
    assert yoy["2021-05"] is None
    assert yoy["2021-06"] is not None


def test_labels():
    assert label_es("2026-10") == "octubre de 2026"
    assert label_en("2026-03") == "March 2026"


@pytest.mark.parametrize(
    ("v", "s"), [(0.5, "below"), (1.0, "inside"), (3.0, "inside"), (3.1, "above")]
)
def test_status(v, s):
    assert status(v) == s


def test_headline_inside_range_since_month():
    high = [0.5] * 12
    mid = [0.2] * 24
    pts = series(high + mid)
    (entry,) = ipc_insights(pts)
    yoy = dict(yoy_compounded(pts))
    last = yoy["2022-12"]
    assert entry["headline"] is True
    assert f"{last:.1f} %" in entry["text"]["es"]
    assert "cerró diciembre de 2022" in entry["text"]["es"]
    assert "December 2022" in entry["text"]["en"]
    assert entry["highlight_from"] < entry["highlight_to"]
    assert "dentro del rango meta" in entry["text"]["es"]


def test_episode_above_range_and_return():
    vals = [0.2] * 12 + [0.6] * 12 + [0.1] * 14
    pts = series(vals)
    (entry,) = ipc_insights(pts)
    yoy = dict(yoy_compounded(pts))
    above = [p for p, v in yoy.items() if v is not None and v > 3]
    assert above
    assert entry["highlight_from"] == min(above)
    assert entry["highlight_to"] == max(above)
    peak_note = entry["notes"][0]
    assert peak_note["date"] == max(
        (p for p, v in yoy.items() if v is not None), key=lambda p: yoy[p]
    )
    back = [n for n in entry["notes"] if "Vuelve" in n["text"]["es"]]
    assert back
    assert 1 <= yoy[back[0]["date"]] <= 3
    assert back[0]["date"] > entry["highlight_to"]


def test_current_state_above_range_adds_note_and_text():
    pts = series([0.1] * 24 + [0.6] * 12)
    (entry,) = ipc_insights(pts)
    assert "por encima del rango meta" in entry["text"]["es"]
    assert "above the target range" in entry["text"]["en"]
    assert any("Sale del rango" in n["text"]["es"] for n in entry["notes"])


def test_whole_period_phrase():
    pts = series([0.2] * 24)
    (entry,) = ipc_insights(pts)
    assert "en todo el periodo" in entry["text"]["es"]
    assert "throughout the period" in entry["text"]["en"]
    assert "highlight_from" not in entry


def test_too_short_series_returns_nothing():
    assert ipc_insights(series([0.1] * 5)) == []


def test_insight_values_derive_from_data_not_constants():
    a = ipc_insights(series([0.1] * 24 + [0.6] * 12))[0]["text"]["es"]
    b = ipc_insights(series([0.1] * 24 + [0.7] * 12))[0]["text"]["es"]
    assert a != b
