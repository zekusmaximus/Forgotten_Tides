const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');
const matter = require('gray-matter');
const { resolveWithin } = require('./path_safety');
const { revision } = require('./scene_safety');

const REGISTER = 'data/governance/profile_sources.yaml';
const PROFILE_ROOTS = new Set(['characters', 'atlas', 'factions']);

function loadExceptions(root) {
  const file = resolveWithin(root, ...REGISTER.split('/'));
  const exceptions = new Map();
  if (!fs.existsSync(file)) return exceptions;
  const entries = yaml.load(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(entries)) throw new Error(`${REGISTER}: expected a list of source exceptions`);
  for (const entry of entries) {
    if (!entry?.id || !entry.profile || !entry.source || !entry.scope?.trim() ||
        !/^[a-f0-9]{64}$/.test(entry.revision) || exceptions.has(entry.id)) {
      throw new Error(`${REGISTER}: invalid or duplicate source exception for ${entry?.id}`);
    }
    const { source, heading } = entry;
    const evidence = resolveWithin(root, ...source.split('/'));
    if (!heading || source === entry.profile || !fs.existsSync(evidence) ||
        !fs.readFileSync(evidence, 'utf8').split(/\r?\n/).includes(heading)) {
      throw new Error(`${REGISTER}: missing source or heading for ${entry.id}: ${source} ${heading}`);
    }
    exceptions.set(entry.id, entry);
  }
  return exceptions;
}

// Only outgoing story references count. A profile cannot vouch for itself.
function profileSourceFailures(root, profiles, primaryFiles) {
  const cited = new Set();
  for (const source of primaryFiles) {
    const data = matter.read(resolveWithin(root, ...source.split('/'))).data;
    for (const refs of [data.cross_refs, data.references]) {
      for (const field of ['characters', 'locations', 'factions']) {
        if (!Array.isArray(refs?.[field])) continue;
        for (const id of refs[field]) cited.add(String(id).trim().toLowerCase());
      }
    }
  }

  const exceptions = loadExceptions(root);
  const failures = [];
  for (const [file, id] of profiles) {
    if (cited.has(id)) continue;
    const approval = exceptions.get(id);
    if (approval?.profile === file) {
      const raw = fs.readFileSync(resolveWithin(root, ...file.split('/')), 'utf8');
      if (approval.revision === revision(raw)) continue;
      failures.push(`${file}: ${id} changed since its recorded source exception. Review the changed claims before renewing ${REGISTER}.`);
    } else {
      failures.push(`${file}: primary profile ${id} has no reference from a primary story or declared scene and no scoped exception in ${REGISTER}.`);
    }
  }
  return failures;
}

module.exports = { PROFILE_ROOTS, profileSourceFailures };
