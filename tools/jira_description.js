// Print a Jira description for one story, in RockED's ticket format:
// User Story, Description, Acceptance Criteria, Dependencies, Out of scope, Reference link (empty sections left out).
// Usage: node scripts/jira_description.js <story file> <canvas url> <repo path of the story file> [jira keys JSON, e.g. '{"B1":"RE-12843"}']
// Dependencies get their ticket keys from the other story files in the same folder (their `jira` field); the optional
// JSON only adds or overrides keys. A dependency with no ticket yet is printed with a warning on stderr.
const fs = require('fs'), path = require('path');
const file = path.resolve(process.argv[2]);
let S; global.STORY = s => { S = s; }; require(file);
const url = process.argv[3], repoPath = process.argv[4], keys = {};
for (const f of fs.readdirSync(path.dirname(file)).filter(f => f.endsWith('.js') && f !== 'manifest.js')) {
  let o; global.STORY = s => { o = s; }; try { require(path.join(path.dirname(file), f)); } catch (e) { continue; }
  if (o && o.id && o.jira) keys[o.id] = o.jira;
}
Object.assign(keys, JSON.parse(process.argv[5] || '{}'));
(S.depends || []).filter(d => !keys[d]).forEach(d => console.error(`jira_description: ${d} has no ticket yet; listed without a key`));
const o = [], sec = (h, lines) => { if (lines.length) o.push(`## ${h}`, '', ...lines, ''); };
sec('User Story', [S.summary]);
const open = (S.questions || []).filter(q => !q.resolved);
const desc = (S.description && S.description.length ? S.description : S.rules || []).map(d => '* ' + d);
if (open.length) desc.push('', 'To confirm in refinement:', ...open.map(q => `* ${q.q} _Owner: ${q.owner}._${q.proposal ? ' Proposal: ' + q.proposal : ''}`));
sec('Description', desc);
sec('Acceptance Criteria', (S.acceptance || []).map((a, i) => `${i + 1}. **Given** ${a.given}, **when** ${a.when}, **then** ${a.then}.`));
sec('Dependencies', (S.depends || []).map(d => `* ${d}${keys[d] ? ' (' + keys[d] + ')' : ''}`));
sec('Out of scope', (S.outOfScope || []).map(d => '* ' + d));
sec('Reference link', [`* [Open the walkthrough](${url}#play-Story-${S.id.replace(/\./g, '-')}) (story ${S.id})`, `* Request: ${(S.covers || []).join(', ')}`, `* Story file: ${repoPath}`]);
console.log(o.join('\n').trim());
