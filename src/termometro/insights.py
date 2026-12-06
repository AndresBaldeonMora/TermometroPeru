import math

MESES = (
    "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre"
).split()
MONTHS_EN = (
    "January February March April May June July August September October November December"
).split()
TARGET_LOW = 1.0
TARGET_HIGH = 3.0


def yoy_compounded(points):
    values = [v for _, v in points]
    out = []
    for i, (period, _) in enumerate(points):
        window = values[i - 11 : i + 1] if i >= 11 else None
        if not window or any(v is None for v in window):
            out.append((period, None))
            continue
        factor = math.prod(1 + v / 100 for v in window)
        out.append((period, (factor - 1) * 100))
    return out


def label_es(period):
    return f"{MESES[int(period[5:]) - 1]} de {period[:4]}"


def label_en(period):
    return f"{MONTHS_EN[int(period[5:]) - 1]} {period[:4]}"


def status(value):
    if value > TARGET_HIGH:
        return "above"
    if value < TARGET_LOW:
        return "below"
    return "inside"


PHRASES_ES = {
    "inside": "dentro del rango meta",
    "above": "por encima del rango meta",
    "below": "por debajo del rango meta",
}
PHRASES_EN = {
    "inside": "inside the target range",
    "above": "above the target range",
    "below": "below the target range",
}


def ipc_insights(points):
    yoy = [(p, v) for p, v in yoy_compounded(points) if v is not None]
    if not yoy:
        return []
    last_period, last_value = yoy[-1]
    state = status(last_value)
    start = len(yoy) - 1
    while start > 0 and status(yoy[start - 1][1]) == state:
        start -= 1
    since = yoy[start][0]
    if start == 0:
        tail_es = f", {PHRASES_ES[state]} en todo el periodo desde {label_es(since)}"
        tail_en = f", {PHRASES_EN[state]} throughout the period since {label_en(since)}"
    else:
        tail_es = f", {PHRASES_ES[state]} desde {label_es(since)}"
        tail_en = f", {PHRASES_EN[state]} since {label_en(since)}"
    es = f"La inflación a 12 meses cerró {label_es(last_period)} en {last_value:.1f} %{tail_es}"
    en = f"12-month inflation ended {label_en(last_period)} at {last_value:.1f}%{tail_en}"
    peak_i = max(range(len(yoy)), key=lambda i: yoy[i][1])
    peak_period, peak_value = yoy[peak_i]
    notes = [
        {
            "date": peak_period,
            "text": {
                "es": f"Máximo desde {yoy[0][0][:4]}: {peak_value:.1f} % a 12 meses",
                "en": f"High since {yoy[0][0][:4]}: {peak_value:.1f}% over 12 months",
            },
        }
    ]
    entry = {"id": "ipc_var", "headline": True, "text": {"es": es, "en": en}, "notes": notes}
    if peak_value > TARGET_HIGH:
        a = peak_i
        while a > 0 and yoy[a - 1][1] > TARGET_HIGH:
            a -= 1
        b = peak_i
        while b < len(yoy) - 1 and yoy[b + 1][1] > TARGET_HIGH:
            b += 1
        entry["highlight_from"] = yoy[a][0]
        entry["highlight_to"] = yoy[b][0]
        for period, value in yoy[b + 1 :]:
            if TARGET_LOW <= value <= TARGET_HIGH:
                notes.append(
                    {
                        "date": period,
                        "text": {"es": "Vuelve al rango de 1 % a 3 %", "en": "Back within 1–3%"},
                    }
                )
                break
    if state != "inside" and start > 0 and since != peak_period:
        notes.append(
            {
                "date": since,
                "text": {
                    "es": f"Sale del rango meta ({yoy[start][1]:.1f} %)",
                    "en": f"Leaves the target range ({yoy[start][1]:.1f}%)",
                },
            }
        )
    return [entry]
