"""Make a portable preview, an inline homepage and an editable source archive."""
from base64 import b64encode
from mimetypes import guess_type
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile

from build import build, ROOT

out = ROOT.parent
site = out / 'Bold-Slate-04-site'
pages = ['index.html', *build()]
styles = ['style.css', 'pages.css']
scripts = ['art.js', 'page.js', 'conversation.js', 'covers.js']
assets = sorted(p.relative_to(ROOT).as_posix() for p in (ROOT/'assets').glob('*') if p.is_file() and not p.name.startswith('.'))
web_files = pages + styles + scripts + assets


def portable(text, prefix):
    """Resolve pretty directory links, including the sector link in page.js, on disk."""
    return re.sub(r'href="/([^"#]*)(#[^"]*)?"',
                  lambda m: f'href="{prefix}{m[1]}index.html{m[2] or ""}"', text)


with ZipFile(out / (site.name+'.zip'), 'w', ZIP_DEFLATED) as archive:
    for name in web_files:
        target = site / name
        target.parent.mkdir(exist_ok=True, parents=True)
        src = ROOT / name
        if name in pages or name == 'page.js':
            target.write_text(portable(src.read_text(), '../'*name.count('/')))
        else:
            target.write_bytes(src.read_bytes())
        archive.write(target, name)

# Keep the previous inline homepage format, with links to the adjacent preview folder.
html = (ROOT/'index.html').read_text()
for sheet in styles:
    html = html.replace(f'<link rel="stylesheet" href="{sheet}">', '<style>'+(ROOT/sheet).read_text()+'</style>')
for script in scripts:
    html = html.replace(f'<script src="{script}"></script>', '<script>'+(ROOT/script).read_text()+'</script>')
html = portable(html, site.name+'/')
for name in assets:
    asset = ROOT / name
    if asset.suffix == '.txt':
        html = html.replace('</body>', '<!--\n'+asset.read_text()+'\n--></body>')
    else:
        uri = 'data:'+guess_type(name)[0]+';base64,'+b64encode(asset.read_bytes()).decode()
        html = html.replace(name, uri)
assert 'assets/' not in html and '<script src=' not in html and 'rel="stylesheet"' not in html
(out / 'Bold-Slate-04.html').write_text(html)

sources = ['build.py', 'package.py', 'preview.mjs', 'contact.mjs', 'README.md', 'content/industries.py']
sources += sorted(p.relative_to(ROOT).as_posix() for p in (ROOT/'content').rglob('*.md'))
with ZipFile(out/'Bold-Slate-04-source.zip', 'w', ZIP_DEFLATED) as archive:
    for name in web_files + sources:
        archive.write(ROOT / name, 'round4/'+name)
print(f'Packaged {len(pages)} pages, {len(web_files)} site files and {len(sources)} additional source files.')
