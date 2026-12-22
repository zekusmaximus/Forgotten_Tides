# Quickstart: Contributing to The Forgotten Tides

> You are an AI agent (or human contributor) tasked with drafting a short story in this universe. This document tells you exactly what to read, in what order, and what to do. It holds the one authoritative reading order; the playbook and the drafting agent point here. Follow every step. Novel and screenplay workflows are intentionally out of scope for this quickstart.

---

## Your Reading Order (complete before writing anything)

| # | File | Why |
|---|------|-----|
| 1 | [`AGENT.md`](AGENT.md) | Non-negotiable canon rules, prohibited moves, Canon Compliance Tests |
| 2 | [`docs/STYLE.md`](docs/STYLE.md) | Prose voice, register, sentence-level guidance |
| 3 | [`mechanics/MEMORY_PHYSICS.md`](mechanics/MEMORY_PHYSICS.md) | The core physics engine — memory as gravity |
| 4 | [`mechanics/ANCHOR_THEORY.md`](mechanics/ANCHOR_THEORY.md) | Pilot mechanics, anchor burn, zero-anchoring |
| 5 | [`mechanics/CORRIDOR_MECHANICS.md`](mechanics/CORRIDOR_MECHANICS.md) | Corridor cost, thinning, raveling, collapse |
| 6 | [`lore/POLITIES_AND_FACTIONS.md`](lore/POLITIES_AND_FACTIONS.md) | The seven factions and their politics |
| 7 | [`bible/ARCHIVISTS_WAKE_STORY_BIBLE.md`](bible/ARCHIVISTS_WAKE_STORY_BIBLE.md) | Locked canon for core characters, Heliodrome, Lattice Gap, and corridor mechanics |
| 8 | [`stories/short_story/the_archivists_wake/manuscript.md`](stories/short_story/the_archivists_wake/manuscript.md) | The founding story. Read it for events, cast, and mechanics, not as a prose model |
| 9 | [`agents/short_story_drafting_agent.md`](agents/short_story_drafting_agent.md) | Drafting contract: exemplar guide, design gate, verification ledger, craft pass |
| 10 | Every other `primary_canon` story, starting with [`receipt_for_a_voice`](stories/short_story/receipt_for_a_voice/manuscript.md) and [`spend_what_you_can_afford`](stories/short_story/spend_what_you_can_afford/manuscript.md) | Locked facts, and the range of voices already used. The list is in the "Authoritative Canon" view of [`CANONICAL_INDEX.md`](CANONICAL_INDEX.md) |
| 11 | [`docs/SCHEMA_QUICK_REFERENCE.md`](docs/SCHEMA_QUICK_REFERENCE.md) | All allowed frontmatter enum values in one table |
| 12 | [`docs/PLAYBOOK_NEW_STORY.md`](docs/PLAYBOOK_NEW_STORY.md) | Step-by-step workflow, lore-update matrix, and PR checklist |

Optional deep-reads for richer context:
- [`lore/MEMORY_ECONOMY.md`](lore/MEMORY_ECONOMY.md) — how memory functions as currency
- [`lore/COSMIC_REGIONS.md`](lore/COSMIC_REGIONS.md) — geography of the known universe
- [`lore/SPECIES_OVERVIEW.md`](lore/SPECIES_OVERVIEW.md) — major species and their traits
- [`lore/theology/THEOLOGY_OF_MEMORY.md`](lore/theology/THEOLOGY_OF_MEMORY.md) — thematic depth and meaning

---

## Pre-Flight Checklist

Before writing your first sentence, confirm all boxes:

- [ ] I've read `AGENT.md` in full
- [ ] I know the next available IDs (`node scripts/ids_next.js --type story`)
- [ ] I've read every `primary_canon` story, and every draft whose characters, locations, or factions mine touches
- [ ] My premise passes the design gate in `agents/short_story_drafting_agent.md`, section 3
- [ ] I know the allowed `themes` enum values (see `docs/SCHEMA_QUICK_REFERENCE.md`)
- [ ] I know what supporting entities I'll need to create (characters, locations, factions)
- [ ] I know the CI-parity command: `npm run validate:ci`
- [ ] I have applied the Lore Update Matrix in `docs/PLAYBOOK_NEW_STORY.md`

---

## The Three Things That Cause Lint Failures

A green lint run means the metadata is valid. It says nothing about whether the story makes sense or is worth reading; the verification ledger and craft pass cover that.

1. **Wrong `themes` value** — only these are allowed: `memory-as-cost`, `identity-erosion`, `sacrifice`, `conceptual-fragility`, `quiet-heroism`, `memory-preservation`, `institutional-burden`, `ethical-forgetting`, `inheritance`, `duty-vs-faith`

2. **Wrong `metadata.status` in entity files** — character/location/faction files allow only `canonical`, `speculative`, or `deprecated` (not `draft`)

3. **Unresolved cross-reference** — referencing a `char-####` or `fact-####` that doesn't have a corresponding file

---

## Key Commands

```bash
# Before opening a PR — must pass with 0 errors
npm run validate:ci

# Regenerate generated canon artifacts while iterating
npm run linkmap:build

# Get the next available ID for a given type
node scripts/ids_next.js --type story
node scripts/ids_next.js --type char
node scripts/ids_next.js --type loc
node scripts/ids_next.js --type fact
```

---

## What Exists

Do not work from a hand-written list of stories; they go stale. The generated index is the source of truth:

- **Every story, with its path:** the "Story" section of [`CANONICAL_INDEX.md`](CANONICAL_INDEX.md).
- **Which stories are locked canon:** the "Authoritative Canon" view in the same file lists every `primary_canon` entry. Everything under "Active Drafts" is reference material and a promotion candidate, not locked canon.
- **Orientation table by tier:** [`stories/README.md`](stories/README.md).
- **Per-file tier report:** `npm run report:canon-tiers` writes `out/reports/canon_tier_report.md`.

Read any draft whose characters, locations, or factions your story touches, and treat its facts as prior claims to reconcile with, not canon to obey.

**Core Characters:** Rell (`char-0001`), Sutira (`char-0002`), Estavan (`char-0003`), Tari (`char-0004`). Every other character has a file under `characters/`; the index lists them all.

**Entity registry:** [`CANONICAL_INDEX.md`](CANONICAL_INDEX.md)

**Story opportunities:** [`docs/STORY_OPPORTUNITIES.md`](docs/STORY_OPPORTUNITIES.md)

**Short-story workflow:** [`docs/PLAYBOOK_NEW_STORY.md`](docs/PLAYBOOK_NEW_STORY.md)

---

## Commit Conventions

```
feat(story): add 'Title Here'
canon(story): add 'Title Here' — Canon Impact: <note>
docs: update contributing guidelines
fix(lint): resolve schema validation errors
```

Full conventions: [`docs/COMMIT_CONVENTIONS.md`](docs/COMMIT_CONVENTIONS.md)
