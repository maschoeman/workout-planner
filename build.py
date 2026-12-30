"""Builds the standalone app into docs/, which GitHub Pages serves, and a zip of it. Run: python3 build.py"""
import hashlib, pathlib, shutil, zipfile
root = pathlib.Path(__file__).parent; out = root / 'docs'; out.mkdir(exist_ok=True)
for d in ('src', 'standalone-extra'):
    for f in (root / d).iterdir(): shutil.copy(f, out / f.name)
html = (out / 'index.html').read_text()
html = html.replace('<!--app-->', '''<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png">
<meta name="theme-color" content="#c8102e"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Workouts">
<meta name="robots" content="noindex"><meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'self' https://api.anthropic.com https://api.github.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'">''')
(out / 'index.html').write_text(html)
files = sorted(p for p in out.iterdir() if p.name != 'sw.js')
v = hashlib.sha256(b''.join(p.read_bytes() for p in files)).hexdigest()[:10]
(out / 'sw.js').write_text((root / 'standalone-extra/sw.js').read_text().replace('workouts-VERSION', 'workouts-' + v))
with zipfile.ZipFile(root / 'workout-app.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for p in sorted(out.iterdir()): z.write(p, p.name)
print(v, len(files) + 1, 'files')
