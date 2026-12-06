import argparse
import sys
from datetime import date
from pathlib import Path

from .bcrp import BcrpError
from .config import START
from .pipeline import run


def main(argv=None):
    parser = argparse.ArgumentParser(prog="termometro")
    sub = parser.add_subparsers(dest="cmd", required=True)
    upd = sub.add_parser("update", help="descarga las series y escribe los JSON")
    upd.add_argument("--out", default="data")
    upd.add_argument("--start", default=START)
    upd.add_argument("--today", default=None)
    args = parser.parse_args(argv)
    today = date.fromisoformat(args.today) if args.today else None
    try:
        meta, changed = run(Path(args.out), today=today, start=args.start)
    except BcrpError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1
    for ind in meta["indicators"]:
        q = ind["quality"]
        print(
            f"{ind['id']:9} {ind['bcrp_code']:10} {ind['first']}..{ind['last']} "
            f"puntos={q['points']} s.d.={q['no_data']} fuera_rango={len(q['out_of_range'])} "
            f"dup={q['duplicates']}"
        )
    print("actualizados:", ", ".join(changed) if changed else "ninguno (sin cambios)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
