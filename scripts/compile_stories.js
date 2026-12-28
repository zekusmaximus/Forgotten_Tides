#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');
const { requiresResolvedEvents, missingEventList, EVENT_LIST_MESSAGE } = require('./lib/timeline_policy');
const { WORK_KINDS, resolveWithin } = require('./lib/path_safety');
const { INCLUDE_PATTERN, sceneReference, declaredScenes, allSceneReferences } = require('./lib/story_scenes');

const { readCanon, checkSceneList, checkScene } = require('./lib/scene_safety');

const NON_PUBLISHABLE_WORK = /(^|[_-])(test|sample|sandbox)([_-]|$)/i;

function readMarkdown(filePath, root) {
  const relative = path.relative(root, filePath).split(path.sep).join('/');
  try {
    return matter(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    throw new Error(`Cannot read ${relative}: ${error.message}`);
  }
}

function discoverManuscripts(root) {
  const storiesDir = resolveWithin(root, 'stories');
  if (!fs.existsSync(storiesDir) || !fs.statSync(storiesDir).isDirectory()) {
    throw new Error('Story directory does not exist: stories/');
  }

  const manuscripts = [];
  for (const kind of WORK_KINDS) {
    const kindDir = resolveWithin(root, 'stories', kind);
    if (!fs.existsSync(kindDir)) continue;
    if (!fs.statSync(kindDir).isDirectory()) throw new Error(`Not a story directory: stories/${kind}`);
    for (const entry of fs.readdirSync(kindDir, { withFileTypes: true })) {
      if (entry.isSymbolicLink()) throw new Error(`Unsafe story directory symlink: stories/${kind}/${entry.name}`);
      if (!entry.isDirectory()) continue;
      if (NON_PUBLISHABLE_WORK.test(entry.name)) continue;
      const manuscript = resolveWithin(root, 'stories', kind, entry.name, 'manuscript.md');
      if (!fs.existsSync(manuscript)) continue;
      if (!fs.lstatSync(manuscript).isFile()) throw new Error(`Not a manuscript file: ${manuscript}`);
      manuscripts.push({ kind, work: entry.name, path: manuscript });
    }
  }
  manuscripts.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  if (manuscripts.length === 0) throw new Error('No manuscripts found under stories/.');
  return manuscripts;
}

// Keep Wake's cited source lines stable while formatting its one-paragraph-per-line prose.
function formatWake(content) {
  return content.trim().split(/\r?\n/).filter(line => line.trim()).map((line, index) => {
    if (index === 0) return '# ' + line.replace(/^# +/, '');
    return /^[IVX]+\. /.test(line) ? '## ' + line : line;
  }).join('\n\n');
}

function renderManuscript(root, manuscript, approvals) {
  const relativeManuscript = path.relative(root, manuscript.path).split(path.sep).join('/');
  const parsed = readMarkdown(manuscript.path, root);
  if (requiresResolvedEvents(parsed.data) && missingEventList(parsed.data)) {
    throw new Error(relativeManuscript + ': ' + EVENT_LIST_MESSAGE);
  }
  const workDir = path.dirname(manuscript.path);
  const declared = declaredScenes(workDir, parsed.data || {}, relativeManuscript);
  const approval = approvals.get(`${manuscript.kind}/${manuscript.work}`);
  if (approval) {
    checkSceneList(manuscript, parsed.data, approval, allSceneReferences(workDir));
  } else if (parsed.data.canon_tier === 'primary_canon') {
    throw new Error(`Missing approved contents for ${relativeManuscript}`);
  }
  const included = new Set();

  function renderScene(reference) {
    const key = reference.toLowerCase();
    if (included.has(key)) throw new Error(`Duplicate scene in ${relativeManuscript}: ${reference}`);
    const scenePath = resolveWithin(root, 'stories', manuscript.kind, manuscript.work, ...reference.split('/'));
    if (!fs.existsSync(scenePath) || !fs.lstatSync(scenePath).isFile()) {
      throw new Error(`Scene referenced by ${relativeManuscript} does not exist: ${reference}`);
    }
    const position = included.size;
    if (approval && approval.scenes?.[position]?.file !== reference) {
      throw new Error(`Unexpected scene at position ${position + 1} in ${relativeManuscript}: ${reference}`);
    }
    included.add(key);
    const relativeScene = path.relative(root, scenePath).split(path.sep).join('/');
    const source = fs.readFileSync(scenePath, 'utf8');
    const scene = matter(source);
    if (approval) checkScene(manuscript.work, approval.scenes[position], position, scene, source);
    const separator = position ? '* * *\n\n' : '';
    return `${separator}<!-- Source: ${relativeScene} -->\n\n${scene.content.trim()}`;
  }

  const content = parsed.data.id === 'story-0001' ? formatWake(parsed.content) : parsed.content;
  let body = content.replace(INCLUDE_PATTERN, (_match, value) => {
    const references = value.trim().toLowerCase() === 'scenes'
      ? (declared.length ? declared : allSceneReferences(workDir))
      : [sceneReference(value.trim(), relativeManuscript)];
    return references.map(renderScene).filter(Boolean).join('\n\n');
  }).trim();

  if (new Set(declared.map(file => file.toLowerCase())).size !== declared.length) {
    throw new Error(`Duplicate scene declaration in ${relativeManuscript}`);
  }
  const remaining = declared.filter(file => !included.has(file.toLowerCase())).map(renderScene);
  if (remaining.length) body = [body, ...remaining].filter(Boolean).join('\n\n');
  if (!body) body = `# ${parsed.data.title || manuscript.work}`;
  return `<!-- Source: ${relativeManuscript} -->\n\n${body}`;
}

function renderCompilation(root, manuscripts, approvals) {
  if (!approvals) {
    const file = resolveWithin(root, 'data', 'publication', 'canon.json');
    // A standalone draft project can have an issue plan before its first canon approval.
    approvals = fs.existsSync(file) ? readCanon(root) : new Map();
  }
  return `${manuscripts.map(manuscript => renderManuscript(root, manuscript, approvals)).join('\n\n---\n\n')}\n`;
}

function buildCompilation(repoRoot) {
  const root = fs.realpathSync(repoRoot);
  const canonical = discoverManuscripts(root).filter(manuscript =>
    readMarkdown(manuscript.path, root).data.canon_tier === 'primary_canon');
  if (canonical.length === 0) throw new Error('No primary-canon manuscripts found under stories/.');
  const approvals = readCanon(root);
  const byKey = new Map(canonical.map(m => [`${m.kind}/${m.work}`, m]));
  for (const key of approvals.keys()) {
    if (!byKey.has(key)) throw new Error(`Missing approved manuscript or wrong tier: ${key}`);
  }
  for (const key of byKey.keys()) {
    if (!approvals.has(key)) throw new Error(`Missing approved contents for ${key}`);
  }
  return renderCompilation(root, Array.from(approvals.keys(), key => byKey.get(key)), approvals);
}

if (require.main === module) {
  try {
    const args = process.argv.slice(2);
    if (args.length && (args.length !== 2 || args[0] !== '--root' || !args[1])) {
      throw new Error('Usage: node scripts/compile_stories.js [--root REPOSITORY]');
    }
    process.stdout.write(buildCompilation(args.length ? args[1] : path.resolve(__dirname, '..')));
  } catch (error) {
    console.error(`Story compilation failed: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { buildCompilation, discoverManuscripts, renderCompilation };
