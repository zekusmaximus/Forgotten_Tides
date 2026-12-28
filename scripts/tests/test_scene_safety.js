const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { buildCompilation } = require('../compile_stories');
const { buildPublication } = require('../compile_publication');
const { checkRendered } = require('../proof_publication');

const repo = path.resolve(__dirname, '../..');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'scene-guard-'));
const manifest = 'data/publication/canon.json';
const record = require('../../data/publication/canon.json').works.find(work => work.scenes?.length);
const work = path.join(root, 'stories', record.kind, record.work);
const manuscript = path.join(work, 'manuscript.md');
const [first, second] = record.scenes;
const file = path.join(work, first.file);

function author(intent, scene, ...args) {
  const result = spawnSync(process.execPath, [path.join(repo, 'scripts/prompt/authoring.js'),
    '--intent', intent, '--work', record.work, '--scene', scene, ...args],
  { cwd: root, input: 'Four words replace everything.\n', encoding: 'utf8', timeout: 15000 });
  if (result.error) throw result.error;
  return result;
}

function mutate(target, edit, pattern) {
  const original = fs.readFileSync(target, 'utf8');
  const changed = edit(original.replace(/\r\n/g, '\n'));
  assert(changed !== original.replace(/\r\n/g, '\n'), 'Fixture edit did not match');
  fs.writeFileSync(target, changed);
  try {
    assert.throws(() => buildCompilation(root), pattern);
    assert.throws(() => buildPublication(root, manifest), pattern);
  } finally {
    fs.writeFileSync(target, original);
  }
}

try {
  fs.cpSync(path.join(repo, 'stories', record.kind, record.work), work, { recursive: true });
  fs.mkdirSync(path.dirname(path.join(root, manifest)), { recursive: true });
  fs.writeFileSync(path.join(root, manifest), JSON.stringify({ title: 'Fixture', works: [record] }));
  const good = buildCompilation(root);
  assert.equal(buildPublication(root, manifest), good);
  assert.equal(good.split('\n* * *\n').length, record.scenes.length);
  mutate(manuscript, text => text.replace(/scenes:\n(?:  - id:.*\n    file:.*\n    order:.*\n)/, 'scenes:\n'), /position 1/);
  mutate(manuscript, text => text.replace(second.id, first.id), /position 2/);
  mutate(manuscript, text => text.replace('order: 1\n', 'order: 99\n'), /position 1/);
  mutate(manuscript, text => text.replace('  status: canonical', '  status: draft'), /status/);
  mutate(file, text => text.replace('status: final', 'status: draft'), /approval/);
  mutate(file, text => text.replace('canon_tier: primary_canon', 'canon_tier: draft'), /approval/);
  mutate(file, text => text.replace(/\n---\n[\s\S]+$/, '\n---\nFour words replace everything.'), /unapproved revision/);
  const extra = path.join(work, 'scenes', 'EXTRA.md');
  fs.copyFileSync(file, extra);
  assert.throws(() => buildCompilation(root), /unexpected/i);
  fs.unlinkSync(extra);
  console.log('PASS: both compilers reject incomplete, duplicate, reordered, draft or overwritten scenes');

  const before = fs.readFileSync(file, 'utf8');
  const inspect = author('inspect_scene', first.id);
  assert.equal(inspect.status, 0, inspect.stderr);
  assert.equal(JSON.parse(inspect.stdout).revision, first.revision);
  const unlock = ['--unlock-primary', '--expected-revision', first.revision];
  assert.match(author('replace_scene', first.id).stderr, /unlock-primary/);
  assert.match(author('replace_scene', first.id, '--unlock-primary', '--expected-revision', 'stale').stderr, /Stale/);
  const other = path.join(work, second.file);
  const otherSource = fs.readFileSync(other, 'utf8');
  const title = require('gray-matter')(before).data.title;
  fs.writeFileSync(other, otherSource.replace(/^title:.+$/m, 'title: ' + JSON.stringify(title)));
  assert.match(author('replace_scene', title, ...unlock).stderr, /Ambiguous/);
  fs.writeFileSync(other, otherSource);
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  const result = author('replace_scene', first.id, ...unlock);
  assert.equal(result.status, 0, result.stderr);
  const replacement = JSON.parse(result.stdout);
  assert.equal(fs.readFileSync(path.join(root, replacement.backup_file), 'utf8'), before);
  assert.equal(replacement.word_count, 4);
  assert.match(author('replace_scene', first.id, ...unlock).stderr, /Stale/);
  assert.throws(() => buildCompilation(root), /unapproved revision/);
  fs.copyFileSync(path.join(root, replacement.backup_file), file);
  assert.equal(buildCompilation(root), good);
  console.log('PASS: approved replacements require revision and unlock, reject ambiguous matches and recover exactly');

  const html = '<!-- Source: stories/novella/WORK/manuscript.md --><h1>Title</h1>' +
    '<!-- Source: stories/novella/WORK/scenes/1.md --><p>One.</p><hr />' +
    '<!-- Source: stories/novella/WORK/scenes/2.md --><p>Two.</p>';
  assert.throws(() => checkRendered(html.replace('<hr />', ''), new Map()), /visible break/);
  const approval = new Map([['novella/WORK', { proof: { sections: 1, paragraphs: 2 } }]]);
  assert.throws(() => checkRendered(html, approval), /paragraph breaks/);
  console.log('PASS: collapsed paragraphs and missing rendered scene breaks fail proof');
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
