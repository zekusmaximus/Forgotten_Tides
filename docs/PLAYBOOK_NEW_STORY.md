# Playbook: Adding a New Short Story (v1.0.0)

This is the authoritative step-by-step recipe for contributing a new short story to *The Forgotten Tides*. Follow every step in order. Do not skip steps. Novel and screenplay work are outside this playbook.

## Prerequisites

Before writing a single word, complete the reading order in [`QUICKSTART_AGENT.md`](../QUICKSTART_AGENT.md). That is the only copy of the list.

Then pass the design gate in [`agents/short_story_drafting_agent.md`](../agents/short_story_drafting_agent.md), section 3. It costs six lines and catches the most common failure in the current drafts: a sound premise the anthology has already used.

---

## Step 1: Determine Next Available IDs

Run the helper script to get the next available ID for each entity type you need:

```bash
node scripts/ids_next.js --type story    # e.g., story-0005
node scripts/ids_next.js --type char     # e.g., char-0005
node scripts/ids_next.js --type loc      # e.g., loc-0008
node scripts/ids_next.js --type fact     # e.g., fact-0008
```

Alternatively, scan `CANONICAL_INDEX.md` and find the highest existing number for each prefix, then increment by 1.

---

## Step 2: Write the Manuscript

**Location:** `stories/short_story/<snake_case_title>/manuscript.md`

The manuscript file **must** have YAML frontmatter that validates against `docs/schemas/story.schema.json`. Required fields:

```yaml
---
id: story-####            # from Step 1
schema_version: v1.0.0
contract_version: v1.0.0  # Version of AGENT.md / PLAYBOOK / drafting agent contract this story was authored against (required for short stories; distinct from schema_version)
type: story
title: "Your Story Title"
story_type: short-story   # see allowed values below
status: draft             # see allowed values below
canon_tier: draft         # choose the tier first
retrieval_role: active_draft
summary_50: "≤220 char summary"
summary_200: "≤1200 char summary"
cross_refs:
  characters: []          # char-#### IDs
  locations: []           # loc-#### IDs
  factions: []            # fact-#### IDs
  mechanics: []           # mech-#### IDs
  stories: []             # story-#### IDs
references:
  characters: []
  locations: []
  factions: []
  mechanics: []
  stories: []
themes: []                # see allowed values below
metadata:
  status: draft
  created: "2026-05-23T00:00:00.000Z"
  modified: "2026-05-23T00:00:00.000Z"
---
```

Every `manuscript.md` needs an explicit top-level `canon_tier` from the first draft. Set `status`, `metadata.status` and `retrieval_role` from the [tier table](SCHEMA_QUICK_REFERENCE.md#manuscript-canon-fields). Run `npm run lint:schema` to check them. The promotion command derives all three fields when the tier changes.

### Allowed Enum Values

See [`docs/SCHEMA_QUICK_REFERENCE.md`](SCHEMA_QUICK_REFERENCE.md) for the complete table. Key values:

| Field | Allowed Values |
|-------|---------------|
| `story_type` | `short-story`, `novel`, `novella`, `scene`, `fragment` |
| `status` | `canonical`, `speculative`, `deprecated`, `draft` |
| `canon_tier` | `primary_canon`, `working_canon`, `draft`, `speculative`, `sandbox`, `test`, `deprecated` |
| `contract_version` | Version string e.g. `v1.0.0` (required for short-story manuscripts; records the behavioral contract version) |
| `themes` | `memory-as-cost`, `identity-erosion`, `sacrifice`, `conceptual-fragility`, `quiet-heroism`, `memory-preservation`, `institutional-burden`, `ethical-forgetting`, `inheritance`, `duty-vs-faith` |

### About `cross_refs` vs `references`

- `cross_refs`: entities that **appear in or are mentioned by** this story (narrative presence)
- `references`: entities that this story **depends on for continuity** (causal dependency)

Record each list independently. A mention or shared character belongs in
`cross_refs`; put a story in `references.stories` only when this manuscript
needs the source work's wider outcomes to be true. For one established beat,
use its shared timeline ID in `references.events` instead. Draft short stories
may depend on draft stories and events. Primary-canon short stories may depend
only on primary-canon stories and shared events sourced from primary-canon
stories or the story bible. Do not turn a related draft into a causal
prerequisite by copying the `cross_refs` list.
See `CONTRIBUTING.md` for the full explanation.

---

### After the draft: verify, then revise

No script reads the story for sense. Before creating entity files, run the verification ledger and then the craft pass ([`agents/short_story_drafting_agent.md`](../agents/short_story_drafting_agent.md), sections 5 and 6). Fix the prose first, because entity summaries, `events`, and timeline entries copy facts from it.

---

## Step 3: Create Supporting Entity Files

For every **new** character, location, or faction that appears in your story, create an entity file. The lint suite will reject story references to IDs that don't exist.

### New Characters → `characters/<Name>.md`

Must validate against `docs/schemas/character.schema.json`.

```yaml
---
id: char-####
schema_version: v1.0.0
type: character
name: "Character Name"
tags: []
summary_50: "≤220 char summary"
summary_200: "≤1200 char summary"
cross_refs:
  characters: []
  locations: []
  factions: []
  mechanics: []
  stories: []
references:
  characters: []
  locations: []
  factions: []
  mechanics: []
  stories: []
continuity:
  invariants: []
  watchlist: []
metadata:
  status: speculative       # ONLY: canonical, speculative, deprecated
  created: "2026-05-23T00:00:00.000Z"
  modified: "2026-05-23T00:00:00.000Z"
---
```

> ⚠️ **Critical:** `metadata.status` for characters, locations, and factions allows only `canonical`, `speculative`, or `deprecated` — **not** `draft`.

An entity introduced only by a draft story starts `speculative`. Promotion of
the source story triggers a review of each profile claim; change the entity to
`canonical` only when the approved story or another authoritative source
supports the full profile.
See [provisional profile decisions](governance/provisional_profiles.md) for
current story-linked examples, and [source-first approvals](governance/source_first_approvals.md)
for the independent-approval exception.

### New Locations → `atlas/<Name>.md`

Must validate against `docs/schemas/location.schema.json`.

```yaml
---
id: loc-####
schema_version: v1.0.0
type: location
name: "Location Name"
location_type: region       # station, planet, ship, region, artifact, structure
tags: []
summary_50: "≤220 char summary"
summary_200: "≤1200 char summary"
cross_refs:
  characters: []
  locations: []
  factions: []
  mechanics: []
  stories: []
references:
  characters: []
  locations: []
  factions: []
  mechanics: []
  stories: []
metadata:
  status: speculative
  created: "2026-05-23T00:00:00.000Z"
  modified: "2026-05-23T00:00:00.000Z"
---
```

### New Factions → `factions/<Name>.md`

Must validate against `docs/schemas/faction.schema.json`.

```yaml
---
id: fact-####
schema_version: v1.0.0
type: faction
name: "Faction Name"
faction_type: political     # political, military, religious, corporate, scientific, criminal
tags: []
summary_50: "≤220 char summary"
summary_200: "≤1200 char summary"
cross_refs:
  characters: []
  locations: []
  factions: []
  mechanics: []
  stories: []
references:
  characters: []
  locations: []
  factions: []
  mechanics: []
  stories: []
metadata:
  status: speculative
  created: "2026-05-23T00:00:00.000Z"
  modified: "2026-05-23T00:00:00.000Z"
---
```

---

## Step 4: Apply the Lore Update Matrix

Use this matrix before validation. The goal is that the next agent or human can find every new lore contribution without rereading the story from scratch.

| Change in the story | Required repository updates |
|---------------------|-----------------------------|
| New named character | Add `characters/<Name>.md`; add the `char-####` ID to story `cross_refs.characters`. Add it to `references.characters` only if continuity depends on that character; run `npm run linkmap:build`. |
| New named location, ship, station, artifact, or region | Add `atlas/<Name>.md`; add the `loc-####` ID to story `cross_refs.locations`. Add it to `references.locations` only if the setting is a causal prerequisite; run `npm run linkmap:build`. Do not edit `design/map/cartography.yaml` while drafting; if the story implies where the place sits, propose a placement in the PR body. A new speculative location raises a `lint:map` warning, not an error. |
| New faction, order, institution, company, cult, or political body | Add `factions/<Name>.md`; add the `fact-####` ID to story `cross_refs.factions`. Add it to `references.factions` only for causal reliance; update `lore/POLITIES_AND_FACTIONS.md` if the faction changes the political landscape; run `npm run linkmap:build`. |
| New reusable concept or technical term | Check the curated lexicon first. Add an entry under `terms:` in `data/lexicon/terms.yaml` only with a source and definition; use `status: draft` until reviewed. A capitalized phrase alone is not grounds for an entry. Run `npm run linkmap:build`. |
| Timeline-significant event | Add a story-frontmatter `events` entry (structured: id/timestamp/summary + optional canon_tier/causal_note/involved_entities). If the event becomes shared canon beyond this story, also add it to `data/timeline/events.yaml`. One event ID identifies one beat: its timestamp and summary must match in both places. Give an arc summary a separate ID rather than reusing a beat's ID. Stories with non-trivial internal chronology (timeline.chronology.length >= 3 or explicit timeline-significant events) must include `events` frontmatter. |
| Uses Rell, Sutira, Estavan, Tari, Heliodrome, Lattice Gap, eddies, zero-anchoring, or anchor burn | Re-read `bible/ARCHIVISTS_WAKE_STORY_BIBLE.md`; preserve all red lines; cite the relevant IDs in refs. |
| Introduces or changes metaphysical mechanics | Do not leave the change only in fiction. Add an explicit Canon Note in the PR and update the relevant mechanics or lore file. |
| Uses only existing canon and introduces no new named entities or terms | Manuscript plus accurate `cross_refs` and `references` may be sufficient. Still run full validation. |

When in doubt, create a draft entity or lexicon entry rather than burying a reusable concept only inside prose.

---

## Step 5: Add Lexicon Terms (if new terminology introduced)

If your story introduces new terminology, add it to `data/lexicon/terms.yaml`:

```yaml
terms:
  - id: term-####
    term: "New Term"
    definition: "Definition of the term."
    status: draft
    tags: []
```

The file already has a top-level `terms:` list; add only the new list item under that existing key. Use `status: draft` for new terms until they are reviewed.

---

## Step 6: Validate

Run the CI-parity command before opening a PR:

```bash
npm run validate:ci
```

`npm run validate:ci` rebuilds the link map, verifies generated artifacts are committed, runs lint and continuity checks, then runs the same smoke and policy tests used by CI.

For faster iteration while drafting:

```bash
npm run lint:schema
npm run lint:refs
npm run lint
npm run check
npm run linkmap:build
```

Common lint failures for new contributors:
- **Schema error on `themes`** — check the allowed enum values in the table above
- **Schema error on `metadata.status`** — entity files only allow `canonical`, `speculative`, or `deprecated`
- **Unresolved ref** — you referenced a `char-####` or `fact-####` that doesn't have an entity file yet
- **Generated artifact diff** — run `npm run linkmap:build` and commit `CANONICAL_INDEX.md`, `REFERENCE_MAP.json`, and `docs/link_map/LINK_MAP.md`
- **Red-line citation error** — story touches locked bible elements (Rell/Sutira/Estavan/Tari/Heliodrome/Lattice Gap/zero-anchoring), in frontmatter ids or in the prose itself, but lacks explicit citation in `continuity_notes` or `bible_refs`. A prose-only hit is an error on `primary_canon` and `working_canon` manuscripts and a warning on drafts. See `npm run lint:redline` and `bible/ARCHIVISTS_WAKE_STORY_BIBLE.md`. The originating story (`story-0001`) is exempt.
- **Continuity hard failure** — a paragraph that names a character (or an alias) also declares a property that contradicts that character's `continuity.invariants`, e.g. `species is Vossari` against `Species: Human (Mid-Gravity)`. Names match on whole words only, and only explicit declarations (`species: X`, `species = X`, `species is X`) count; ordinary use of the word is ignored. Run `npm run check:continuity`; the report in `out/reports/continuity.json` lists which stories mention each character.

---

## Step 6b: Promote a Story to Primary Canon (Optional but Recommended)

Use the [promotion guide](../agents/canon_promotion_review_agent.md) for compliance checks and two
independent reader verdicts. Send split verdicts straight to the author with the disputed passage and
both readings. The author must resolve a split and explicitly authorize that story before promotion.
Keep collection cuts separate. Once `npm run validate:ci` passes, the author has approved the story and
the prerequisites are clear, preview the change to `primary_canon` before applying it:

```bash
node scripts/promote_story.js --id story-#### --dry-run   # e.g. story-0007; prints the plan, writes nothing
node scripts/promote_story.js --id story-####             # applies it and rebuilds the link map
# or via npm:
npm run promote:story -- --id story-0007 --dry-run
```

Both commands check the proposed timeline before writing. Run `npm run check:timeline` while drafting. Resolve every missing `before` or `after` target before promotion. A manuscript with three or more chronology entries also needs its own `events` list. A cycle fails even in a draft. Follow the event IDs in the error to find the link that reverses the intended order.

The tool changes, in one pass:
- Manuscript frontmatter: `canon_tier` → `primary_canon`, `status` → `canonical`, `metadata.status` → `canonical`, `retrieval_role` → `authoritative`, every `events[].canon_tier` → `primary_canon`, and `metadata.modified` (only if that field already exists)
- `data/timeline/events.yaml`: `canon_tier` on every event whose id starts with `event-<story-id>-` or whose `source` is the manuscript path (a line-level edit; formatting and ordering are preserved)
- Generated artifacts, via `npm run linkmap:build` (skip with `--skip-build`)

It then prints a **manual checklist** of what it will not decide for you:
- Referenced entity files (`characters/`, `atlas/`, `factions/`) whose `metadata.status` is not `canonical`. Review each profile claim against the approved manuscript before changing its status. Leave unsupported claims provisional or separate them from the approved profile.
- When a location becomes canonical, it needs a placement in `design/map/cartography.yaml`, or `npm run lint:map` (part of `validate:ci`) fails. Artifacts are exempt. For a station with no known position or a ship known only through a sighting or journey, use the D10 amendment. An `unplotted` record requires a claim marked `Canon (unplotted loc-####)` for that ID, a description of the encounter or gap, and a canon citation with lines or an event ID. It creates no map pin. Cite the claims in `design/map/CARTOGRAPHIC_BRIEF.md` §4 that place it. If the placement asserts new topology, add a claim row with the author's approval first. Name every placement change on the PR's Canon Impact line.
- Lexicon terms the story introduced (`first_appearance` matches the title) whose `status` is not `canonical`. Review each definition separately before changing its status; story approval alone does not approve the term.
- Lines in entity, lore, and docs files that name the story next to the word "draft". Read each and reword the ones that describe the story's tier.
- Manuscript `events[]` ids with no entry in `data/timeline/events.yaml`. The tool edits existing timeline entries only; add shared events by hand (see `data/timeline/events.yaml` for the shape).

Then:
1. Review the diff. The tool re-serializes the manuscript frontmatter; confirm the body after the closing `---` is byte-identical.
2. Work through the checklist.
3. Commit everything together, **then** run `npm run validate:ci`. It diffs the regenerated artifacts against the last commit and fails on an uncommitted tree even when the content is correct. Use `npm run lint` and `npm run check` for pre-commit confidence.
4. Commit message: `canon(story): promote story-#### to primary_canon`, with a Canon Impact note.

Novellas and the novel are outside this tool. `scripts/tests/test_promote_story.js` (run by `validate:ci`) exercises the tool against a fixture, so a regression in it fails CI.

---

## Step 7: Commit and Pull Request

Use conventional commits with a Canon Impact note:

```
feat(story): add 'Your Story Title'

Canon Impact: Introduces [entities]. No changes to established metaphysics.
```

Use `canon:` prefix instead of `feat:` if your story materially expands canon:

```
canon(story): add 'Your Story Title' — introduces Halix Exchange bazaar-ship

Canon Impact: Establishes Halix Exchange as a named location in the Helios Drift outer sleeve.
```

Before opening the PR, fill out `.github/pull_request_template.md`, including the Canon Impact and Lore Update Matrix sections.

---

## Pre-Flight Checklist

Before submitting, confirm:

- [ ] I know the next available IDs and have assigned them
- [ ] I have read every `primary_canon` story and every draft whose entities mine touches
- [ ] The premise passed the design gate, and the three differences from recent stories are real
- [ ] The verification ledger reconciles: dates, counts, anchors, places, clues, costs, borrowed facts, names, leaks
- [ ] The craft pass is done and the `docs/STYLE.md` section 15 limits hold
- [ ] I have read `bible/ARCHIVISTS_WAKE_STORY_BIBLE.md` if using its locked characters, locations, or mechanics
- [ ] My `themes` values are from the allowed enum list
- [ ] All `metadata.status` values in entity files use `canonical`, `speculative`, or `deprecated`
- [ ] Character files include `continuity.invariants` and `continuity.watchlist`
- [ ] No paragraph that names a character declares a property (`Species: ...`, `... is ...`) that contradicts that character's `continuity.invariants` (`npm run check:continuity`)
- [ ] All `cross_refs` IDs have corresponding entity files
- [ ] The Lore Update Matrix has been applied
- [ ] `npm run validate:ci` exits with 0 errors
- [ ] Generated artifacts are committed if changed
- [ ] Commit message includes a Canon Impact note
- [ ] If the story touches locked bible elements (Rell, Sutira, Estavan, Tari, Heliodrome, Lattice Gap, zero-anchoring, etc.), explicit citation exists in `continuity_notes` or `bible_refs` (run `npm run lint:redline` to verify)
