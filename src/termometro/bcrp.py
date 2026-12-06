import json
import time
import urllib.error
import urllib.request

from .config import API_BASE

MONTHS = {
    "Jan": 1,
    "Feb": 2,
    "Mar": 3,
    "Apr": 4,
    "May": 5,
    "Jun": 6,
    "Jul": 7,
    "Aug": 8,
    "Sep": 9,
    "Oct": 10,
    "Nov": 11,
    "Dec": 12,
}
MISSING = {"n.d.", "", "n.d", "nd"}


class BcrpError(Exception):
    pass


def build_url(code, start, end):
    y0, m0 = (int(p) for p in start.split("-"))
    y1, m1 = (int(p) for p in end.split("-"))
    return f"{API_BASE}/{code}/json/{y0}-{m0}/{y1}-{m1}/ing"


def parse_period(name):
    try:
        mon, year = name.split(".")
        return f"{int(year):04d}-{MONTHS[mon]:02d}"
    except (ValueError, KeyError) as exc:
        raise BcrpError(f"periodo no reconocido: {name!r}") from exc


def parse_value(raw):
    if raw is None:
        return None
    text = str(raw).strip()
    if text.lower() in MISSING:
        return None
    try:
        return float(text)
    except ValueError as exc:
        raise BcrpError(f"valor no numerico: {raw!r}") from exc


def parse_payload(payload):
    try:
        title = payload["config"]["series"][0]["name"]
        periods = payload["periods"]
    except (KeyError, IndexError, TypeError) as exc:
        raise BcrpError("respuesta sin config.series o periods") from exc
    points = []
    for item in periods:
        try:
            raw = item["values"][0]
            name = item["name"]
        except (KeyError, IndexError, TypeError) as exc:
            raise BcrpError("periodo mal formado") from exc
        points.append((parse_period(name), parse_value(raw)))
    return title, points


def _open(url, timeout):
    if not url.startswith("https://"):
        raise BcrpError(f"solo se admiten direcciones https: {url}")
    request = urllib.request.Request(url, headers={"User-Agent": "termometro-peru/0.1"})  # noqa: S310
    with urllib.request.urlopen(request, timeout=timeout) as response:  # noqa: S310
        return response.read()


def fetch_json(url, opener=_open, retries=4, wait=2.0, sleep=time.sleep, timeout=60):
    last = None
    for attempt in range(retries):
        try:
            return json.loads(opener(url, timeout).decode("utf-8"))
        except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError, OSError) as exc:
            last = exc
            if attempt < retries - 1:
                sleep(wait * (2**attempt))
    raise BcrpError(f"no se pudo descargar {url}: {last}")


def fetch_series(code, start, end, **kwargs):
    return parse_payload(fetch_json(build_url(code, start, end), **kwargs))
