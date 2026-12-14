#!/usr/bin/env python3
"""Rebuild every story artboard from Main.dc.html, and add new ones.

    python3 sync_story_artboards.py <canvas project dir> [NEW_ID ...]

A story artboard (Story-<ID>.dc.html) mounts Main in walkthrough mode, but it
only sees Main's styles if it carries its own copy of Main's <head> lines and
<helmet>. Copying by hand after every CSS change is easy to forget, so run this
after any change to Main's <head> or <helmet>, and to add a story artboard.

- Each existing Story-*.dc.html is rewritten from Main: Main's <head> lines
  (minus its title and its story scripts), the player, its own story script,
  then Main's <helmet> verbatim, then the dc-import.
- Each NEW_ID gets a new artboard and a board on the Stories page in
  canvas.json, to the right of the last story board, titled "<ID> · <title>"
  from story-layer/stories/<ID>.js.
- Main.dc.html must already load story-layer/stories/<ID>.js (add the script
  tag yourself); the script says so if it doesn't.

Prints what it changed. Never touches Main.dc.html or the story files.
"""
import json, os, re, sys

proj = sys.argv[1]
new_ids = sys.argv[2:]
main = open(os.path.join(proj, 'Main.dc.html'), encoding='utf-8').read()

head = main[main.index('<head>') + len('<head>'):main.index('</head>')]
keep = []
for ln in head.strip('\n').split('\n'):
    if re.search(r'<title>|story-layer/stories/|story-layer/story-player\.(js|css)', ln):
        continue
    keep.append(ln)
h0 = main.index('<helmet>')
helmet = main[h0:main.index('</helmet>', h0) + len('</helmet>')]

def build(sid):
    return '\n'.join([
        '<!doctype html>', '<html lang="en">', '<head>',
        '<meta charset="utf-8">', f'<title>Story {sid}</title>',
        *[ln for ln in keep if ln.strip() and not ln.startswith('<meta charset')],
        '<link rel="stylesheet" href="./story-layer/story-player.css">',
        '<script src="./story-layer/story-player.js"></script>',
        f'<script src="./story-layer/stories/{sid}.js"></script>',
        '</head>', '<body>', '<x-dc>', helmet,
        f'<dc-import name="Main" story="{sid}" hint-size="100%,900px"></dc-import>',
        '</x-dc>',
        '<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":1440,"height":900}}\'>',
        'class Component extends DCLogic {', '  renderVals() { return {}; }', '}', '</script>',
        '</body>', '</html>', ''])

fname = lambda sid: f"Story-{sid.replace('.', '-')}.dc.html"   # artboard paths: letters, digits and '-' only
existing = []
for f in sorted(os.listdir(proj)):
    if f.startswith('Story-') and f.endswith('.dc.html'):
        m = re.search(r'<dc-import name="Main" story="([^"]+)"', open(os.path.join(proj, f), encoding='utf-8').read())
        if m:
            existing.append(m.group(1))
            if f != fname(m.group(1)):
                print(f'WARNING: {f} should be named {fname(m.group(1))} so #play-{fname(m.group(1))[:-8]} links work')
for sid in existing + [i for i in new_ids if i not in existing]:
    p = os.path.join(proj, fname(sid)) if sid not in existing else os.path.join(proj, next(f for f in os.listdir(proj) if f.startswith('Story-') and f'story="{sid}"' in open(os.path.join(proj, f), encoding='utf-8').read()))
    old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
    new = build(sid)
    if old != new:
        open(p, 'w', encoding='utf-8').write(new)
        print(('updated ' if old else 'created ') + os.path.basename(p))
    if f'story-layer/stories/{sid}.js' not in main:
        print(f'WARNING: Main.dc.html does not load story-layer/stories/{sid}.js')

cj = os.path.join(proj, 'canvas.json')
c = json.load(open(cj, encoding='utf-8'))
boards = c['boards']
added = False
for sid in new_ids:
    k = fname(sid)
    if k in boards:
        continue
    sp = os.path.join(proj, 'story-layer', 'stories', f'{sid}.js')
    m = re.search(r'["\']?title["\']?\s*:\s*(["\'])(.+?)\1', open(sp, encoding='utf-8').read()) if os.path.exists(sp) else None
    stories = [b for b in boards.values() if b.get('page') == 'stories']
    x = max((b['x'] + b['w'] for b in stories), default=-80) + 80
    boards[k] = {'expand': 'fill', 'h': 900, 'is_interactive': True, 'page': 'stories',
                 'title': f'{sid} · {m.group(2) if m else sid}', 'w': 1440, 'x': x, 'y': 0}
    if k not in c.get('order', []):
        c.setdefault('order', []).append(k)
    added = True
    print(f'added board {k} at x={x}')
if added:
    json.dump(c, open(cj, 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
