"""Render a static HTML fragment with a canvas's own styles, to check a new layout when the viewer can't open the canvas.

Usage: /usr/bin/python3 -I scripts/css_mock.py <Main.dc.html> <fragment.html> <out.png> [--width 1100 --height 900]

The fragment is plain HTML that copies the structure the prototype will produce (the same classes, the same nesting),
for example a drawer: <div class="drw"><div class="db"> ...blocks... </div></div>. All <style> blocks of Main are
inlined, animations are switched off, and a drawer is shown in place. Look at the screenshot yourself. It checks CSS
layout only: it is not the real viewer, so say so when you report it.
"""
import argparse, re, sys
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('main'); ap.add_argument('fragment'); ap.add_argument('out')
ap.add_argument('--width', type=int, default=1100); ap.add_argument('--height', type=int, default=900)
a = ap.parse_args()
css = "\n".join(re.findall(r'<style[^>]*>([\s\S]*?)</style>', open(a.main, encoding='utf-8').read()))
frag = open(a.fragment, encoding='utf-8').read()
html = ("<!doctype html><html><head><meta charset='utf-8'><style>" + css + "</style><style>"
        "body{margin:0} *{animation:none!important;transition:none!important}"
        ".drw{position:fixed;right:0;top:0;bottom:0;width:" + str(a.width - 100) + "px;display:flex;flex-direction:column;"
        "background:#fff;transform:none!important;opacity:1!important;visibility:visible!important;z-index:9}"
        "</style></head><body>" + frag + "</body></html>")
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': a.width, 'height': a.height})
    pg.set_content(html); pg.wait_for_timeout(300); pg.screenshot(path=a.out); b.close()
print(a.out)
