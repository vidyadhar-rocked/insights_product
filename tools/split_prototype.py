"""Split a single-file Claude prototype into the shared multi-file format.

usage: python3 split_prototype.py <input.html> <out_dir> [--player]

Output:
  <out_dir>/index.html            shell markup + script tags
  <out_dir>/app/styles/tokens.css design tokens (:root variables)
  <out_dir>/app/styles/app.css    all other styles
  <out_dir>/app/js/NN-<section>.js one file per section of the original script
With --player, index.html also loads the prototype adapter, scenarios and the story player.
"""
import re, sys, pathlib

src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
with_player = '--player' in sys.argv
html = src.read_text(encoding='utf-8')
lines = html.split('\n')

title = re.search(r'<title>(.*?)</title>', html).group(1)
fonts = re.findall(r'<link [^>]*fonts\.googleapis[^>]*>', html)

# styles
css_blocks = re.findall(r'<style>\n?(.*?)</style>', html, flags=re.S)
css = '\n'.join(b.strip('\n') for b in css_blocks)
m = re.search(r'^:root\{[^\n]*\}$', css, flags=re.M)
tokens = m.group(0) if m else ''
app_css = css.replace(tokens, '').strip() + '\n'

# body markup (everything in <body> that is not a style or script block)
body = html.split('<body>', 1)[1].rsplit('</body>', 1)[0]
body = re.sub(r'<style>.*?</style>\n?', '', body, flags=re.S)
body = re.sub(r'<script>.*?</script>\n?', '', body, flags=re.S).strip()

# script: drop the block wrapper so sections can live in separate classic scripts
script = re.search(r'<script>\n\{\n(.*)\n\}\n</script>', html, flags=re.S).group(1)
hdr = re.compile(r'^/\* -{10} (.+?)(?: -{10}.*)?$')
sections, name, buf = [], 'core', []
for ln in script.split('\n'):
    mm = hdr.match(ln)
    if mm and any(x.strip() and not x.startswith('/*') for x in buf):
        sections.append((name, buf)); buf = []
    if mm:
        name = mm.group(1)
    buf.append(ln)
sections.append((name, buf))

def slug(s):
    s = re.sub(r'\(.*?\)', '', s.split(':')[0].split('›')[0].split(',')[0])
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40] or 'section'

js_dir = out / 'app' / 'js'; js_dir.mkdir(parents=True, exist_ok=True)
(out / 'app' / 'styles').mkdir(parents=True, exist_ok=True)
for old in js_dir.glob('*.js'): old.unlink()
files = []
for i, (n, b) in enumerate(sections):
    fn = f'{i:02d}-{slug(n)}.js'
    (js_dir / fn).write_text('\n'.join(b).strip('\n') + '\n', encoding='utf-8')
    files.append(fn)
(out / 'app' / 'styles' / 'tokens.css').write_text(tokens + '\n', encoding='utf-8')
(out / 'app' / 'styles' / 'app.css').write_text(app_css, encoding='utf-8')

tags = '\n'.join(f'<script src="app/js/{f}"></script>' for f in files)
extra_css = '\n<link rel="stylesheet" href="player/story-player.css">' if with_player else ''
extra_js = ('\n<!-- Layer 2: story walkthroughs. Remove these three lines and the prototype is plain Layer 1. -->'
            '\n<script src="app/adapter.js"></script>\n<script src="stories/manifest.js"></script>'
            '\n<script src="player/story-player.js"></script>') if with_player else ''
index = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
{chr(10).join(fonts)}
<link rel="stylesheet" href="app/styles/tokens.css">
<link rel="stylesheet" href="app/styles/app.css">{extra_css}
</head>
<body>
{body}
{tags}{extra_js}
</body>
</html>
'''
(out / 'index.html').write_text(index, encoding='utf-8')
print(f'{src.name}: {len(files)} script files, {len(css_blocks)} style blocks -> {out}')
