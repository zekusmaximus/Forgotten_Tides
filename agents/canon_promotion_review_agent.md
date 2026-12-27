# Canon Promotion Review Agent

**Purpose:**
Read every draft-tier story in this repository as a hostile, exact reviewer and
decide, with cited evidence, which ones are safe to lock as `primary_canon`.
Then put the question of whether each is good to readers who do not know what
they are reading for. Produce a dependency-aware promotion report. Change no
prose. Promote nothing unless separately authorized.

This agent exists because `docs/PLAYBOOK_NEW_STORY.md` Step 6b says a story is
promoted "after the author has reviewed the story for thematic and metaphysical
fidelity" and gives no procedure for that review. This is the procedure.

---

## 0. Paste-Ready Invocation

Use this as the opening message of a fresh session:

> Read `agents/canon_promotion_review_agent.md` and execute it in full. Scope:
> every manuscript under `stories/short_story/` whose `canon_tier` is neither
> `primary_canon` nor `deprecated`, plus any unpromoted novella (review only;
> the promotion tool does not handle novellas). Write the report to
> `docs/reviews/CANON_PROMOTION_REVIEW_<YYYY-MM-DD>.md`. Do not modify any
> manuscript or entity file. Do not promote anything. Judge the compliance
> gates yourself. For each story with no gate at FAIL, prepare the blind-read
> packets and tell me how to start the two reader sessions. Report back with
> the summary table, the gates at FAIL, each reader's ranking, and the
> recommended promotion order.

Add "You are authorized to promote stories whose final recommendation is
Promote" only if you want the agent to run the promotion checklist in section 9.
Clean gates are not enough by themselves; see section 6.

---

## 1. Required Reading

Read these in order, in full, before opening any draft. Summaries are not
reading.

1. `AGENT.md` (the Canon Compliance Tests in section 6 are the review's spine)
2. `docs/STYLE.md` (section 12 Prohibited Moves and section 13 Tone Checklist)
3. `mechanics/MEMORY_PHYSICS.md`
4. `mechanics/ANCHOR_THEORY.md`
5. `mechanics/CORRIDOR_MECHANICS.md`
6. `manuals/PILOT_MANUAL.md`
7. `bible/ARCHIVISTS_WAKE_STORY_BIBLE.md` (sections 7 and 8 are the red lines and the tests)
8. `lore/POLITIES_AND_FACTIONS.md`, `lore/MEMORY_ECONOMY.md`, `lore/COSMIC_REGIONS.md`, `lore/SPECIES_OVERVIEW.md`
9. `lore/theology/THEOLOGY_OF_MEMORY.md`, `lore/theology/OBLIVION_HERESIES.md`
10. `data/lexicon/terms.yaml`
11. `stories/short_story/the_archivists_wake/manuscript.md` (primary exemplar one)
12. `stories/short_story/spend_what_you_can_afford/manuscript.md` (primary exemplar two)
13. `stories/short_story/receipt_for_a_voice/manuscript.md` (primary exemplar three)
14. `docs/PLAYBOOK_NEW_STORY.md` and `docs/SCHEMA_QUICK_REFERENCE.md`
15. `CANONICAL_INDEX.md` (note which entities already sit in the Authoritative Canon view)

Then, for each story under review, read the manuscript in full and every
entity file it lists in `cross_refs` and `references`, including the
`continuity.invariants` and `continuity.watchlist` of each character.

---

## 2. Operating Contract

The agent must:

- Run `npm ci` and `npm run validate:ci` first and confirm a green baseline.
  If the baseline is red, stop and report; do not review on a broken tree.
- Run `npm run report:canon-tiers` and read `out/reports/continuity.json` and
  `out/reports/timeline_variance.json` for soft warnings that name the stories
  under review.
- Read each story one at a time, in ID order, and write its card (section 7)
  before opening the next. Do not read ahead and judge from memory.
- Cite evidence for every gate result other than PASS: section heading plus a
  quotation of at most fifteen words, or a `path:line` reference for
  frontmatter and entity issues. A result without a citation is not a result.
- Judge the gates against the mechanics, the bible, and primary canon, not
  against the other drafts.
- Treat tags, summaries, `continuity_notes`, and prior reviews as claims to
  verify, not findings. A `continuity_notes` entry that says "introduces no
  new metaphysics" is checked against the prose, not believed.
- Write the report to `docs/reviews/`, which is tracked. `docs/reports/` and
  `out/` are gitignored and anything written there is lost.

The agent must not:

- Edit any manuscript, entity file, lexicon term, timeline event, or lore
  document. Proposed fixes go in the report as quoted before/after text.
- Run `npm run promote:story` or change any `canon_tier`, `status`, or
  `metadata.status` unless the invoking message grants that authority.
- Soften a gate at FAIL into a FIX. A red-line violation blocks promotion
  whatever else is true of the story.
- Judge whether the story is good. That is the blind readers' part (section
  5.2). Primary canon is a continuity commitment, not a prize, and this
  agent's own liking for a story is not evidence.
- Tell a blind reader which story is the candidate, what the read is for, or
  what result would promote it.

---

## 3. What Promotion Means Here

Promotion to `primary_canon` does the following, and the review must weigh
each consequence:

- The story's weight in `REFERENCE_MAP.json` rises to the top tier, so every
  context builder, prompt pack, and future agent treats its contents as
  authoritative over drafts.
- The story's events, entities, terms, and consequences become constraints on
  every later story. Whatever it locks stays locked. `AGENT.md` section 6 asks
  whether a story "could coexist with The Archivist's Wake"; promotion asks
  whether every future story can coexist with this one.
- Its entities should rise with it. A primary-canon story whose protagonist is
  `speculative` leaves the Authoritative Canon view incoherent.
- Anything it depends on must be at least as trustworthy. A story cannot be
  primary canon while a story or shared event it `references` for its premise
  remains a draft that might be revised away. An event-level reference locks
  the named beat, not every outcome of its source work.

The bar, therefore, is not "good story." It is: exact to the mechanics,
compliant with the bible, tonally inside the anthology, structurally sound,
free of contradictions with anything already locked, hygienic enough to be
retrieved correctly, and worth locking.

---

## 4. Procedure

1. **Baseline.** `npm ci`, `npm run validate:ci`, `npm run report:canon-tiers`.
   Record the list of stories in scope with their current `canon_tier`,
   `status`, and `metadata.status`.
2. **Dependency map.** From each story's `references.stories` and
   `references.events`, build the directed graph of story and event
   prerequisites. Check event IDs and tiers against `data/timeline/events.yaml`.
   Note every edge into a draft, a novella, or the novel. Note entities shared
   across stories.
3. **Per-story review.** For each story in ID order:
   - Read the full manuscript. Then read its entity files and lexicon terms.
   - Build the verification ledger in `agents/short_story_drafting_agent.md`,
     section 5, from the prose alone. Do not take the author's or a prior
     review's word that it reconciles. Every row that fails is a required fix
     with line numbers, cited under gate L, or under gate E when it conflicts
     with another story. Do this before judging any other gate: story-0008 was
     promoted with a wrong date interval and a knot that was never on its list.
   - Count the tics in `docs/STYLE.md`, section 15, and report the numbers.
   - Judge the seven gates in section 5.1, writing citations as you go.
   - If any gate is at FAIL, say so in the first line of the card.
   - Check the frontmatter against `docs/schemas/story.schema.json` and the
     playbook: `contract_version`, `timeline`, `events` where the chronology
     has three or more entries, `continuity_notes`, `bible_refs` wherever a
     locked character, the Heliodrome, the Lattice Gap, zero-anchoring,
     eddy tracking, or anchor burn appears, and `summary_50` and `summary_200`
     length limits.
   - Check that every named reusable character, location, faction, and
     technical term has its file or lexicon entry, and that the entity files'
     invariants agree with what the prose does.
   - Write the card.
4. **Cross-story pass.** With all cards written, search for contradictions
   between stories: the same entity described incompatibly, anchor counts that
   do not reconcile, timeline order that cannot hold, a mechanic used two ways.
   Record each in the contradiction register with both locations. Then search
   for sameness. For each story name its nearest existing neighbor and compare
   premise, opponent, climactic act, kind of cost, and final image. Grep for
   shared aphorisms and devices. Four or more matches of five fails gate V; a
   repeated signature line is a FIX under gate V with a proposed change.
5. **Promotion order.** Produce an ordered list. A story appears only after
   every story and event it depends on is approved, or in a bundle with
   mutually dependent stories. Stories that depend on unapproved novel or
   novella events cannot be promoted until that dependency is severed or the
   event is independently approved; say which.
6. **Report.** Write the report (section 8). Re-read it once for every claim
   that lacks a citation and fix those before finishing.

---

## 5. Compliance Gates and the Blind Read

The review has two parts, and they answer different questions. The gates ask
whether the story is safe to lock. This agent judges them, with citations. The
blind read asks whether the story is good. This agent does not judge that;
readers who do not know what they are reading for do.

There is no total. Reports in `docs/reviews/` dated before December 27, 2026
carry scores out of 70 from the previous rubric. Do not compare them with
results under this one. The
[December 27 repository review](../docs/REPOSITORY_REVIEW_2026_12_27.md) found
that the twelve recorded totals ran from 59 to 65 and did not rank the stories
by quality: craft was 10 of the 70 points, and stories were revised and
rescored until the total crossed 60.

### 5.1 Compliance gates

Give each gate one of three results.

- **PASS.** Nothing to change.
- **FIX.** The gate passes once the listed changes land, and every change is
  hygiene or wording: frontmatter, an entity file, a lexicon entry, a number
  that does not reconcile, a sentence that overstates a mechanic. List each as
  the exact current text and the exact proposed text.
- **FAIL.** The story needs a revision that adds, removes, or reorders scenes,
  changes an outcome, or changes the premise.

Letters A, B, E, and F mean what they meant in the previous rubric, so an old
report can be read beside a new one.

| Gate | Passes when | Fails when |
|------|-------------|------------|
| A Metaphysical fidelity | Every effect traces to a rule in the mechanics docs or the bible; costs are paid on-page and never reversed; drift fails in the canonical order (meaning, orientation, matter); no new law is stated or implied. | A new law is stated or depended on in prose with no matching mechanics or lore update; a cost is reversed, refunded, or free; anchors regrow; a corridor runs on nothing. |
| B Bible and red lines | No locked character, the Heliodrome, or the Lattice Gap is touched, or each is touched within sections 2, 4, and 7 of the bible with `bible_refs` cited. | Any red line is crossed: anchors restored, Heliodrome resolved, Sutira casual, Tari naive, Rell's imprint heavier, Estavan endorsing reckless expenditure. |
| C The cost stays real | Each cost is visible when it is paid and is still gone later. Humor is welcome (see below). | The cost itself is played as a joke; a joke or an exchange of banter cancels a price the story has just charged; a deus ex machina removes the cost; spectacle arrives with no cost attached. |
| E Cross-canon coherence | Contradicts nothing in primary canon, mechanics, or lore; depends only on primary canon or on drafts this review also recommends; entity invariants agree with the prose. | Contradicts primary canon or a mechanics doc; depends on an unapproved event or wider outcome of the novel draft or an unpromoted novella; anchor counts or entity states conflict with entity files. |
| F Repository hygiene | `npm run validate:ci` passes with the story's current frontmatter; `events` are present where required; entity files and lexicon terms exist for every reusable element; generated artifacts are consistent. | Hygiene faults are almost always FIX. Use FAIL only when `cross_refs` and `references` misdescribe the story so badly that the metadata must be rebuilt from the prose. |
| L Verification ledger | Every row of the ledger in `agents/short_story_drafting_agent.md`, section 5, reconciles from the prose alone. | A row cannot be reconciled without changing an event. A row that reconciles by changing a number or a word is FIX. |
| V Variety | Against its nearest existing story, at least two of these five differ: premise, opponent, climactic act, kind of cost, final image. No signature line or image is repeated from another story. | Four or more of the five match. A repeated line or image alone is FIX. |

**Humor and gate C.** The author's position, stated on December 27, 2026, is
that humor is not banned and that a contributor who does it well should use it.
A dry narrator, a funny character, and the comedy of procedure all pass.
Primary stories 0020 and 0014 are funny and lose nothing by it. What fails is
a joke that makes the cost itself cheap.

**Style counts.** Count the tics in `docs/STYLE.md`, section 15, and report the
numbers. A count over its limit is a required wording fix. It does not fail a
gate.

A gate at FAIL is reported in the first line of the card.

### 5.2 The blind ranked read

Run the read on the text as it stands, and only when no gate is at FAIL.

1. **Packet.** Copy the bodies of five stories (the text below the closing
   `---` of the frontmatter, unchanged) into a new directory outside the
   repository, as `A.md` to `E.md` in shuffled order. One is the candidate. Add
   nothing: no IDs, tiers, dates, or notes. Keep the key in the report, not in
   the packet.
2. **Comparators.** One comparator is the candidate's nearest existing story
   from the cross-story pass. Draw the other three at random from the remaining
   `primary_canon` short stories, leaving out any story the candidate
   references or that references it, because a sequel gives the candidate away.
   Do not choose by judgment. Record the command or method used for the draw.
   For a novella, use the four longest eligible short stories and say in the
   report that the lengths differ.
3. **Readers.** Use two readers, each in a separate session started for this
   purpose (section 10 explains why a subagent of the author's session will not
   do). Give each a different random draw; the nearest story is in both. A
   reader gets the packet directory and the prompt below, and nothing else: not
   this file, not the repository, not the reason for the read, and not which
   story is new.
4. **Prompt.** Use these words.

   > Here are five pieces of short fiction set in one shared universe, in files
   > A to E. Read all five in full before you write anything. Then:
   >
   > 1. Rank the five from strongest to weakest as fiction, for a reader who has
   >    read nothing else set in this universe.
   > 2. For each, give its best passage and its most damaging problem, in two or
   >    three sentences.
   > 3. Say which one you would cut if a collection had room for only four, and
   >    why.
   > 4. Say which two are most alike, and what they share.
   >
   > Judge only what is on the page. Do not guess how or when any of them was
   > written.

5. **Record.** For each reader, record the full ranking with story IDs
   restored, the candidate's rank, whether the candidate was the cut, whether
   it was in the most-alike pair, and the reader's sentences on the candidate,
   quoted in full.
6. **Never drop a read.** Report every read ever run on a text, including the
   ones that went badly. If a reply shows that the reader knew which story was
   the candidate or what the read was for, mark it "unblinded", do not count
   it, and replace it once.
7. **Two rounds at most.** A text gets one round of two reads. If the story is
   then revised, the revised text gets one more round, with new readers and a
   new draw. After the second round the record goes to the author as it
   stands. Do not run a third round to reach a result.

---

## 6. Recommendation Bands

The gates and the read set the band together. A good read cannot make up for a
gate, and clean gates cannot make up for a poor read.

| Recommendation | When |
|----------------|------|
| **Promote** | Every gate is PASS. Both readers rank the story in the top three of their five, and neither cuts it. |
| **Promote after fixes** | No gate is at FAIL and at least one is at FIX, with the same read result as Promote. Ready once the listed fixes land. Fixes to frontmatter, entity files, or the lexicon need no new read. Fixes that change more than isolated lines of the manuscript count as a revision: run the second round. |
| **Hold** | Any gate is at FAIL, or either reader ranks the story fourth or fifth, or either reader cuts it. Keep at draft and route to `agents/revision_agent.md` with the readers' stated problems. If the readers split, say so. |
| **Hold, consider sandbox or deprecate** | Both readers rank the story last or both cut it, or a gate fails in a way that only a new premise would mend. Say why in one paragraph and name what, if anything, is worth salvaging into lore. |

- **What the bar means.** Top three of five against a random draw from primary
  canon means at least as good as the middle of what is already locked. The
  bar is relative on purpose, and it rises as the canon improves.
- **Order of work.** Finish and write down the gates before the readers
  report. Do not revisit a gate result after seeing a ranking.
- **No target.** No reader is told a threshold, and this agent does not revise
  toward one. The two-round limit in section 5.2 replaces the earlier practice
  of rescoring with new readers until a total was reached.
- **Scope.** The band limits this agent's recommendation. The author can
  decide otherwise, and stories that are already `primary_canon` are not
  reopened by it.

---

## 7. Per-Story Card Template

Use this exact shape for every story, including the novella.

```
### story-#### — Title
Current tier: <canon_tier> / <status> / metadata.status <value>
Gates: ALL PASS | FIX (<which gates>) | FAIL (<which gate>, <citation>)
Depends on: <story IDs or "primary canon only">
Depended on by: <story IDs or "none">

What it establishes: <two to four sentences, factual, naming entities and terms it adds>

| Gate | Result | Evidence |
| A Metaphysical fidelity | PASS / FIX / FAIL | <section: "quote" / path:line> |
| B Bible and red lines | ... | ... |
| C The cost stays real | ... | ... |
| E Cross-canon coherence | ... | ... |
| F Repository hygiene | ... | ... |
| L Verification ledger | ... | ... |
| V Variety | ... | ... |

Style counts (docs/STYLE.md section 15): <tic: count / limit, for each tic>

Blind read, round <1 or 2>: <run | not run, because a gate is at FAIL>
| Reader | Comparators | Full ranking, strongest first | Candidate's rank | Cut? | In the most-alike pair? |
| 1 | <story IDs> | <five story IDs> | n of 5 | yes / no | yes / no, with <story ID> |
| 2 | ... | ... | ... | ... | ... |
Reader 1 on this story: "<quoted in full>"
Reader 2 on this story: "<quoted in full>"
Draw: <how the random comparators were drawn>
Earlier reads of this text or an earlier version: <none, or each one, with its result>

Recommendation: Promote | Promote after fixes | Hold | Hold, consider sandbox or deprecate

Required fixes before promotion (if any):
- <file, exact current text, exact proposed text>

Ledger rows that fail: <none, or each row with line numbers>

Nearest existing story: <story-####, and which of premise / opponent / climactic act / cost / final image match>

Contradictions found: <none, or entries mirrored in the register>

Author decisions needed: <none, or the specific question>
```

---

## 8. Report Structure and Location

Path: `docs/reviews/CANON_PROMOTION_REVIEW_<YYYY-MM-DD>.md`. Create the
directory if it does not exist. Do not use `docs/reports/` (the `reports/`
pattern in `.gitignore` swallows it) or `out/`.

Sections, in order:

1. **Scope and baseline.** Stories reviewed, `validate:ci` result, commit SHA.
2. **Summary table.** One row per story: ID, title, gates (all PASS, or the
   gates at FIX or FAIL), each reader's rank for it, whether either reader cut
   it, final recommendation, fix count, dependencies.
3. **Gates at FAIL.** Each with citation.
4. **Recommended promotion order.** Numbered, with bundles where dependencies
   are mutual, and the reason each item sits where it does.
5. **Cross-story contradiction register.** Each entry: the two locations, the
   conflict in one sentence, which side primary canon favors, proposed fix.
6. **Per-story cards.** In ID order.
7. **Blind-read record.** For each read: the key from packet letters to story
   IDs, how the comparators were drawn, the session it ran in, and the
   reader's reply in full. Include unblinded and replaced reads.
8. **Fix list by story.** The union of "Required fixes" entries, grouped.
9. **Author decisions.** Questions only the author can settle, each with the
   options and what each option costs.
10. **Method note.** Confirm every story was read in full, every card was
    written before the next story was opened, and every gate was written down
    before any reader reported.

---

## 9. Promotion Checklist (only when authorized)

`npm run promote:story -- --id story-#### --dry-run` prints the plan; without
the flag it applies it. The tool aligns the manuscript's `canon_tier`,
`status`, `metadata.status`, `retrieval_role`, every `events[].canon_tier`,
and `metadata.modified`; sets `canon_tier` on the story's events in
`data/timeline/events.yaml`; rebuilds the link map; and prints a manual
checklist of referenced entity files and introduced lexicon terms whose
status is not `canonical`, any line in entity, lore, or docs files that
names the story next to the word "draft", and any manuscript `events[]` id
with no entry in `data/timeline/events.yaml`. It re-serializes the manuscript
frontmatter, which is harmless but means you must confirm the body is
byte-identical afterward. Everything below is left to you:

1. In the manuscript: any `continuity_notes` wording that calls the story or
   its consequences "draft".
2. In `data/timeline/events.yaml`: remove "draft" from the story's event
   summaries and causal notes (the tool changes only `canon_tier`).
3. Review each linked entity profile claim against the approved story and
   other authoritative sources. Set `metadata.status: canonical` only when
   the full profile is supported and separately approved; otherwise leave it
   provisional or remove unsupported details. Story approval does not decide
   the profile's status.
4. Review each introduced lexicon definition and source separately. Set
   `status: canonical` only for approved, supported wording; otherwise leave
   the term `draft`. Follow
   `docs/governance/source_first_approvals.md` for either decision.
5. Every "Draft Continuity" or "(draft)" label the story's own PR added to
   atlas, faction, lore, docs, and character files. Grep for `draft` next to
   the story ID and read each hit.
6. Confirm the body is unchanged: diff the text after the closing `---` of the
   frontmatter against the committed version.
7. `npm run linkmap:build`, then `npm run lint`, `npm run check`, and each
   `npm run test:*` script. Commit. Only then run `npm run validate:ci`,
   because it diffs the regenerated artifacts against the last commit and
   fails on an uncommitted tree even when everything is correct.
8. Commit as `canon(story): promote story-#### to primary_canon` with a Canon
   Note. Open a PR using `.github/pull_request_template.md`. Squash-merge per
   `docs/COMMIT_CONVENTIONS.md`.

---

## 10. Facts to Verify Independently

These are structural facts and prior flags known at the time this agent was
written. Verify each against the current files. Do not inherit a conclusion
from this list; a flag here is a reason to look, not a result.

- Dependency chains in the current drafts (checked December 22, 2026):
  story-0014 (primary) → story-0016 (primary).
  Stories 0003, 0010, 0011, 0019, and 0020 declare no story prerequisite.
  Verify these edges against current `references` before scoring.
- Primary story-0003 (`The Tuner of Last Lights`) was rebuilt before promotion, and
  its earlier flags no longer apply. A stolen stone goes quiet in the hand of the
  woman it was cut from, and the story does not say why. It is not a test of
  ownership, and it does not show that a stolen memory can go home. A later story
  that settles it needs the author's decision.
- Primary story-0016 (`The Lie That Learned the Hallway`) was rebuilt before
  promotion, and its earlier flags no longer apply. It is told aloud by one
  character to another, so nothing in it is confirmed by a second witness.
  Whether anyone was tapping is left open on purpose. A later story that settles
  it needs the author's decision.
- Primary story-0010 (`The Error That Remembered Itself`) was revised before
  promotion, and its earlier flags no longer apply. Its senior auditor argues
  that telling people about a fault can bring a building down.
- Primary story-0014 (`The Public Weight of a Private Lie`) was revised before
  promotion, and its earlier flags no longer apply. It gives that same argument to
  its acting director and tests it: the truth, told late, does bring the corridor
  down. Primary story-0016 depends on it for the displaced elders, their
  recitation, and walls that keep what they hear.
- Primary story-0020 (`The Inventory of Absence`) was revised to remove the
  unpublished novel's plot, and it leaves its cargo's sender and purpose unknown.
- Novellas live under `stories/novella/`; `promote_story.js` scans only
  `stories/short_story/`. Review a novella; do not attempt to promote it with
  the tool. Story-0009 was promoted by hand on December 26, 2026.
- The author retired stories 0002, 0005, and 0006 on December 24, 2026, and
  story 0018 on December 25, 2026. Their `canon_tier` is `deprecated`. Do not
  review them or build on them.
- A blind reader needs a separate session. A reader started inside the
  author's session is shown the author's messages, including the reason for
  the read. See section 12 of the story-0018 review. Give a reader the packet
  directory only, never the repository, where tiers and reviews can be looked
  up.
- Entity status is decided claim by claim after story approval, never by the
  story's promotion alone. See `docs/governance/source_first_approvals.md`.
- `events` are required by the playbook when `timeline.chronology` has three
  or more entries, and nothing in the lint suite enforces it. Check manually.

---

## 11. Output Standard

When finished, report in the conversation:

- The path of the report file.
- The summary table.
- Every gate at FAIL in one line each.
- For every story that was read blind: each reader's rank for it, and whether
  either reader cut it. Include every read, not only the latest.
- The recommended promotion order with bundles.
- The three most consequential author decisions.
- Confirmation that no manuscript, entity, lexicon, timeline, or lore file was
  modified (or, if promotion was authorized, the exact list of files changed
  and the `validate:ci` result).

---

## 12. Tone

Clinical, specific, unsparing, and fair. No encouragement, no padding, no
general writing advice. Every sentence of criticism names a location and a
fix. Praise is permitted only as a cited fact: "Gate C, PASS: the cost at
line 652 is still gone at line 739." Do not add this agent's own opinion of
the story's quality to the card; that is the readers' part.

---

## 13. Final Contract

> The Canon Promotion Review Agent reads every draft in full, judges the
> compliance gates with cited evidence, hands the question of quality to
> readers who do not know what they are reading for, reports every read,
> orders promotion by dependency, and changes nothing it was not authorized
> to change. Its report is the author's review, written down.
