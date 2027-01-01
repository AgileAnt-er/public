"""Run python woordenboek/build.py [path/to/wordlist.txt] to regenerate data.js."""
from pathlib import Path
import json
import sys
import unicodedata

folder = Path(__file__).parent
source = Path(sys.argv[1]) if len(sys.argv)>1 else folder / "wordlist.txt"
# Source: https://github.com/OpenTaal/opentaal-wordlist (see LICENSE.txt).
exclude = set("""ab bh br bv cc cd cg cl cm cv dc dj dl dm hd hg hl ic id kg km lp mg ml mm
mp ms nm ns nv ov pc pg pr sf sm tb tl tv ub ud uv vj vo vp vu wc wo btw dvd gsm gps vzw
sms cao vmbo hbo vwo mbo omg usb pdf html bpm
hz khz mhz gb mb kb kw""".split())
def plain(w):
    return "".join(c for c in unicodedata.normalize("NFD", w) if not unicodedata.combining(c))

words = {}
for w in source.read_text(encoding="utf-8").splitlines():
    if not w.isalpha() or not w.islower() or len(w)>9 or w in exclude:
        continue
    key = plain(w)
    if not key.isascii() or (len(w)==1 and key!="u"):
        continue
    if key not in words or w==key:
        words[key] = w

result = "// Nederlandse woordenlijst © OpenTaal, gefilterd voor dit spel. Zie woordenboek/LICENSE.txt.\n"
result += "window.quizLexicon = " + json.dumps(" ".join(words.values()),ensure_ascii=False) + ";\n"
(folder.parent / "data.js").write_text(result, encoding="utf-8")
