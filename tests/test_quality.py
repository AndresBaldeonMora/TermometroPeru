import pytest

from termometro.quality import clean, month_index, month_name


def test_month_roundtrip():
    assert month_name(month_index("2023-12")) == "2023-12"
    assert month_index("2024-01") - month_index("2023-12") == 1


def test_clean_fills_gaps_with_null_without_interpolating():
    grid, report = clean([("2023-01", 1.0), ("2023-04", 4.0)], 0, 10)
    assert grid == [["2023-01", 1.0], ["2023-02", None], ["2023-03", None], ["2023-04", 4.0]]
    assert report["no_data"] == 2
    assert report["points"] == 4
    assert (report["first"], report["last"]) == ("2023-01", "2023-04")


def test_clean_trims_leading_and_trailing_nulls():
    grid, report = clean([("2023-01", None), ("2023-02", 2.0), ("2023-03", None)], 0, 10)
    assert grid == [["2023-02", 2.0]]
    assert report["first"] == report["last"] == "2023-02"


def test_clean_out_of_range_becomes_null_and_is_reported():
    grid, report = clean([("2023-01", 1.0), ("2023-02", 999.0), ("2023-03", 3.0)], 0, 10)
    assert grid[1] == ["2023-02", None]
    assert report["out_of_range"] == ["2023-02"]


def test_clean_duplicates_same_value_counted_not_conflicting():
    grid, report = clean([("2023-01", 1.0), ("2023-01", 1.0), ("2023-02", 2.0)], 0, 10)
    assert report["duplicates"] == 1
    assert report["conflicting_duplicates"] == []
    assert grid[0] == ["2023-01", 1.0]


def test_clean_conflicting_duplicates_become_null():
    grid, report = clean([("2023-01", 1.0), ("2023-01", 5.0), ("2023-02", 2.0)], 0, 10)
    assert report["conflicting_duplicates"] == ["2023-01"]
    assert grid == [["2023-02", 2.0]]


def test_clean_scale_applied_before_range_check():
    grid, report = clean([("2023-01", 400.0), ("2023-02", 450.0)], 0.5, 15, scale=0.01)
    assert grid == [["2023-01", 4.0], ["2023-02", 4.5]]
    assert report["out_of_range"] == []


def test_clean_without_scale_cents_would_be_out_of_range():
    grid, report = clean([("2023-01", 400.0)], 0.5, 15)
    assert grid == []
    assert report["out_of_range"] == ["2023-01"]
    assert report["points"] == 0


def test_clean_respects_start():
    grid, _ = clean([("2009-12", 1.0), ("2010-01", 2.0)], 0, 10, start="2010-01")
    assert grid == [["2010-01", 2.0]]


def test_clean_unsorted_input_gives_sorted_grid():
    grid, _ = clean([("2023-03", 3.0), ("2023-01", 1.0), ("2023-02", 2.0)], 0, 10)
    assert [p for p, _ in grid] == ["2023-01", "2023-02", "2023-03"]


@pytest.mark.parametrize("value", [0.0, 10.0])
def test_clean_range_bounds_inclusive(value):
    grid, report = clean([("2023-01", value)], 0, 10)
    assert grid == [["2023-01", value]]
    assert report["out_of_range"] == []


def test_clean_all_missing():
    grid, report = clean([("2023-01", None)], 0, 10)
    assert grid == []
    assert report["first"] is None
