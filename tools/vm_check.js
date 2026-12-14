// Check a Claude Design canvas's prototype without a browser: run every story step and scenario state through the
// prototype's view model in Node, and flag blocks the canvas template cannot draw.
//
// Use it when canvas_check.py can't run (the preview tool refuses canvases edited from outside the organization),
// and as a quick check before every publish. It does not replace looking at the screens: it can't run `click`
// selectors or check highlight targets, and it can't see layout problems (CSS). For a new layout, also render a
// static mock with Main's styles (see canvas-story-layer.md, "Checking without the viewer").
//
// Usage: node scripts/vm_check.js <project dir> [story ID ...]
//
// Assumptions (true for the Insights canvases): Main.dc.html has one <script type="text/x-dc" data-dc-script> whose
// code defines the state object `S`, a `go(route)` function and a `buildVM()` that returns { blocks: [...] }, and a
// template that loops `blocks` as one variable and `<block>.kids` as another. Story files call STORY({...}).
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.resolve(process.argv[2] || '.');
const only = process.argv.slice(3);
const main = fs.readFileSync(path.join(dir, 'Main.dc.html'), 'utf8');
const code = [...main.matchAll(/<script[^>]*data-dc-script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');

// What the template can draw: the lists it loops over, and the fields it reads, per loop variable.
const loops = [...main.matchAll(/<sc-for list="\{\{\s*([\w.]+)\s*\}\}" as="(\w+)"/g)].map(m => ({ list: m[1], as: m[2] }));
const varOf = list => (loops.find(l => l.list === list) || {}).as;
const bVar = varOf('blocks'), kVar = bVar && varOf(bVar + '.kids');
if (!bVar || !kVar) { console.error('vm_check: the template has no `blocks` → `<b>.kids` loops; this script does not fit this canvas.'); process.exit(2); }
const fieldsOf = v => new Set([...main.matchAll(new RegExp('\\{\\{\\s*' + v + '\\.(\\w+)', 'g'))].map(m => m[1]));
const listsOf = v => new Set(loops.filter(l => l.list.startsWith(v + '.')).map(l => l.list.slice(v.length + 1)));
const B = { fields: fieldsOf(bVar), lists: listsOf(bVar) }, K = { fields: fieldsOf(kVar), lists: listsOf(kVar) };
const IGNORE = new Set(['cls', 'bcls', 'st', 'go', 'c', 'id', 'key']);

function lint(vmOut, where, issues) {
  (vmOut.blocks || []).forEach((b, bi) => {
    (b.kids || []).forEach((k, ki) => {
      if (!k || typeof k !== 'object') return;
      const keys = Object.keys(k).filter(x => !IGNORE.has(x) && k[x] !== undefined && k[x] !== null && k[x] !== '' && k[x] !== false);
      const at = `${where} · block ${bi} (${b.cls || ''}) · kid ${ki} (${k.cls || ''})`;
      for (const x of keys) {
        const top = x.split('.')[0];
        if (Array.isArray(k[x]) && !K.lists.has(x) && ![...K.lists].some(l => l.startsWith(x + '.'))) { issues.push(`${at}: list "${x}" is not drawn by the template (${kVar}.${x} is never looped). A block nested inside another block renders nothing.`); continue; }
        if (!K.fields.has(top) && !K.lists.has(top) && ![...K.lists].some(l => l.startsWith(top + '.'))) issues.push(`${at}: field "${x}" is not read by the template.`);
      }
      if (keys.length && !keys.every(x => Array.isArray(k[x]) && !K.lists.has(x)) && !keys.some(x => K.fields.has(x) || K.lists.has(x) || [...K.lists].some(l => l.startsWith(x + '.')))) issues.push(`${at}: nothing in this block is drawn (keys: ${keys.join(', ')}).`);
    });
  });
}

function fresh() {
  const ctx = { console: { log() {}, warn() {}, error() {} }, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, navigator: { clipboard: { writeText() {} } }, requestAnimationFrame() {}, DCLogic: class {},
    document: { querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, removeEventListener() {}, body: {} },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, addEventListener() {}, removeEventListener() {}, innerWidth: 1440, innerHeight: 900 };
  ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(code + '\n;globalThis.__api={S:()=>S,go:typeof go==="function"?go:null,build:typeof buildVM==="function"?buildVM:null};try{RR=()=>{}}catch(e){}', ctx, { timeout: 10000 });
  return ctx.__api;
}

const storyDir = path.join(dir, 'story-layer', 'stories');
const files = fs.readdirSync(storyDir).filter(f => f.endsWith('.js'));
let total = 0, bad = 0; const issues = [];
for (const f of files) {
  let story; global.STORY = s => { story = s; }; delete require.cache[path.join(storyDir, f)]; require(path.join(storyDir, f));
  if (!story || (only.length && !only.includes(story.id))) continue;
  const items = (story.steps || []).map((x, i) => ['step ' + (i + 1), x]).concat((story.scenarios || []).map(x => ['scenario ' + x.id, x]));
  for (const [label, x] of items) {
    if (!x.route && !x.state) continue;
    total++; const where = `${story.id} ${label}`; const before = issues.length;
    try {
      const api = fresh(); if (!api.build) { console.error('vm_check: no buildVM() in Main'); process.exit(2); }
      if (x.route && api.go) api.go(x.route);
      const S = api.S(); Object.entries(x.state || {}).forEach(([k, v]) => { S[k] = JSON.parse(JSON.stringify(v)); });
      lint(api.build(), where, issues);
      if (x.click && x.click.length) { /* clicks need a DOM: canvas_check.py covers them */ }
    } catch (e) { issues.push(`${where}: the view model threw: ${String(e && e.message || e).slice(0, 300)}`); }
    if (issues.length > before) bad++;
  }
}
const uniq = [...new Set(issues)];
uniq.forEach(i => console.log('✗ ' + i));
console.log(`vm_check: ${total} states run, ${bad} with problems, ${uniq.length} issues. Clicks and highlight targets are not checked here.`);
process.exit(uniq.length ? 1 : 0);
