"""Regenerates data.sql from davidluzgouveia/kanji-data (KANJIDIC). Usage: python seed.py kanji.json"""
import json, sys, pathlib
d = json.load(open(sys.argv[1], encoding='utf-8'))
pick = sorted((k for k, v in d.items() if v['jlpt_new'] in (4, 5)),
              key=lambda k: (-d[k]['jlpt_new'], d[k]['freq'] or 9999))[:100]
q = lambda s: "'" + s.replace("'", "''") + "'"
out = []
for i, k in enumerate(pick, 1):
    v = d[k]
    out.append(f"INSERT INTO kanji VALUES ({i},{q(k)},{v['strokes']},{v['jlpt_new']});")
    for n, m in enumerate([m for m in v['meanings'] if 'Radical' not in m][:3]):
        out.append(f"INSERT INTO kanji_meaning VALUES ({i},{n},{q(m)});")
    for t, key in (('ON', 'readings_on'), ('KUN', 'readings_kun')):
        for n, r in enumerate(v[key][:4]):
            out.append(f"INSERT INTO kanji_reading VALUES ({i},'{t}',{n},{q(r)});")
p = pathlib.Path(__file__).parent.parent / 'backend/src/main/resources/data.sql'
p.write_text('\n'.join(out) + '\n', encoding='utf-8')
print(len(pick))
