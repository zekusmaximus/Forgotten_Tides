const fs = require('node:fs');
const path = require('node:path');
const { resolveWithin } = require('./path_safety');
const { normalizeSceneReference } = require('./scene_indexer');

const INCLUDE_PATTERN = /<!--\s*(?:include|scene):\s*([^>]+?)\s*-->/gi;
const BACKUP_SCENE = /(^|[._-])(backup|bak)([._-]|$)/i;

function sceneReference(entry, manuscriptPath) {
  const reference = normalizeSceneReference(entry);
  const fileName = reference && path.posix.basename(reference);
  if (!reference || fileName.toLowerCase() === 'readme.md' || BACKUP_SCENE.test(fileName)) {
    throw new Error(`Invalid scene reference in ${manuscriptPath}: ${JSON.stringify(entry)}`);
  }
  return reference;
}

function declaredScenes(workDir, data, manuscriptPath) {
  const declaration = data.scenes === undefined ? data.include : data.scenes;
  if (declaration === undefined) return [];
  const entries = Array.isArray(declaration) ? declaration : [declaration];
  return entries.flatMap(entry => typeof entry === 'string' && entry.trim().toLowerCase() === 'scenes'
    ? allSceneReferences(workDir)
    : [sceneReference(entry, manuscriptPath)]);
}

function allSceneReferences(workDir) {
  const sceneDir = resolveWithin(workDir, 'scenes');
  if (!fs.existsSync(sceneDir)) return [];
  if (!fs.statSync(sceneDir).isDirectory()) throw new Error(`Not a scene directory: ${sceneDir}`);
  return fs.readdirSync(sceneDir, { withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.toLowerCase().endsWith('.md') &&
      entry.name.toLowerCase() !== 'readme.md' && !BACKUP_SCENE.test(entry.name))
    .map(entry => `scenes/${entry.name}`)
    .sort();
}

function isStoryManuscript(file, data) {
  return data?.type === 'story' && path.basename(file).toLowerCase() === 'manuscript.md';
}

// A work includes the frontmatter list and any additional inline scene directives.
function storySceneFiles(root, manuscriptPath, data, content) {
  const relative = path.relative(root, manuscriptPath);
  const parts = relative.split(path.sep).slice(0, -1);
  const workDir = resolveWithin(root, ...parts);
  const declared = declaredScenes(workDir, data, relative);
  const references = new Set(declared);
  for (const [, value] of content.matchAll(INCLUDE_PATTERN)) {
    if (value.trim().toLowerCase() === 'scenes') {
      if (!declared.length) {
        for (const file of allSceneReferences(workDir)) references.add(file);
      }
    } else {
      references.add(sceneReference(value.trim(), relative));
    }
  }
  return [...references].map(reference => {
    const file = resolveWithin(workDir, ...reference.split('/'));
    if (!fs.existsSync(file) || !fs.lstatSync(file).isFile()) {
      throw new Error(`Missing scene in ${relative}: ${reference}`);
    }
    return file;
  });
}

module.exports = { isStoryManuscript, INCLUDE_PATTERN, sceneReference, declaredScenes, allSceneReferences, storySceneFiles };
