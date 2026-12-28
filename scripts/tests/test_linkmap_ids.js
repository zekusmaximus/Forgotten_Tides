#!/usr/bin/env node
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { buildLinkMap } = require('../prompt/build_linkmap');

function write(root, relativePath, content) {
  const target = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, 'utf8');
}

function entity(id) {
  return `---\nid: ${id}\ntype: character\nmetadata: {status: speculative}\nname: Fixture\n---\n\n# Fixture\n`;
}

async function withFixture(test) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'linkmap-ids-test-'));
  try {
    await test(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function assertNoArtifacts(root) {
  for (const relativePath of [
    'out/graphs',
    'docs/link_map',
    'REFERENCE_MAP.json',
    'CANONICAL_INDEX.md'
  ]) {
    assert(!fs.existsSync(path.join(root, relativePath)), `${relativePath} was written before ID validation`);
  }
}

async function main() {
  await withFixture(async root => {
    write(root, 'factions/Uncited.md',
      '---\nid: fact-9921\ntype: faction\nmetadata: {status: canonical}\n---\n');
    for (const dryRun of [true, false]) {
      await assert.rejects(buildLinkMap({ repoRoot: root, dryRun }), /primary profile fact-9921/);
      assertNoArtifacts(root);
    }
    write(root, 'stories/short_story/Source/manuscript.md',
      '---\nid: story-9921\ntype: story\ncanon_tier: primary_canon\nreferences:\n  factions: [fact-9921]\n---\n');
    const result = await buildLinkMap({ repoRoot: root, dryRun: true });
    assert.strictEqual(result.entityCount, 2);
    assertNoArtifacts(root);
  });
  await withFixture(async root => {
    write(root, 'characters/One.md', entity('char-0001'));
    write(root, 'characters/Two.md', entity('char-0001'));
    await assert.rejects(buildLinkMap({ repoRoot: root }), /Duplicate canonical_id char-0001/);
    assertNoArtifacts(root);
  });

  await withFixture(async root => {
    write(root, 'characters/One.md', entity('CHAR-0001'));
    write(root, 'characters/Two.md', entity('char-0001'));
    await assert.rejects(buildLinkMap({ repoRoot: root }), /Duplicate canonical_id char-0001/);
    assertNoArtifacts(root);
  });

  await withFixture(async root => {
    write(root, 'stories/novella/WORK/scenes/SCENE_001.md', entity('SCENE_001'));
    const result = await buildLinkMap({ repoRoot: root });
    assert.strictEqual(result.entityCount, 1);
    const map = JSON.parse(fs.readFileSync(path.join(root, 'REFERENCE_MAP.json'), 'utf8'));
    assert.deepStrictEqual(map.nodes.map(node => node.canonical_id), ['scene_001']);
  });

  await withFixture(async root => {
    write(root, 'characters/Unsafe.md', entity('__proto__'));
    await assert.rejects(buildLinkMap({ repoRoot: root }), /Invalid canonical_id "__proto__"/);
    assertNoArtifacts(root);
  });

  await withFixture(async root => {
    write(root, 'characters/One.md', entity('char-0001'));
    write(root, 'Duplicate.md', entity('char-0001'));
    await assert.rejects(buildLinkMap({ repoRoot: root }), /Duplicate canonical_id char-0001/);
    assertNoArtifacts(root);
  });

  await withFixture(async root => {
    write(root, 'data/lexicon/terms.yaml', `terms:\n  - id: term-0001\n    term: First\n  - id: term-0001\n    term: Second\n`);
    await assert.rejects(buildLinkMap({ repoRoot: root }), /Duplicate canonical_id term-0001/);
    assertNoArtifacts(root);
  });

  await withFixture(async root => {
    write(root, 'characters/One.md', entity('char-0001'));
    write(root, 'data/lexicon/terms.yaml', `terms:\n  - id: term-0001\n    term: First\n`);
    const preflight = await buildLinkMap({ repoRoot: root, dryRun: true });
    assert.strictEqual(preflight.entityCount, 2);
    assertNoArtifacts(root);
    const result = await buildLinkMap({ repoRoot: root });
    assert.strictEqual(result.entityCount, 2);
    const map = JSON.parse(fs.readFileSync(path.join(root, 'REFERENCE_MAP.json'), 'utf8'));
    assert.deepStrictEqual(map.nodes.map(node => node.canonical_id), ['char-0001', 'term-0001']);
  });

  await withFixture(async root => {
    write(root, 'data/timeline/events.yaml',
      'events:\n  - id: event-story-0001-001\n    timestamp: T0\n    summary: First beat.\n    canon_tier: primary_canon\n');
    write(root, 'stories/short_story/WORK/manuscript.md',
      '---\nid: story-0002\ntype: story\nreferences:\n  events: [event-story-0001-001]\n---\n');
    const result = await buildLinkMap({ repoRoot: root });
    assert.strictEqual(result.entityCount, 2);
    const map = JSON.parse(fs.readFileSync(path.join(root, 'REFERENCE_MAP.json'), 'utf8'));
    assert.deepStrictEqual(map.nodes.map(node => node.canonical_id), ['event-story-0001-001', 'story-0002']);
    assert(map.edges.some(edge => edge.from === 'story-0002' && edge.to === 'event-story-0001-001'));
  });

  await withFixture(async root => {
    write(root, 'characters/One.md', entity('char-0001'));
    write(root, 'stories/short_story/ORIGIN/manuscript.md',
      '---\nid: story-0001\ntype: story\ntitle: Origin\n---\n');
    write(root, 'stories/short_story/LATER/manuscript.md',
      '---\nid: story-0002\ntype: story\ncross_refs:\n  characters: [char-0001]\n  stories: [story-0001]\nreferences:\n  characters: [char-0001]\n  stories: [story-0001]\n  events: [event-story-0001-001]\n---\n');
    write(root, 'data/timeline/events.yaml',
      'events:\n  - id: event-story-0001-001\n    timestamp: T0\n    summary: First beat.\n    canon_tier: draft\n    source: stories/short_story/ORIGIN/manuscript.md\n');
    await buildLinkMap({ repoRoot: root });
    const map = JSON.parse(fs.readFileSync(path.join(root, 'REFERENCE_MAP.json'), 'utf8'));
    const findEdge = (from, to, type) => map.edges.find(edge =>
      edge.from === from && edge.to === to && edge.type === type);
    assert.deepStrictEqual(findEdge('story-0002', 'char-0001', 'characters').fields,
      ['cross_refs', 'references']);
    assert.deepStrictEqual(findEdge('story-0002', 'story-0001', 'stories').fields,
      ['cross_refs', 'references']);
    assert.deepStrictEqual(findEdge('story-0002', 'event-story-0001-001', 'events').fields,
      ['references']);
    assert.deepStrictEqual(findEdge('event-story-0001-001', 'story-0001', 'source_story').fields,
      ['source']);
    assert.strictEqual(map.edges.filter(edge =>
      edge.from === 'story-0002' && edge.to === 'char-0001' && edge.type === 'characters').length, 1);
  });

  await withFixture(async root => {
    write(root, 'data/timeline/events.yaml',
      'events:\n  - id: event-story-0001-001\n    summary: Missing origin.\n    source: stories/short_story/MISSING/manuscript.md\n');
    await assert.rejects(buildLinkMap({ repoRoot: root }),
      /event-story-0001-001 has unindexed story source stories\/short_story\/MISSING\/manuscript.md/);
    assertNoArtifacts(root);
  });

  for (const [relativePath, content] of [
    ['characters/Broken.md', '---\nid: [unterminated\n---\n'],
    ['characters/Broken.md', '---\nid: char-0002\n'],
    ['characters/Broken.yaml', 'id: [unterminated\n'],
    ['characters/Broken.json', '{"id":']
  ]) {
    await withFixture(async root => {
      write(root, 'characters/One.md', entity('char-0001'));
      write(root, relativePath, content);
      await assert.rejects(buildLinkMap({ repoRoot: root }), /Could not parse .*Broken\./);
      assertNoArtifacts(root);
    });
  }

  console.log('Link-map ID tests passed.');
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
