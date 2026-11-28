"""Mətn korpusu: platformanın öz Azərbaycan dilli dərsləri (Fəsil 1–8), işarələmədən təmizlənmiş."""
import re
from pathlib import Path

CHAPTERS = Path(__file__).resolve().parents[2]


def az_lower(s):
    return s.replace("İ", "i").replace("I", "ı").lower()      # Azərbaycan dilinin i/ı qaydası


def clean(mdx):
    s = re.sub(r"```.*?```", " ", mdx, flags=re.S)             # kod blokları
    s = re.sub(r"\$\$.*?\$\$", " ", s, flags=re.S)             # düsturlar
    s = re.sub(r"\$[^$\n]*\$", " ", s)
    s = re.sub(r"<[^>]+>", " ", s)                             # MDX komponentləri
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)             # keçidlər → mətn
    s = re.sub(r"`[^`]*`", " ", s)
    s = re.sub(r"[|#*>_]", " ", s)
    s = az_lower(s)
    s = re.sub(r"[^a-zəğıöüşç0-9 .,:;!?()\-–—«»“”\n]", " ", s)
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\s*\n\s*", "\n", s)
    return s.strip()


def load_corpus(max_chars=None):
    files = sorted(p for p in CHAPTERS.glob("0[1-8]-*/lessons/*.mdx"))
    text = "\n".join(clean(p.read_text(encoding="utf-8")) for p in files)
    return text[:max_chars] if max_chars else text


if __name__ == "__main__":
    t = load_corpus()
    print(len(t), "simvol,", len(set(t)), "fərqli simvol")
