"""Adds example words and sentences to data.sql (run after seed.py).
Usage: python words.py jmdict-examples-eng.json   (from scriptin/jmdict-simplified releases)"""
import json, re, sys, pathlib

sql = pathlib.Path(__file__).parent.parent / 'backend/src/main/resources/data.sql'
lines = [l for l in sql.read_text(encoding='utf-8').splitlines() if 'INTO kanji_word ' not in l]
ids = {m[2]: int(m[1]) for l in lines if (m := re.match(r"MERGE INTO kanji VALUES \((\d+),'(.)'", l))}
unsuitable = re.compile(r'\b(kill|die[ds]?|dead|death|murder|suicide|sex|drunk|hate|stupid|blood|war|gun)', re.I)
found = {k: [] for k in ids}

for w in json.load(open(sys.argv[1], encoding='utf-8'))['words']:
    form = next((k['text'] for k in w['kanji'] if k['common']), None)
    sense = w['sense'][0]
    if not form or {'uk', 'arch', 'vulg', 'sl', 'derog', 'obs', 'rare'} & set(sense['misc']):
        continue
    pairs = [(s['sentences'][0]['text'], s['sentences'][1]['text']) for s in sense['examples']]
    pairs = [p for p in pairs if form in p[0] and len(p[0]) <= 30 and not unsuitable.search(p[1])]
    if not pairs:
        continue
    reading = next(k['text'] for k in w['kana']
                   if k['appliesToKanji'] == ['*'] or form in k['appliesToKanji'])
    meaning = '; '.join(g['text'] for g in sense['gloss'][:2])
    unknown = sum('\u4e00' <= c <= '\u9fff' and c not in ids for c in form)
    # Words with more dictionary examples tend to be more common.
    examples = sum(len(s['examples']) for s in w['sense'])
    for k in set(form) & ids.keys():
        found[k].append(((unknown, -examples, len(form), form), form, reading, meaning, *min(pairs, key=lambda p: len(p[0]))))

q = lambda s: "'" + s.replace("'", "''") + "'"
for k, i in ids.items():
    for n, row in enumerate(sorted(found[k])[:3]):
        lines.append(f"MERGE INTO kanji_word VALUES ({i},{n},{','.join(map(q, row[1:]))});")
sql.write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('kanji without words:', [k for k in ids if not found[k]])
