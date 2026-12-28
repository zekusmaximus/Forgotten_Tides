const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');
const yaml = require('js-yaml');
const { resolveWithin } = require('./path_safety');

function revision(source) {
  return crypto.createHash('sha256').update(source.replace(/\r\n/g, '\n')).digest('hex');
}

function isApproved(data) {
  return data.canon_tier === 'primary_canon' || data.retrieval_role === 'authoritative' ||
    [data.status, data.metadata?.status].some(status => ['canonical', 'final', 'approved'].includes(status));
}

function readCanon(root) {
  const file = resolveWithin(root, 'data', 'publication', 'canon.json');
  const { works } = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(works) || !works.length) throw new Error('Empty approved canon list');
  const approved = new Map();
  for (const entry of works) {
    const key = `${entry.kind}/${entry.work}`;
    if (!entry.id || approved.has(key)) throw new Error(`Invalid or duplicate canon work: ${key}`);
    approved.set(key, entry);
  }
  return approved;
}

function checkSceneList(manuscript, data, approved, files) {
  const label = manuscript.work;
  if (data.id !== approved.id || data.canon_tier !== 'primary_canon' ||
      data.status !== 'canonical' || data.metadata?.status !== 'canonical' ||
      data.retrieval_role !== 'authoritative' ||
      data.events?.some(event => event.canon_tier !== 'primary_canon')) {
    throw new Error(`${label}: manuscript ID, status, role or canon tier disagrees with approved canon`);
  }
  const metaFile = resolveWithin(path.dirname(manuscript.path), 'meta.yaml');
  if (fs.existsSync(metaFile)) {
    const meta = yaml.load(fs.readFileSync(metaFile, 'utf8'));
    if (meta?.status !== 'canonical' || meta.canon_tier !== 'primary_canon' || meta.id !== label) {
      throw new Error(`${label}: meta.yaml disagrees with approved canon`);
    }
  }
  const expected = approved.scenes || [];
  const declared = data.scenes || [];
  if (!Array.isArray(declared) || !Array.isArray(expected) || data.include !== undefined) {
    throw new Error(`${label}: expected one ordered scenes array`);
  }
  const seen = new Set();
  for (const [index, scene] of expected.entries()) {
    const entry = declared[index];
    if (!scene.id || seen.has(scene.id) || entry?.id !== scene.id ||
        entry.file !== scene.file || entry.order !== index + 1) {
      throw new Error(`${label}: expected ${scene.id} (${scene.file}) at position ${index + 1}`);
    }
    seen.add(scene.id);
  }
  if (declared.length !== expected.length) throw new Error(`${label}: expected ${expected.length} scenes`);
  const ordered = expected.map(scene => scene.file);
  const unexpected = files.find(file => !ordered.includes(file));
  const missing = ordered.find(file => !files.includes(file));
  if (unexpected || missing) throw new Error(`${label}: ${missing ? 'missing ' + missing : 'unexpected ' + unexpected}`);
}

function checkScene(work, expected, index, scene, source) {
  const { data, content } = scene;
  if (data.id !== expected.id || data.work_id !== work || data.order !== index + 1 ||
      data.canon_tier !== 'primary_canon' || data.status !== 'final' ||
      (data.metadata?.status && data.metadata.status !== 'final') ||
      data.retrieval_role !== 'authoritative' || !content.trim() ||
      data.events?.some(event => event.canon_tier !== 'primary_canon')) {
    throw new Error(`${work}: check identity, order, approval and text for ${expected.file}`);
  }
  const actual = revision(source);
  if (actual !== expected.revision) {
    throw new Error(`${expected.file}: unapproved revision ${actual}. Review the diff before updating data/publication/canon.json.`);
  }
}

module.exports = { revision, isApproved, readCanon, checkSceneList, checkScene };
