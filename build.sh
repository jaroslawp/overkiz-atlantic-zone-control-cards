#!/bin/sh
# Joins the translations and the two cards into the one distributed file, and writes translations/en.json (every text).
# Each card source is wrapped in a block so their top-level names stay apart; src/i18n.js is shared by both.
cd "$(dirname "$0")" || exit 1
out=overkiz-atlantic-zone-control-cards.js
python3 - <<'PY' || exit 1
import json, re, glob, os
keys = set()
for f in ("src/settings-card.js", "src/thermostat-card.js"):
    for m in re.finditer(r'\btra?\(("(?:[^"\\]|\\.)*")', open(f, encoding="utf-8").read()):
        keys.add(json.loads(m.group(1)))
extra = re.search(r'/\*EXTRA\*/(.*?)/\*END-EXTRA\*/', open("src/i18n.js", encoding="utf-8").read(), re.S).group(1)
keys.update(json.loads(extra))
keys = sorted(keys, key=str.lower)
json.dump({k: k for k in keys}, open("translations/en.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
langs = {}
for f in sorted(glob.glob("translations/*.json")):
    lang = os.path.basename(f)[:-5]
    if lang == "en": continue
    t = json.load(open(f, encoding="utf-8"))
    unknown = [k for k in t if k not in keys]
    if unknown: print(f"{f}: {len(unknown)} texts no longer used, e.g. {unknown[0]!r}")
    missing = [k for k in keys if not t.get(k)]
    if missing: print(f"{f}: {len(missing)} of {len(keys)} texts not translated")
    langs[lang] = {k: v for k, v in t.items() if k in keys and v and v != k}
src = open("src/i18n.js", encoding="utf-8").read()
src = src.replace("/*TRANSLATIONS*/{}/*END*/", json.dumps(langs, ensure_ascii=False, separators=(",", ":")))
open(".i18n.built.js", "w", encoding="utf-8").write(src)
print(f"{len(keys)} texts, languages: {', '.join(langs) or 'none (English only)'}")
PY
{
  echo "/* overkiz-atlantic-zone-control-cards: two dashboard cards for an Atlantic Pass APC Zone Control (Overkiz integration)."
  echo " * Built from src/ by build.sh: edit the sources, not this file. */"
  cat .i18n.built.js
  for f in src/settings-card.js src/thermostat-card.js; do
    echo "{"
    cat "$f"
    echo "}"
  done
} > "$out"
rm -f .i18n.built.js
node --check "$out" && echo "built $out"
