#!/usr/bin/env python3
"""Genera docs/assets/tabella-z.pdf: la tabella Z da stampare e portare all'esame.

    python3 scripts/build_tabella_z.py

Due pagine A4: i valori di z negativi (da -3,49 a 0) e quelli positivi (da 0 a 3,49), con la stessa
notazione della Settimana 6: Phi(z) = P(Z <= z), quattro decimali, virgola decimale.
Serve Chrome (o CHROME_BIN); il PDF si tiene nel repository, quindi si rilancia solo se cambia.
"""
import os
import shutil
import subprocess
import sys
import tempfile
from math import exp
from pathlib import Path
from statistics import NormalDist

OUT = Path(__file__).resolve().parent.parent / "docs" / "assets" / "tabella-z.pdf"
PHI = NormalDist().cdf


def num(x: float, cifre: int) -> str:
    return f"{x:.{cifre}f}".replace(".", ",").replace("-", "−")


def campana(z: float) -> str:
    """La campana con l'area a sinistra di z colorata."""
    X = lambda t: 110 + t * 30   # noqa: E731
    Y = lambda t: 62 - 52 * exp(-t * t / 2)   # noqa: E731
    punti = lambda a, b: " ".join(f"{X(a + (b - a) * i / 60):.1f},{Y(a + (b - a) * i / 60):.1f}" for i in range(61))   # noqa: E731
    return f"""<svg viewBox="0 0 220 80" width="58mm">
<polygon points="{X(-3.5)},62 {punti(-3.5, z)} {X(z)},62" fill="#c5cae9"/>
<polyline points="{punti(-3.5, 3.5)}" fill="none" stroke="#303f9f" stroke-width="1.6"/>
<line x1="2" y1="62" x2="218" y2="62" stroke="#333"/><line x1="{X(z)}" y1="62" x2="{X(z)}" y2="{Y(z)}" stroke="#303f9f" stroke-width="1.2"/>
<text x="{X(z)}" y="75" text-anchor="middle" font-size="12" font-style="italic">z</text>
<text x="{X(0)}" y="75" text-anchor="middle" font-size="10" fill="#555">0</text></svg>"""


def pagina(segno: int) -> str:
    decimi = range(34, -1, -1) if segno < 0 else range(35)
    righe = []
    for d in decimi:
        celle = "".join(f"<td>{num(PHI(segno * (d * 10 + c) / 100), 4)}</td>" for c in range(10))
        righe.append(f"<tr><th>{'−' if segno < 0 else ''}{num(d / 10, 1)}</th>{celle}</tr>")
    nome, es = ("negativi", -1.23) if segno < 0 else ("positivi", 1.23)
    s = "−" if segno < 0 else ""
    return f"""<section><header><div><h1>Tabella Z: valori di <i>z</i> {nome}</h1>
<p>Ogni casella contiene Φ(<i>z</i>) = P(<i>Z</i> ≤ <i>z</i>), l'area a sinistra di <i>z</i> sotto la distribuzione normale standard.
La riga dà <i>z</i> fino al primo decimale, la colonna il secondo.</p>
<p>Esempio: per Φ({s}1,23) riga {s}1,2 e colonna 0,03, cioè {num(PHI(es), 4)}.</p></div>{campana(1.0 * segno)}</header>
<table><thead><tr><th><i>z</i></th>{''.join(f'<th>0,0{c}</th>' for c in range(10))}</tr></thead><tbody>{''.join(righe)}</tbody></table></section>"""


HTML = f"""<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>Tabella Z: distribuzione normale standard</title><style>
@page{{size:A4;margin:12mm 14mm}}
body{{font-family:"Noto Sans","DejaVu Sans",Arial,sans-serif;color:#111;margin:0;font-size:9pt;line-height:1.35}}
section{{break-after:page}} section:last-child{{break-after:auto}}
header{{display:flex;justify-content:space-between;gap:8mm;align-items:center;margin-bottom:3mm}}
h1{{font-size:14pt;margin:0 0 1mm;color:#303f9f}} p{{margin:0 0 1mm}} svg{{flex:none}}
table{{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;font-size:9.2pt}}
th,td{{text-align:center;padding:1.05mm 0;border:0.4pt solid #c9cdd6}}
th{{background:#e8eaf6;font-weight:700}} tbody tr:nth-child(5n) :is(th,td){{border-bottom:1pt solid #5c6bc0}}
</style></head><body>{pagina(-1)}{pagina(1)}</body></html>"""


def main() -> int:
    exe = os.environ.get("CHROME_BIN") or next(filter(None, map(shutil.which, ("google-chrome", "chromium", "chromium-browser"))), None)
    if not exe:
        print("Serve Chrome o Chromium (oppure CHROME_BIN).", file=sys.stderr)
        return 1
    with tempfile.TemporaryDirectory() as tmp:
        f = Path(tmp) / "tabella.html"
        f.write_text(HTML, encoding="utf-8")
        subprocess.run([exe, "--headless", "--disable-gpu", f"--user-data-dir={tmp}/profilo", "--no-pdf-header-footer",
                        f"--print-to-pdf={OUT}", f.as_uri()], check=True, capture_output=True, timeout=90)
    print(OUT)
    return 0


if __name__ == "__main__":
    sys.exit(main())
