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
> any split verdicts first, with the disputed passage, both readings and the
> question you need me to decide. Include the summary table, the gates at FAIL,
> the rankings, separate collection choices and the recommended promotion order.

For an authorized review, replace "Do not promote anything" with "You may
promote short stories whose final recommendation is Promote, except stories
that split in either round." A split requires my decision on that version
and my express authorization for that story (sections 6 and 9).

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
- Write the report to `docs/reviews/`, which is tracked. Keep review evidence
  with the decision. Generated reports under `out/` are ignored.

The agent must not:

- Edit any manuscript, entity file, lexicon term, timeline event, or lore
  document. Proposed fixes go in the report as quoted before/after text.
- Run `npm run promote:story` or change any `canon_tier`, `status`, or
  `metadata.status` unless the invoking message grants that authority.
- Soften a gate at FAIL into a FIX. A red-line violation blocks promotion
  whatever else is true of the story.
- Cast a deciding vote. Readers judge the fiction independently. The reviewer
  locates the disputed passage and presents both readings to the author
  (section 6).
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
- Approve each linked entity on its own evidence. A story can establish an
  appearance without supporting every claim in the profile.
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
   - Record tentative gate results as you go. Finalize all seven after the cross-story pass.
   - Lead a failed card with the blocking gate and citation.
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
   for the existing story closest in its central choice and consequences.
   Cite both decisions and who bears each cost. Check returning lines and
   images in context (gate V). Use the same comparison to select the shared
   comparator in section 5.2.
5. **Dependencies.** Record the order of prerequisites. You can recommend
   related drafts in the same review. Before executing a promotion, verify that
   every required story and event is approved in the final tree. List blocked
   items and the missing approval. For mutual dependencies, return the bundle
   to the author for a joint decision before any write.
6. **Blind reads.** Record the gates and manuscript version before dispatch.
   Get two independent reads (section 5.2). On a split, send the section 6
   question directly to the author as soon as both replies are in. Continue
   other reviews while the decision is pending.
7. **Report.** Complete the cards and report (section 8). Check each citation.

---

## 5. Compliance Gates and the Blind Read

The reviewer checks whether future work can rely on the story. Each reader
judges whether the story works on its own, then chooses what to include in
this particular collection. Keep those answers separate.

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
| V Variety | Compare the nearest story's decision and its consequence. Cite both passages. Show what differs in the available choice, who bears the cost or what becomes possible. A returning image can change hands or meaning. | The same choice produces the same result for the same reason and only a new premise would change that. An echo doing the same work that an isolated line edit can repair is FIX. |

**Humor and gate C.** The author's position, stated on December 27, 2026, is
that humor is not banned and that a contributor who does it well should use it.
A dry narrator, a funny character, and the comedy of procedure all pass.
Primary stories 0020 and 0014 are funny and lose nothing by it. What fails is
a joke that makes the cost itself cheap.

**Style counts.** Count the tics in `docs/STYLE.md`, section 15, and report the
numbers. Record an overage as a wording FIX under gate F. Check each fix on
the final version before clearing it.

Give the blocking citation on the first line of a failed card.

### 5.2 Independent blind reads

Run the read on the text as it stands, and only when no gate is at FAIL.

1. **Packet.** Copy the bodies of five stories (the text below the closing
   `---` of the frontmatter, unchanged) into a new directory outside the
   repository, as `A.md` to `E.md` in shuffled order. One is the candidate. Add
   nothing: no IDs, tiers, dates, or notes. Keep the key in the report, not in
   the packet.
2. **Comparators.** Before dispatch, record the nearest story from section 4
   and the eligible primary-canon shorts. Exclude a comparator that reveals the
   candidate through a dependency, naming the passage and the reason. If that
   excludes the nearest, record it and use the nearest eligible story for both
   packets. Draw the other three at random per reader. Save the pool, exclusions,
   seed or recorded draw, order and packet keys before either read. No rerolls.
3. **Readers.** Start two independent sessions (section 10). Give each reader
   only their packet and the prompt. Include the candidate and nearest eligible
   comparison in both packets, with different draws for the three other slots.
   If the pool is too small, report the shortage before dispatch.

   **Novellas.** Replace the five-story packet with the complete anonymous
   novella in scene order for each of the two independent sessions. Use
   questions 1 and 2 in the singular and point to the scene and paragraph.
   Record the lack of an internal peer. Omit rankings and cuts for this form.
4. **Prompt.** Give both readers the same instructions.

   > Read every file in full. Use its letter to identify it.
   >
   > 1. For each work, would you publish it on its own as it stands? Say
   >    **Ready** or **Revise**. Cite the strongest passage. Which choice
   >    carried the most weight, who paid, and did the ending earn that cost?
   > 2. Give a scene heading or paragraph opening and quote up to fifteen
   >    words for each verdict. For **Ready**, show where a difficult choice
   >    convinced you. For **Revise**, show the first place you lost faith in
   >    the story. What did you expect, and what changed your mind? For an
   >    omission, quote the moment you needed the missing detail.
   > 3. Rank the five as fiction for someone new to this universe.
   > 4. A collection has room for four. Which one would you leave out and why?
   >    Identify the two most alike, what they share and whether it affected your cut.
   >    You can leave out a story you judged Ready.
   >
   > Judge only what is on the page. Do not guess how or when it was written.

5. **Record.** Save each reply once in the blind-read record. Restore IDs after
   both replies arrive. Never infer a verdict from a rank or cut. Ask the same
   reader for any missing evidence across all affected files without naming
   the candidate. Save the clarification. A clear split goes to the author
   immediately, even if a citation is missing. Flag the gap. Locate a likely
   passage yourself, label it as the reviewer's inference, and send the
   reader's clarification when it arrives.
6. **Never drop a read.** Report every read ever run on a text, including the
   ones that went badly. If a reply shows that the reader knew which story was
   the candidate or what the read was for, mark it "unblinded", do not count
   it, and replace it once.
7. **Two rounds at most.** Use two independent reads in round one. A revised
   body may receive one further round with fresh readers under the same rules.
   Send a split to the author in either round. Never seek a deciding vote.

---

## 6. Recommendation Bands

Apply the first matching row. Use only independent Ready or Revise answers on
the same version. Rank describes one packet. It cannot establish a story's
percentile across the canon.

| Evidence | Recommendation |
|----------|----------------|
| Any gate at FAIL | **Hold**. Cite the blocking gate. Skip the blind read. If only a new premise could repair the breach, explain whether to consider sandbox or deprecation. |
| Fewer than two valid verdicts and no FAIL | **Pending reads**. Identify the missing evidence. Apply the replacement and round limits in section 5.2. |
| One Ready and one Revise, including cases with a FIX | **Split — author decision**. Send both readings and the disputed passage immediately. Await the author's decision. |
| Both Revise | **Hold**. Cite each reader's specific problem. Recommend revision. If both say the premise itself fails, give their reasons for considering sandbox or deprecation. |
| Both Ready and at least one FIX, no FAIL | **Promote after fixes**. Verify every fix against the final files. |
| Both Ready and every gate PASS | **Promote**, subject to approved prerequisites and explicit authorization (section 9). |

### 6.1 Send a split directly to the author

Lead with the story ID, title and reviewed version. Deliver the following in
the conversation immediately. Include the same details on the card. Do not
wait for the batch report, send the story to revision, break the tie, or
promote it under a general authorization.

1. **Where the story breaks for the reader.** Open the reviewed manuscript.
   Give the story-relative file, scene or heading, line range, and a verbatim
   quote of at most fifteen words. Verify it against that version. For a missing
   setup, point to the moment the reader needed it. Map packet lines back to
   the source, including frontmatter. A score or "the ending felt rushed"
   alone gives the author nothing to inspect.
2. **Both readings.** Say what the dissenting reader expected and what they
   could no longer believe at that point. Give the other reader's strongest
   reason for accepting the choice, with its own citation. If the other
   reader never addressed that passage, say so. Distinguish what the text
   establishes from what each reader inferred. Preserve both replies.
3. **One question.** Ask the author to accept the passage as written, request
   a specific revision, or defer. State what each choice would cost the story.
   List any outstanding gate fixes or dependencies separately.

Record the author's words, date and version. Until the author answers, keep
the tier unchanged and leave the story and its dependents out of the executable
promotion order. Silence leaves the decision pending. Acceptance resolves this
version's reader disagreement. Apply the same PASS, FIX and dependency checks
as for two Ready verdicts. The decision never authorizes a write on its own.
If the author requests revision, preserve the split and record the requested
change. A revised body can have a second round only if one remains. When the
author defers, carry the open question forward.

### 6.2 Collection choices and revisions

- Record each collection cut and its reason, including overlap, pacing or length.
  A reader can love a story and still cut it. A difference in rank or selection
  alone goes in the collection notes. Even two cuts have no veto over canon.
  For example, two Ready votes with ranks two and four and a single cut for
  overlap still support Promote when the gates pass. A Ready and a Revise
  ranked first and second still go to the author.
- Do not convert an editorial preference into a new compliance fault. If a
  reader uncovers a possible red-line violation, cite it separately and pause
  execution for verification. A confirmed violation blocks promotion.
- Before acting, recheck the final files and record who verified each fix
  and where. Metadata-only fixes need no fresh read. Changes beyond isolated
  lines of prose use the remaining round with new readers. After two rounds
  return the record to the author. Never seek an extra vote to settle a split.
- Already locked stories stay locked. Review novellas only. The author owns
  every canon decision.

---

## 7. Per-Story Card Template

Use this card for each story. Mark ranks, cuts and comparators N/A for
novellas. Cite the gate for any skipped read. Preserve each original split
referral and append the author's response and the resulting recommendation.

```
### story-#### — Title <lead with any FAIL and citation>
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

Reviewed version: <commit plus body revision or immutable snapshot, include scene order and revisions>
Blind read, round <1 or 2>: <complete / pending / skipped for FAIL>

| Reader | Packet key | Ready or Revise | Full ranking | Collection cut and reason | Closest pair |
|--------|------------|-----------------|--------------|---------------------------|--------------|
| 1 | <record ID> | <verdict and reason> | <IDs in order> | <ID and why> | <IDs and why> |
| 2 | ... | ... | ... | ... | ... |
Earlier reads: <record IDs and outcomes, including replaced reads>
Collection fit: <where the readers agree or differ about inclusion>
Recommendation: <section 6 band>
Fix verification: <pending or verifier, final version, date and location of each fix>

For a split (send immediately and retain here):
Passage: <story file:lines, heading or paragraph, verified quote up to fifteen words>
Revise reader: <reader ID, expectation, what broke in the cited passage and what it cost>
Ready reader: <reader ID, reason, file:lines and quote, note if they didn't address this point>
Question for the author: <accept, specific revision, or defer, with tradeoffs>
Author decision: <pending, or decision in author's words, date, version, conditions>

Required fixes before promotion (if any):
- <file, exact current text, exact proposed text>

Ledger rows that fail: <none, or each row with line numbers>

Nearest existing story: <ID and both citations, choice and consequence in each, changed use of any echo>

Contradictions found: <none, or entries mirrored in the register>

Author decisions needed: <none, or the specific question>
```

---

## 8. Report Structure and Location

Path: `docs/reviews/CANON_PROMOTION_REVIEW_<YYYY-MM-DD>.md`. Create the
directory if needed. Keep generated output in `out/`.

Sections, in order:

1. **Scope and baseline.** Stories reviewed, `validate:ci` result, commit SHA.
2. **Summary table.** List pending splits first and link to the evidence in
   each card. For every story give ID, title, gates, both verdicts and ranks,
   collection cuts separately, recommendation, open fix count and dependencies.
3. **Gates at FAIL.** Each with citation.
4. **Recommended promotion order.** Number the eligible stories by dependency.
   List pending author calls and everything they block separately.
5. **Cross-story contradiction register.** Each entry: the two locations, the
   conflict in one sentence, which side primary canon favors, proposed fix.
6. **Per-story cards.** In ID order.
7. **Blind-read record.** For each round, record the exact manuscript version,
   packet keys and comparator draw, independent sessions, and each raw reply
   once in full. Link the cards to these records. Include clarifications,
   unblinded reads and replacements.
8. **Fix list by story.** The union of "Required fixes" entries, grouped.
9. **Author decisions.** Link every split to the disputed passage on its card.
   Log the author's decision or mark it pending. Include other open questions
   and the cost of each option.
10. **Method note.** Give the review order, when gates were frozen, and
    whether every version was read in full before the independent reads.

---

## 9. Promotion Checklist (only when authorized)

Confirm the version, prerequisites and explicit permission to promote this
short story. If any round split, verify the author's recorded resolution for
that text and the specific authorization for this story. A pending decision
blocks execution for the story and its dependents. Continue unrelated reviews.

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
6. Compare the body with the reviewed version, including any ordered scenes.
   Confirm the approved entry in `data/publication/canon.json` for a new
   primary work. Verify scene revisions against the approved text and run
   `npm run publication:check`.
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
- Run `npm run check:timeline` and review the story's warnings. A draft can
  refer to an unwritten event. Both canon tiers require every `before` and
  `after` target to resolve and a local `events` list for three or more
  `timeline.chronology` entries. Cycles fail at every tier. Check that the
  listed events cover the beats that matter in the prose.

---

## 11. Output Standard

When finished, report in the conversation:

- **All split verdicts first**, even if there are more than three. Show
  file, scene, lines, short quote, both readings and the specific decision
  needed or already made. Give the author the passage in the message.
- The path of the report file and the summary table.
- Every gate at FAIL in one line each.
- Each blind reader's standalone verdict and rank. Give collection choices
  separately. Include every round.
- The eligible promotion order and the items still waiting on a decision.
- Up to three other consequential author decisions.
- Confirmation that no manuscript, entity, lexicon, timeline, or lore file was
  modified (or, if promotion was authorized, the exact list of files changed
  and the `validate:ci` result).

---

## 12. Tone

Clinical, specific, unsparing, and fair. Cite the text and attribute each
interpretation. Give exact repairs for compliance findings. On a split, show
the passage and the competing readings. Leave the decision to the author.

---

## 13. Final Contract

> The Canon Promotion Review Agent reads every draft in full, judges the
> compliance gates with cited evidence, hands the question of quality to
> independent blind readers, reports every read, sends splits with the
> disputed passage directly to the author, separates collection cuts from canon,
> orders promotion by dependency, and changes nothing it was not authorized
> to change. Its report is the author's review, written down.
