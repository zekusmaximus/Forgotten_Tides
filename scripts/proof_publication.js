#!/usr/bin/env node

const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { buildCompilation } = require('./compile_stories');
const { buildPublication } = require('./compile_publication');
const { readCanon } = require('./lib/scene_safety');

function checkRendered(html, approvals) {
  const sources = [...html.matchAll(/<!-- Source: stories\/([^/]+\/[^/]+)\/(.+?) -->/g)];
  if (!sources.length) throw new Error('No rendered manuscript sources');
  let works = 0;
  let scenes = 0;
  for (const [index, match] of sources.entries()) {
    const [, key, file] = match;
    const part = html.slice(match.index + match[0].length, sources[index + 1]?.index);
    const work = approvals.get(key);
    if (file === 'manuscript.md') {
      works++;
      if (!work) continue;
      if (!/<h1\b/.test(part)) throw new Error(`Missing rendered title for ${key}`);
      if (work.proof) {
        const sections = (part.match(/<h2\b/g) || []).length;
        const paragraphs = (part.match(/<p>/g) || []).length;
        if (sections !== work.proof.sections || paragraphs !== work.proof.paragraphs) {
          throw new Error(`${key} rendered ${sections} sections and ${paragraphs} paragraphs. Check paragraph breaks.`);
        }
      }
    } else {
      scenes++;
      if (!/<p>/.test(part)) throw new Error(`No rendered paragraphs in ${file}`);
      if (sources[index - 1]?.[1] === key && sources[index - 1][2] !== 'manuscript.md') {
        const before = html.slice(sources[index - 1].index, match.index);
        if (!/<hr\s*\/?>(?:\s*)$/.test(before)) throw new Error(`Missing visible break before ${file}`);
      }
    }
  }
  return { works, scenes };
}

function proof(root, manifest) {
  const input = manifest ? buildPublication(root, manifest) : buildCompilation(root);
  const html = execFileSync('pandoc', ['--from=markdown', '--to=html5', '--wrap=none'], {
    input, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024
  });
  const expected = input.match(/<!-- Source: stories\/[^\n]+? -->/g) || [];
  const actual = html.match(/<!-- Source: stories\/[^\n]+? -->/g) || [];
  if (actual.length !== expected.length || expected.some((source, index) => actual[index] !== source)) {
    throw new Error('Pandoc lost or reordered a source. Check the rendered boundaries.');
  }
  return checkRendered(html, readCanon(root));
}

if (require.main === module) {
  try {
    const args = process.argv.slice(2);
    if (args.length && (args.length !== 2 || args[0] !== '--manifest' || !args[1])) {
      throw new Error('Usage: node scripts/proof_publication.js [--manifest PATH]');
    }
    const { works, scenes } = proof(path.resolve(__dirname, '..'), args[1]);
    console.log(`Pandoc proof passed for ${works} works and ${scenes} scene files.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { checkRendered };
