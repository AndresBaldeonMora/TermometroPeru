def month_index(period):
    year, month = period.split("-")
    return int(year) * 12 + int(month) - 1


def month_name(index):
    return f"{index // 12:04d}-{index % 12 + 1:02d}"


def clean(points, low, high, scale=1.0, start=None):
    report = {
        "raw_points": len(points),
        "duplicates": 0,
        "conflicting_duplicates": [],
        "out_of_range": [],
        "no_data": 0,
    }
    seen = {}
    for period, value in points:
        if start and period < start:
            continue
        if period in seen:
            report["duplicates"] += 1
            if seen[period] != value:
                report["conflicting_duplicates"].append(period)
                seen[period] = None
            continue
        seen[period] = value
    scaled = {}
    for period, value in seen.items():
        if value is None:
            scaled[period] = None
            continue
        value = round(value * scale, 6)
        if not low <= value <= high:
            report["out_of_range"].append(period)
            value = None
        scaled[period] = value
    valid = [p for p, v in scaled.items() if v is not None]
    if not valid:
        report.update(points=0, first=None, last=None)
        return [], report
    first, last = min(valid), max(valid)
    grid = []
    for index in range(month_index(first), month_index(last) + 1):
        period = month_name(index)
        grid.append([period, scaled.get(period)])
    report["no_data"] = sum(1 for _, v in grid if v is None)
    report["points"] = len(grid)
    report["first"] = first
    report["last"] = last
    report["conflicting_duplicates"].sort()
    report["out_of_range"].sort()
    return grid, report
