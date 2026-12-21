import csv, json, sys
src, out = sys.argv[1], sys.argv[2]
def fnv(s):
    h = 0x811c9dc5
    for b in s.encode():
        h ^= b; h = (h * 0x01000193) & 0xffffffff
    return h
def b36(n):
    a='0123456789abcdefghijklmnopqrstuvwxyz'; s=''
    while n: n,r=divmod(n,36); s=a[r]+s
    return s or '0'
places=[]; ids=set()
for r in csv.DictReader(open(src, encoding='utf-8')):
    if r['source'] not in ('gtavimap','gta6help'): continue  # gtadb rows: app already has gtadb itself
    near = (r['near'] or r['area'] or '').strip()
    parts = [p.strip() for p in near.split(',') if p.strip()]
    district = parts[0] if len(parts) >= 2 else ''
    area = parts[-1] if parts else 'Leonida'
    pid = 'H' + b36(fnv(r['key']))
    assert pid not in ids, r['key']; ids.add(pid)
    p = {'id': pid, 'n': r['name'].strip(), 'c': r['category'], 'x': round(float(r['x'])), 'y': round(float(r['y'])),
         'a': area, 's': r['source']}
    if district: p['d'] = district
    if r['note'].strip(): p['note'] = r['note'].strip()
    places.append(p)
meta = {
  'source': 'GTA6Help map data (https://gta6help.com/map/data/), snapshot github.com/clientswebynite-blip/gta6-leonida-data',
  'attribution': {
    'gta6help': 'Map data: GTA6Help (https://gta6help.com/map/data/), CC BY 4.0',
    'gtavimap': 'Location data: GTAVIMap by jeanropke (https://jeanropke.github.io/GTAVIMap/)',
  },
  'notes': 'Rows with source gtadb left out (taken from gtadb.org directly). photoUrl screenshots not included.',
  'count': len(places),
}
json.dump({'meta': meta, 'places': places}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(places))
