"""Open a prototype in headless Chromium, visit every route, report console errors,
and (with --stories) play every story step and scenario and report targets that are missing.

usage: python3 -I check_prototype.py <served_dir> [--stories] [--shots <dir>]
"""
import sys, json, threading, functools, http.server, socketserver, pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(sys.argv[1]).resolve()
stories = '--stories' in sys.argv
shots = pathlib.Path(sys.argv[sys.argv.index('--shots') + 1]) if '--shots' in sys.argv else None

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
Handler = functools.partial(Quiet, directory=str(root))
srv = socketserver.TCPServer(('127.0.0.1', 0), Handler)
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{port}/index.html'

errors, problems = [], []
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1440, 'height': 900})
    pg.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
    pg.on('console', lambda m: m.type == 'error' and 'fonts.g' not in m.text and errors.append(f'console: {m.text}'))
    pg.goto(base); pg.wait_for_timeout(600)
    routes = pg.evaluate("Object.keys(window.PROTO ? PROTO.routes() : {})") or []
    if not routes:
        routes = pg.evaluate("[...document.querySelectorAll('#side a.nv')].map(a=>a.getAttribute('href').slice(1))")
    for r in routes:
        pg.evaluate(f"location.hash={json.dumps(r)}"); pg.wait_for_timeout(250)
        if shots:
            shots.mkdir(parents=True, exist_ok=True); pg.screenshot(path=str(shots / f'route-{r}.png'))
    print(f'routes visited: {len(routes)}')
    if stories:
        report = pg.evaluate("window.StoryPlayer ? StoryPlayer.audit() : null")
        if report is None:
            problems.append('story player did not load')
        else:
            for s in report:
                for issue in s['issues']:
                    problems.append(f"{s['id']}: {issue}")
                print(f"{s['id']}: {s['steps']} steps, {s['scenarios']} scenarios, {len(s['issues'])} issues")
                for link in s['links']:
                    pg.goto(base + '#' + link); pg.reload(); pg.wait_for_timeout(900)
                    t = pg.evaluate("StoryPlayer.lastTarget()")
                    if t['found'] is False: problems.append(f"{s['id']} scenario {link}: {t['selector']} not found")
                    if shots and s['scenarios'] and link.startswith('story-b1--'):
                        pg.screenshot(path=str(shots / ('scenario-' + link.split('--')[1] + '.png')))
        if shots:
            pg.goto(base + '#story-b1'); pg.reload(); pg.wait_for_timeout(900)
            pg.screenshot(path=str(shots / 'story-B1.png'))
    b.close()
srv.shutdown()
for e in errors: print('ERROR', e)
for x in problems: print('MISSING', x)
print('OK' if not errors and not problems else f'{len(errors)} errors, {len(problems)} walkthrough problems')
