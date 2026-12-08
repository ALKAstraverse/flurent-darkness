"""Run from repository root; verify explicit release-file boundaries."""
from pathlib import Path
import json, re

root=Path(__file__).resolve().parents[1]
manifest=json.loads((root/'composer.json').read_text())
assert manifest['name']=='alk-astraverse/flurent-darkness'
assert manifest['type']=='flarum-extension'
assert manifest['extra']['flarum-extension']['title']=='Flurent Darkness'
for folder in ['js/src','js/dist','less','locale']:
    for p in (root/folder).rglob('*'):
        if not p.is_file(): continue
        assert p.suffix!='.map',p
        text=p.read_text()
        assert not re.search(r'alk\.xx\.kg|/home/ubuntu|/var/www|dmca\.com|IMGBB|CF_API_TOKEN',text,re.I),p
assert (root/'js/dist/forum.js').stat().st_size>1000
print('PASS package identity and release source boundary checks')
