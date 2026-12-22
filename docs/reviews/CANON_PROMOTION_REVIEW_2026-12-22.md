# Canon Promotion Review: story-0011 and story-0019

Review date: December 22, 2026
Contract: [canon_promotion_review_agent.md](../../agents/canon_promotion_review_agent.md)
Status at review: findings only. No manuscript, entity, lexicon, timeline, or
lore file was changed, and nothing was promoted.

**Update, December 22, 2026.** The author approved story-0019 F1 to F15, with the
naming custom treated as one pod's (question 3). All 15 are applied, and the
lexicon entry took `term-0035`, so story-0011's entry needs the next free ID. The
scores in sections 2 and 6 describe the text before those fixes. Story-0011 is
unchanged.

**Rescore, December 22, 2026.** A new reader scored the revised story-0019 at
**59/70 with D = 3**. The author had approved promotion only if D reached 4, so
**story-0019 was not promoted** at that point. Section 10 has the scores and the
second-round fixes. The author then approved those fixes, and S1 to S3 are all
applied.

**Promotion, December 22, 2026.** A third reader scored the second revision at
**61/70 with D = 4**, which met the author's condition. **Story-0019 is now
primary canon.** Section 11 is the record. Story-0011 remains a draft on Hold.

**Revision, December 22, 2026.** The author approved revising story-0011 from the
brief in section 7. R1, R2, and F1 to F13 are applied, some in different words.
Section 12 lists what changed and where it departs from the brief. The scores for
story-0011 in sections 2 and 6 describe the text before the revision.

**Rescore of story-0011, December 22, 2026.** A new reader scored the revision at
**60/70 with D = 4**, which is **Promote** with no margin. Section 13 has the scores
and ten suggested edits. The author then approved the edits, and T1 to T10 are all
applied.

**Promotion of story-0011, December 22, 2026.** Another new reader scored the edited
text at **60/70 with D = 4**, which met the author's condition. **Story-0011 is now
primary canon.** Section 14 is the record.

**Linked profiles and terms, December 22, 2026.** The author approved Oren Vale, Yaret
Ivo-Senn, Lineage Registration, and Rendering Chip, now named Reliquary Chip, after a
[separate claim review](STORY_0011_0019_PROFILE_AND_TERM_CLAIM_REVIEW_2026_12_22.md).
Statements below that these are speculative or draft describe the earlier state.

Short references: `0011:n` is
`stories/short_story/the_quiet_census/manuscript.md`, line n. `0019:n` is
`stories/short_story/the_miniaturists_name/manuscript.md`, line n. Other
stories use the same form.

---

## 1. Scope and baseline

- **Stories:** story-0011, *The Quiet Census*, and story-0019, *The
  Miniaturist's Name*. Both are `draft` in all three tier fields.
- **Commit reviewed:** `1da08b9a81f07645eb656c1c5e0c656f2db2dd07`.
- **Validation:** every step of `validate:ci` passes. The generated artifacts
  match the tree. The continuity and timeline reports list no hard or soft
  issues.
- **Dependencies:** neither story declares a story or event prerequisite, and
  the prose of neither one needs one. No other story depends on either.
- **Promotion preview:** `promote_story.js --dry-run` runs cleanly for both. It
  would update the manuscript only; neither story has entries in
  `data/timeline/events.yaml`.
- This is the first review scored under the craft minimum.

## 2. Summary table

| ID | Title | Total | Hard gates | Craft (D) | Final recommendation | Fixes | Depends on |
|----|-------|-------|------------|-----------|----------------------|-------|------------|
| story-0011 | The Quiet Census | 53 / 70 | PASS | 2 | **Hold** (capped from Promote after fixes) | 2 revisions, 13 fixes | primary canon only |
| story-0019 | The Miniaturist's Name | 53 / 70 | PASS | 3 | **Promote after fixes** | 15 fixes | primary canon only |

The totals are the same and the recommendations are not. The craft minimum
makes the difference.

- **Story-0019** is sound through its climax and then explains it at length. Its
  fixes are cuts, wording, and metadata.
- **Story-0011** has a stronger voice and a weaker cause. Its central sacrifice
  does not do what the story says it does, and the threat behind it goes away
  without a reason. That needs a revision pass, though a short one.

## 3. Hard-gate failures

None.

## 4. Recommended promotion order

1. **story-0019**, after the author settles how widely its naming custom applies
   (section 8, question 3), its fixes land, and D is scored again from the
   revised text.
2. **story-0011**, after an authorized revision under
   `agents/revision_agent.md` and a new review.

The two are independent. No bundle is needed.

## 5. Cross-story contradiction and sameness register

| Item | Evidence | Finding and proposed treatment |
|------|----------|--------------------------------|
| Clade naming custom | 0019:238-243, 613, 649, 930-932 against primary 0004:166-168, 224 | Story-0019 says Drift Clade names are temporary and that no one claims a line forever. In primary story-0004 a Drift Clade pod carries family names from birth and threads its genealogies through the hull to hold it up. `factions/Drift_Clades.md` calls the Clades "a loose grouping," so both customs can exist. Story-0019 must speak for one pod, not for all Clades (0019 F4). |
| Status of dark matter | 0011:232-234 against `mechanics/MEMORY_PHYSICS.md:128-132` | The draft treats dark matter as an archive that nobody has proved. The mechanics document states it as fact, including that it "stores pre-sentient historical memory." Primary canon wins. What can be new is a readable sample (0011 F4). |
| Uncredited courier parts | 0019:148-170 and primary 0004:168 | No conflict. In story-0004 the lattice still uses Yenu's grandfather's throttle in "inner-ring couriers, although they do not call it by your name." Story-0019 gives the same grievance to another family. It supports the premise and needs no cross-reference. |
| Shared sentence, 0011 and 0022 | 0011:174 and primary 0022:335 | "the eye stopped receiving instruction" appears word for word in both. The draft yields (0011 F3). |
| Shared beats, 0011 and 0001 | 0011:511-514 and 0001:208-210; 0011:575 and 0001:173 | Oren waits for an ache and finds a clean, lighter place in his mind, which is Rell's closing beat. "Not wounded. It was elsewhere" follows Rell's "Not wounded—absent." The draft yields (0011 R1 and F11). |
| Shared sentence, 0019 and 0012 | 0019:137, primary 0012:742, draft 0010:944 | "That was not metaphor" appears in all three. The draft yields (0019 F6). |
| Shared climax, 0011 and 0015 | 0011:493-509 and primary 0015:868-887 | An assayer frees a wanted stone through a lock. Both use the line "The outer seal opened" (0011:502, 0015:879). The draft yields: R1 makes its release blind, which story-0015's is not, and F3 changes the line. |
| Shared beat, 0019 and 0010 | 0019:709-711 and draft 0010:716-718 | The room grows heavy, "Not dramatically," with no alarms. Cut it from story-0019 (0019 F13). |
| Near-identical surnames | 0019 Yaret Ivo-Senn, draft 0010 Sera Venn | Senn and Venn are one letter apart, and both stories are set in the Core. `docs/STYLE.md` section 16 advises against it. Author decision (section 8, question 4). |
| Mother's lesson about maps | 0011:259-260, 475 and draft 0016:542-545 | Both stories render away a mother's childhood lesson that a map is a promise. Author decision (section 8, question 1). |
| A name used as ballast | 0019:696-726, draft 0010:1040-1153, draft 0020:75, 800 | In all three, someone ties a truth to their own name in a record so that it is heavy enough to survive. Author decision (section 8, question 2). |

## 6. Per-story cards

### story-0011 — The Quiet Census

Current tier: draft / draft / metadata.status draft
Hard gates: PASS
Craft minimum: CAPPED at Hold (D = 2)
Depends on: primary canon only
Depended on by: none

What it establishes: Oren Vale, an Archivist field researcher, finds a shard in
the Remnant Seas that may hold pre-sentient memory. He refuses to give a relay
clerk its coordinates, renders away the childhood star lesson that lets him find
it, returns it to the Seas, and files a report with no location. The story also
adds portable rendering chips carried by every survey hull and an automatic
Consortium claim on high-value finds.

| Criterion | Score | Weight | Points | Evidence |
|-----------|-------|--------|--------|----------|
| A Metaphysical fidelity | 4 | 3 | 12 | Memory has weight throughout: the room grows heavier under the plate (0011:182), and the lock forgets which way it opens (0011:495-498). The cost is paid on the page and stays paid (0011:471-479). Deductions: the slate registers the chip as "voluntarily given" (0011:482), so a device certifies consent, which `docs/STYLE.md` section 12 prohibits; and "Not a burned anchor" (0011:223) treats a burn as leaving an object behind. |
| B Bible compliance | 5 | 3 | 15 | No locked character, Heliodrome, Lattice Gap, or anchor expenditure appears. |
| C Tonal fidelity | 4 | 2 | 8 | Restrained, with a spare exchange between Oren and the clerk (0011:369-415). Deduction: the narrator slips into epigram, as in "wait longer than conscience and call that virtue" (0011:309). |
| D Craft and structure | 2 | 2 | 4 | The rendering itself is concrete and good: "a sentence with its center removed" (0011:473). But the sacrifice does not protect the shard (R1), and the custody threat disappears without cause (R2). Section V then states the theme three times (0011:575, 590-594, 601-604), and the closing count is wrong (0011:596). |
| E Cross-canon coherence | 4 | 2 | 8 | Agrees with the Remnant Seas entry and the Consortium entry. Deductions: the dark-matter line (0011:232-234), and an "unnamed" first star that `characters/Oren_Vale.md:40` says he was taught to name. |
| F Repository hygiene | 3 | 1 | 3 | Schema, summaries, and `word_count` (3,085) are correct, and four of five beats have events. `cross_refs` omits the Drift Clades, named at 0011:224. The rendering chip and the claim rule exist only in prose. |
| G Canon value | 3 | 1 | 3 | A question that nobody owns is useful to later stories, and the claim stays open. Deduction: the climax is close to primary story-0015's, and lines repeat from stories 0001, 0015, and 0022. |
| **Total** | | | **53 / 70** | |

Recommendation: **Hold.** The band alone would say Promote after fixes.

Required before another review: R1, R2, and F1 to F13 in section 7.

Why D is 2 and not 3:

- **The sacrifice.** Oren gives up the route from the hull to the pocket where
  the shard was found (0011:353). He then releases the shard from the hull's own
  lock (0011:493-509), and he remembers doing so. The Orders are in contact with
  that hull. The assay he strips "of location" (0011:540) shows that the hull
  already held the position. The memory he destroys is not the one that would
  lead them back.
- **The opposition.** The clerk warns that "custody can compel recovery"
  (0011:409). Oren sends an evasive report, and "The red light vanished"
  (0011:555). Nobody answers him, and nothing follows.

A soft ending alone would be a 3. These two are about whether the climax matters
at all, and an editor would return the story for them.

Ledger rows that fail:

- **Clues and places.** The release point is not the route he renders, as above.
- **Places, the cup.** It goes out through the lock (0011:493, 504), but the
  table still holds four cups (0011:528).
- **Counts, the final tally.** "Four cups. Three fragments. One absence"
  (0011:596). By then the cups hold a crescent, some ash, and nothing twice, as
  the story says at 0011:528-529. In a story that opens by teaching a table to
  count, the closing count has to be right.
- **Counts, the crew.** They sleep "in shifts" (0011:149-150), yet nobody is
  awake and they all wake together (0011:577).
- **Names, the first star.** His mother teaches him "the star's name"
  (0011:258). Later it is an "unnamed point" (0011:356).
- **Statement against fact.** He calls the shard stable (0011:371), reports it
  "released to field after instability risk" (0011:531), and the narrator says
  "Not a lie" (0011:537). It is one.
- **Costs, the later proof.** The closing test is whether he can name the dead
  star, not the first star he lost, and it hedges: "Maybe it never had"
  (0011:584).
- **Leaks.** "This does not amend mechanics" (0011:546) is this repository's
  language, not Oren's.

House tics (`docs/STYLE.md`, section 15): 23 negation fragments by script, over
the limit in every scene, with seven in a row at 0011:222-225. At least four
negated definitions against a limit of one (0011:125, 136, 490, 575). Seven
closing aphorisms against a limit of one (0011:308, 384, 465, 561, 585, 590,
604). One "the way" simile, within the limit.

Nearest existing story: primary story-0015, *The Halix Aftermarket*. It matches
on premise (an accurate assay makes a stone wanted), opponent (institutional
claimants, the Consortium among them), and climactic act (release through a
lock). The final images are close, with each protagonist back at the bench after
the stone has gone. Only the cost clearly differs.

Contradictions found: the dark-matter line. The repetitions are in section 5.

Author decisions needed: the map lesson (question 1).

### story-0019 — The Miniaturist's Name

Current tier: draft / draft / metadata.status draft
Hard gates: PASS
Craft minimum: CAPPED at Promote after fixes (D = 3)
Depends on: primary canon only
Depended on by: none

What it establishes: Yaret Ivo-Senn, a Drift Clade miniaturist, finds her
family's drive part in a Consortium patent. The Core will correct the credit
only if she registers the family name permanently. She does. The patent now
cites the Ivo-Senn hand, the Consortium's own claim is stronger for it, and a
name meant to be put down can no longer be. The story adds the recognition
archive, lineage registration, and registry plates.

| Criterion | Score | Weight | Points | Evidence |
|-----------|-------|--------|--------|----------|
| A Metaphysical fidelity | 4 | 3 | 12 | Institutional memory has weight (`mechanics/MEMORY_PHYSICS.md:75-84`), and the story applies it exactly: each citation "thickened the claim" (0019:326-327). The cost cannot be undone (0019:434-438). Deductions: "She gave it only the work" (0019:685-686) is a memory given at no cost, where rendering always costs the donor; and the bench at home steadies before anything is registered (0019:523-525), with no reason given. |
| B Bible compliance | 5 | 3 | 15 | No locked character, Heliodrome, Lattice Gap, or anchor expenditure appears. |
| C Tonal fidelity | 3 | 2 | 6 | The register holds in the plate scene and in the mother's message. It slips where both speakers trade barbs: "It honors theft with good lighting" (0019:213), "That is a beautiful sentence for theft" and "It is an available sentence" (0019:459-461), "a knife out of a bandage" (0019:783). Story-0015 scored 3 on its first pass for the same fault. |
| D Craft and structure | 3 | 2 | 6 | Strong through section IV. The climax carries a real second reversal, because the correction makes the patent "harder to challenge on theft grounds" (0019:779). Sections V and VI then play one beat four times: someone uses her full name and she resists or gives in (0019:809-819, 842-852, 893-910, 954-963). The theme is stated at 0019:757-758, 871-880, 934-942, and 993-1001. The warning that her refusal "may weaken the claim" (0019:627) never costs her anything. |
| E Cross-canon coherence | 4 | 2 | 8 | Agrees with the Core and Consortium entries and with Yaret's invariants. Deduction: a custom given to all Drift Clades that primary story-0004 does not share, and "inheritance stone" (0019:304), a name already removed from the lexicon entry for light-bequest (`docs/reviews/STORY_0004_REVIEW_2026_10_28.md:261`). |
| F Repository hygiene | 2 | 1 | 2 | Four omissions. The timeline puts the correction a shift later than the prose does (0019:46, 48, 86). `word_count` is 5,300 against 5,251. `cross_refs` omits Halix (0019:144, 287, 332) and the Archivist Orders (0019:298). Lineage registration exists only in prose. |
| G Canon value | 4 | 1 | 4 | Credit that also works as a claim on the family is a durable conflict, and it builds on a grievance primary story-0004 left open. Deduction: a sentence repeated from story-0012, and a device shared with two other drafts. |
| **Total** | | | **53 / 70** | |

Recommendation: **Promote after fixes**

Required fixes before promotion: F1 to F15 in section 7. All are wording,
trimming, or metadata. No scene is added, removed, or reordered, and no outcome
changes.

Ledger rows that fail:

- **Dates, the correction.** Yaret asks for one shift (0019:470), comes back,
  and registers and wins in one continuous scene. The docent is from "the
  previous shift" (0019:838). The frontmatter puts the correction at `T0+2
  shifts`.
- **Dates, the second reply.** The first reply took most of a shift because
  clade messages are slow (0019:490-491, 516). The second, about events the
  registration caused, arrives while she waits for a shuttle the same day
  (0019:912).
- **Counts, the clerk's options.** He names two clean options, a footnote and a
  registration (0019:380-390). She asks for "the dirty one," and he describes
  registration again (0019:394-401). The next offer is then "a third route."
- **Counts, the evidence.** She lists three service logs and two failures
  (0019:287-288). Her file shows one repair log and no failures (0019:332).
- **Leaks.** "Stable-faction engineers" (0019:182) uses the repository's word for
  a polity. "No breakthrough lived in the case" (0019:502) and "the Consortium's
  centralizing work" (0019:872) echo the continuity notes in the frontmatter.
- **Speech.** "Yaret Ivo-Senn, then." (0019:905) opens the gate, so she says it
  aloud, but it has no quotation marks.

Rows that reconcile: the three coils in every scene, the four generations of
hands, the terraces and tiers, and the notch learned at eleven and mastered at
fifteen.

House tics: 28 negation fragments by script, 11 of them in section IV against a
limit of one per scene (0019:579, 619, 649, 711, 724, 736). Nine negated
definitions against a limit of one (0019:137, 181, 196, 514, 652, 736, 757, 941,
978). At least eight closing aphorisms against a limit of one (0019:373, 474,
554, 559, 757, 941, 996, 1000). One "the way" simile, within the limit.

Nearest existing story: draft story-0010, *The Error That Remembered Itself*. It
matches on premise (a truth too light for the Core's records), opponent (that
record system and a reasonable official), and climactic act (binding the truth
to her own name). The cost runs the other way: Sera's name thins, Yaret's sets.
Three of five. Among primary stories the nearest is story-0017, also three of
five, on premise, opponent, and a corrected entry.

Contradictions found: the naming custom, listed in section 5.

Author decisions needed: the name-as-ballast device (question 2), the scope of
the custom (question 3), and the surname (question 4).

## 7. Fix list by story

All replacement text was proposed, not applied, at the time of review; see the
update at the top for what has landed since. Each quoted passage was checked
against the manuscript at `1da08b9`. "Cut" means delete the passage and close
the gap.

### story-0011

The story is on Hold, so these are a revision brief. R1 and R2 are the reason
for the Hold. The sample text shows the smallest repair that keeps the present
scene order.

**R1. Make the sacrifice the thing that hides the shard.** `0011:346-350,
493-514, 540`

He renders first and releases second, and that order is an advantage. The scar
field has coordinates (0011:319), but the pocket inside it moves. If only a
person's memory can lead back to the pocket, then giving up his first star costs
him his bearings, and he lets the shard go blind. That is a stronger idea than
the one on the page, and story-0015 does not have it.

- Current: "Nothing stayed exactly findable unless someone made a memory of
  where it had been." (0011:348-349)
  Sample: "The hull could log the field. It could not log the pocket, which by
  the next hour would lie somewhere else in the folds. To find it twice, someone
  had to have made a memory of the way in." The next line, "Oren had made one,"
  still follows.
- Current: "Oren waited for the ache of regret. / What came instead was lighter
  and worse: a clean place in his mind where the first star had been."
  (0011:511-514)
  Sample: "He would remember opening the lock. He could not have said which way
  it faced."
- Current: "He attached the first assay, stripped of location." (0011:540)
  Sample: "He attached the first assay, stripped of location. The hull's log
  would give them the field. It would not give them the pocket."

**R2. Let the custody claim leave a mark.** `0011:555`

- Current: "The red light vanished. The white went dark after it."
- Sample: "The white light went dark. The red one did not."

The Orders still want him at the end, and no penalty has to be invented.
`characters/Oren_Vale.md:45` already leaves that room.

**F1. Bring the cup back.** `0011:504, 516`

- Current: "The cup turned over into the dark."
  Proposed: "The lock arm turned the cup over into the dark."
- Current: "He closed the lock."
  Proposed: "He closed the lock and took back the empty cup."

**F2. Correct the closing count.** `0011:596-597`

- Current: "Four cups. Three fragments. One absence entered accurately enough to
  trouble anyone who read carefully."
- Proposed: "Four cups. Two fragments. Two absences, one of them entered
  accurately enough to trouble anyone who read carefully."

**F3. Replace the sentences shared with stories 0022 and 0015.** `0011:173-174,
502`

- Current: "Not black, then. Not exactly. It was a place where the eye stopped
  receiving instruction."
- Proposed: "It was not quite black. When he looked straight at it he lost the
  edge, then the color, and had to find the rim of the cup again to find the
  strip."
- Current: "The outer seal opened."
  Proposed: "The outer seal gave."

**F4. Agree with the mechanics on dark matter.** `0011:233-234`

- Current: "the proof that dark matter was an archive and not merely a
  pressure."
- Proposed: "the one piece of dark matter that would finally read as the archive
  the Orders taught it was."

**F5. Stop the slate certifying consent, and cut the repeat.** `0011:481-484`

- Current: "the rendered chip registered as personal memory, low-mass, stable,
  voluntarily given. The coordinate cluster did not appear as coordinates. It
  had never been coordinates in him. It had been a remembered way of finding."
- Proposed: "the rendered chip registered as personal memory, low-mass, stable.
  His signature stood for consent. Nothing in the entry said it had been a way
  of finding anything."

**F6. Keep the first star named.** `0011:356-357`

- Current: "The angle of the dead star against the unnamed point that, in his
  childhood, had been the first star he could find without help."
- Proposed: "The angle of the dead star against the first star he had ever found
  without help."

**F7. Remove repository language.** `0011:546`

- Current: "This does not amend mechanics."
- Proposed: cut.

**F8. Take the false reason out of the report.** `0011:531`

- Current: "released to field after instability risk."
- Proposed: "released to field on researcher's judgment."

**F9. Shorten the exclusions and drop the burned anchor.** `0011:222-225`

- Current: from "He ran the usual exclusions. Not personal." to "trusted the dark
  to keep."
- Proposed: "He ran the usual exclusions: personal, civic, ancestral, mixed
  composite, broken drive-stone, even the little funerary lights the Drift Clades
  sometimes released into weak gravity and trusted the dark to keep. None fit."

**F10. Put the whole crew to sleep.** `0011:149-150`

- Current: "The rest of the crew slept in shifts behind two sealed doors"
- Proposed: "The rest of the crew slept behind two sealed doors"

**F11. Trim the explaining.**

| Lines | Current | Proposed |
|-------|---------|----------|
| 308-309 | "The lights remained. They had all the patience of institutions, which was to say they could wait longer than conscience and call that virtue." | "The lights remained." |
| 446-447 | "Not the shard. Not the theory. Not the words \*pre-sentient\*. Those he intended to keep, because someone should remember the question had existed." | "He kept back the shard, the theory, and the words \*pre-sentient\*. Someone should remember the question had existed." |
| 490-491 | "Not brighter. Not grateful. He was glad of that. Gratitude would have been a claim." | "He would not have called it gratitude, and was glad of that." |
| 537-538 | "Not a lie. Not the whole truth. The kind of record institutions hated most because it could not be used efficiently." | "It was true, and no one could use it." Depends on F8. |
| 561 | "Everything was always pending." | Cut. |
| 575 | "There could be no undoing. The memory was not wounded. It was elsewhere." | Cut. |
| 584-586 | From "The dead star beyond the scar field" to "still a kind of weight." | "He looked for a star to start from, as he did every watch. He knew there had been a first one. He could not find where to begin." |
| 590-594 | From "There were questions the Orders would preserve by owning." to "preserved by being difficult to find." | Cut. |
| 601-604 | From "Outside, in the memory-scar tissue" to "That would have to be enough." | Cut. |

The story then ends on the corrected count and "Oren drank his tea." The last
count answers the first line, and the reader works out what the second absence
is.

**F12. Complete `cross_refs`.** `0011:18-20`

- Current: `cross_refs.factions` lists `fact-0002` and `fact-0003`.
- Proposed: add `fact-0004`. Leave `references` alone; a passing mention is not
  a causal prerequisite.

**F13. Give the rendering chip a home outside the prose.**
`data/lexicon/terms.yaml`, under `terms:`. Take the ID from
`node scripts/ids_next.js --type term`; it returned `term-0035` at this commit.

```yaml
  - id: term-0035
    term: Rendering Chip
    definition: A blank reliquary carrier, about the size of a tooth, that lets a trained person render one of their own low-mass personal memories in the field without a tuner's bench. The rendered memory leaves the donor permanently. An unassayed, untuned chip is not a substitute for a tuned memory stone in a drive.
    category: Technology
    related_terms:
      - term-0014  # Memory Stone
      - term-0016  # Personal Memory
    first_appearance: The Quiet Census
    canonical_source: stories/short_story/the_quiet_census/manuscript.md
    status: draft
```

The last sentence of the definition matters. In primary story-0021 a stone for
a cutter needs a tuner, an assay, and a bench. Without that limit, a drawer of
chips on every hull would make that story's cost look avoidable. The
Consortium's automatic claim (0011:297-300) can stay an unnamed procedure.

### story-0019

**F1. Match the timeline to the prose.** `0019:46, 48, 86`

- Lines 46 and 86. Current: `T0+2 shifts`. Proposed: `T0+1 shift+1h`.
- Line 48. Current: `T0+2 shifts+1h`. Proposed: `T0+2 shifts`.

With F2 below, the stated duration of two Core shifts is then correct.

**F2. Give the second reply time to arrive.** `0019:912`

- Current: "Her pod's second reply arrived while she waited for the outbound
  shuttle."
- Proposed: "The outbound shuttle was most of a shift late. Her pod's second
  reply arrived while she waited for it."

**F3. Mark the speech.** `0019:905`

- Current: `Yaret Ivo-Senn, then.`
- Proposed: `"Yaret Ivo-Senn, then."`

**F4. Speak for one pod.** `0019:238, 518-519, 613, 649`

- Current: "Drift Clade names were not built for Core rooms."
  Proposed: "Ivo-Senn names were not built for Core rooms."
- Current: "Drift Clade elders avoided image when the room receiving it belonged
  to another power."
  Proposed: "The pod's elders avoided image when the room receiving it belonged
  to another power."
- Current: "No one claims a clade line forever."
  Proposed: "No one in my pod claims a line forever."
- Current: "In clade speech, Ivo-Senn was two obligations leaning together."
  Proposed: "In her pod's speech, Ivo-Senn was two obligations leaning
  together."

This text assumes the author picks the single-pod option in question 3.

**F5. Use the lexicon term.** `0019:304`

- Current: "It is not an inheritance stone."
- Proposed: "It is not a light-bequest."

**F6. Cut the sentence shared with story-0012.** `0019:137`

- Current: "That was not metaphor. She was Drift Clade,"
- Proposed: "She was Drift Clade,"

**F7. Remove repository language.** `0019:182, 502-503`

- Current: "Stable-faction engineers smoothed everything."
  Proposed: "Core engineers smoothed everything."
- Current: "No breakthrough lived in the case. Nothing the galaxy had not already
  used. That was the insult."
  Proposed: "The galaxy already used everything in the case. That was the
  insult."

The third leak (0019:872) goes with the cut at 869-880 in F13.

**F8. Straighten out the clerk's options.** `0019:394`

- Current: "Say the dirty one," Yaret said.
- Proposed: "Then say how the registration works," Yaret said.

The clerk's next speech answers that question as it stands, and the later "third
route" then counts correctly.

**F9. Match the file to the list.** `0019:332`

- Current: "A repair log from an outer sleeve courier."
- Proposed: "Three service logs from outer sleeve couriers. Two failure
  reports."

**F10. Let the plate read without taking.** `0019:684-686`

- Current: "She did not give the Core her mother's voice. She did not give it the
  pod's galley or the names of dead apprentices. She gave it only the work as
  work had touched her."
- Proposed: "She kept back her mother's voice, and the pod's galley, and the
  names of dead apprentices. She let it read only the work as work had touched
  her."

**F11. Make her refusal cost something.** `0019:801-802`

- Current: "Of course it was. The Core loved hierarchy as much as it loved
  preservation."
- Proposed: "The registry had wanted contributors, and she had refused it any."

The line in the display is now smaller because she would not trade her dead for
weight, which pays off the clerk's warning at 0019:627.

**F12. Let one speaker want something.** `0019:459-463`

- Current: "That is a beautiful sentence for theft." / His mouth tightened. "It
  is an available sentence." / "Not to me."
- Proposed: "Then write that she made it and I learned it." / "She would have to
  be registered. By name." / "No."

This replaces a trade of lines with a real offer and a real refusal. It also
sets up the registry scene, where she will not give the Core the names of her
dead (0019:619-629).

**F13. Trim the explaining and the repeated beat.** These cuts address the
craft score.

| Lines | Current | Proposed |
|-------|---------|----------|
| 196 | "Yaret laughed once. It was not amusement. It was breath leaving a struck place." | "Yaret laughed once, as if someone had struck her below the ribs." |
| 373-374 | "Belief without correction was a chair offered beside a locked door." | Cut. |
| 392 | "Drift Clade people distrusted clean options. Cleanliness hid the cut." | Cut. |
| 514 | "Not a memory stone. Not a reliquary. Just work, remembered by hands." | "It was only work, remembered by hands." |
| 579 | "Not the same desk. Not the same room." | Cut. |
| 711 | "Not dramatically. No alarms. No shining." | Cut. |
| 726 | "Not painful. Worse: accurate." | Cut. |
| 736-737 | "Not loudly. It was not a reliquary. It did not sing. It simply held its shape under attention." | "It held its shape under attention." |
| 757-758 | "That was the part she had known and still hoped against. Corrected records did not weigh less. They weighed differently." | Cut. |
| 828-832 | From "Yaret wanted to say, \*That is the point.\*" to "She said nothing." | "Yaret said nothing." |
| 856-860 | From "Resolved. A Core word." to "He had no training for that. He gave" | "She did not answer. He gave" |
| 869-880 | From "There was justice in seeing that." to "Only that much." | Cut. The scene ends on "INTENTIONAL ASYMMETRY, IVO-SENN HAND." |
| 909-910 | "She disliked how easy the admission became once she gave the Core what it had already decided she was." | Cut. |
| 927-942 | From "Then the ache followed." to "another pressure placed on the same bone." | Cut. |
| 958-961 | From "Instead she paused." to "a weight he had not built and could not lift." | Cut. |
| 967-1001 | From "The cabin was narrow" to "if anyone smoothed it clean." | Cut. |

The story then ends:

> "Safe transit, Ms. Ivo-Senn."
>
> Yaret almost corrected him.
>
> "Safe transit," she said.
>
> She stepped into the shuttle.

She has pushed back on that name with the clerk, the docent, and the gate. The
time she lets it stand is the irreversible change, and it needs no gloss. The
nail-and-wall image in the cut passage already belongs to her mother
(0019:536-537), where it is stronger.

**F14. Complete the frontmatter.** `0019:13-23, 108`

- Add `loc-0013` to `cross_refs.locations` and `fact-0002` to
  `cross_refs.factions`. Leave `references` alone.
- Set `word_count` from the text after the other fixes land.

**F15. Give lineage registration a home outside the prose.**
`data/lexicon/terms.yaml`, under `terms:`. Take the ID from
`node scripts/ids_next.js --type term` when the entry is added; if this story
lands first, that is `term-0035`.

```yaml
  - id: term-0035
    term: Lineage Registration
    definition: A Consortium procedure in the Mnemosyne Lattice Core that enters a family or working line as a durable claimant, so its evidence can be weighed against an existing patent or record. It requires a living bearer and spoken consent. A registered line can receive credit, licensing, liability, and summons. It can be deprecated but not released.
    category: Mechanics
    related_terms:
      - term-0005  # Coherence
      - term-0030  # Memory Density
    first_appearance: The Miniaturist's Name
    canonical_source: stories/short_story/the_miniaturists_name/manuscript.md
    status: draft
```

### Effect of the fixes

The prose fixes, with the R1 and R2 sample text, were applied to scratch copies
outside the repository and the tics counted again.

| Story | Words before | Words after | Negation fragments before | After |
|-------|--------------|-------------|---------------------------|-------|
| story-0011 | 3,085 | 2,978 | 23 | 8 |
| story-0019 | 5,251 | 4,635 | 28 | 12 |

These counts do not raise the craft score by themselves. D has to be scored
again from the revised manuscripts.

### At promotion, not before

- `characters/Oren_Vale.md` and `characters/Yaret_Ivo-Senn.md` are
  `speculative`. Each needs a claim-by-claim review after its story is approved.
  Two of Oren's claims have no support in the prose: his species (line 37) and
  his guilt over incomplete reporting (line 75). Yaret's file still speaks of
  "Drift Clade impermanence" in its watchlist, which is wider than the single-pod
  custom the author chose.
- `atlas/Halix_Exchange.md:148` and `docs/STORY_OPPORTUNITIES.md:35, 92` call
  these stories drafts and would need rewording.
- `atlas/Remnant_Seas.md:23` and `atlas/Mnemosyne_Lattice_Core.md:24` list no
  stories in `cross_refs`. The Halix entry lists its own, so these two should
  follow it.

## 8. Author decisions

1. **Which story keeps the mother's lesson that a map is a promise?** *Settled
   December 22, 2026: story-0011, by its promotion.*
   - *Story-0011 keeps it (recommended).* The line is what the rendering damages:
     he still has "A map is only a promise to return carefully" and no longer
     knows where to return (0011:475-479). Story-0016 would need a different
     memory at 0016:542-545, a small change because Nessa's lesson already has
     the doors, the pipe, and the mural.
   - *Story-0016 keeps it.* Story-0011 loses the strongest line in its climax and
     needs a new one.
   - *Both keep it.* Two characters lose nearly the same memory to nearly the
     same act, and readers of the anthology will notice.
2. **Which story owns the act of tying a truth to your own name so a record will
   hold it?** Drafts 0010, 0019, and 0020 all turn on it.
   - *Story-0019 owns it (recommended).* It is the only one where the added
     weight is itself the injury. Promoting it means 0010 and 0020 would need a
     different climactic act before they could be promoted.
   - *Allow it as a recurring practice.* It then belongs in lore, and each story
     has to show a different consequence.
3. **How widely does the custom of temporary names apply?**
   - *One pod (recommended).* The four edits in F4 are enough, and story-0004 is
     untouched.
   - *All Drift Clades.* `factions/Drift_Clades.md` and
     `lore/POLITIES_AND_FACTIONS.md` would need new text, and primary story-0004
     would need an explanation for Yenu's lifelong family name.
4. **Do Ivo-Senn and Sera Venn both keep their names?**
   - *Rename Venn (recommended).* Story-0010 needs revision before any promotion
     in any case, and Ivo-Senn is the subject of story-0019.
   - *Keep both.* It costs nothing now, and two Core stories have near-identical
     surnames.

## 9. Method note

- The first reader read both manuscripts in full with their entity files, and
  fixed story-0011's scores in writing before opening story-0019. D was scored
  before each total was added.
- **Bias, and a second reader.** The first reader had already recommended both
  drafts in [the December 2026 repository review](../REPOSITORY_REVIEW_2026_12_22.md).
  To offset that, a second agent scored both stories from the same contract
  without seeing those opinions or this report. It is the same kind of reader,
  not a human one, so agreement between the two is weaker evidence than it looks.
  It was also not fully blind: `docs/STYLE.md` section 15, which the contract
  requires, quotes lines from story-0019 as examples of house tics. It did not
  run the validation scripts.

| Story | Reader | A | B | C | D | E | F | G | Total | Recommendation |
|-------|--------|---|---|---|---|---|---|---|-------|----------------|
| story-0011 | First | 4 | 5 | 4 | 3 | 4 | 3 | 4 | 56 | Promote after fixes |
| story-0011 | Second | 4 | 5 | 4 | 2 | 4 | 3 | 2 | 52 | Hold |
| story-0011 | **Final** | 4 | 5 | 4 | **2** | 4 | 3 | **3** | **53** | **Hold** |
| story-0019 | First | 4 | 5 | 3 | 3 | 4 | 2 | 4 | 53 | Promote after fixes |
| story-0019 | Second | 4 | 5 | 3 | 3 | 4 | 3 | 3 | 53 | Promote after fixes |
| story-0019 | **Final** | 4 | 5 | 3 | 3 | 4 | 2 | 4 | **53** | **Promote after fixes** |

- **Why story-0011's craft score moved.** The first reader had found the gap in
  the sacrifice but treated it as a two-sentence fix, and had seen the custody
  claim vanish without counting it. The second reader's evidence held up when
  checked against the text, including the stripped location at 0011:540 and the
  false reason at 0011:531, which the first reader had missed. The score changed
  on that evidence, not to clear or miss the minimum. This is the least certain
  score in the report. A reader who takes the release as symbolic could give a 3.
- **Other differences.** Story-0011's canon value moved from 4 to 3, because the
  second reader showed it closer to story-0015 than the first had allowed. For
  story-0019 the first reader's F and G stand: the correction's wrong
  timestamp is a metadata error the second reader did not list, and the grievance picked up from
  story-0004 is a gain for canon.
- **What would settle it.** If the author accepts the R1 and R2 sample text as
  enough, the revision is fewer than a dozen sentences, and a new review can test
  it.
- **Not checked.** Neither reader reread every other draft in full, so a closer
  neighbor than the ones named is possible.

## 10. Rescore of story-0019 after F1 to F15

Text scored: commit `bcb2d04`, 4,635 words. In this section `0019:n` means a line
in that version.

| Criterion | Before fixes | Rescore | Points | Evidence for the rescore |
|-----------|--------------|---------|--------|--------------------------|
| A Metaphysical fidelity | 4 | 4 | 12 | Institutional weight follows `mechanics/MEMORY_PHYSICS.md:75-84`, and the cost is paid on the page (0019:708-724) and still felt later (0019:864-880). Deduction: the distant bench steadies at once (0019:521-523), which no mechanics text covers. |
| B Bible compliance | 5 | 5 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 3 | 4 | 8 | A physical sign in every scene. Deduction: pointed retorts remain (0019:215, 353, 778). |
| D Craft and structure | 3 | 3 | 6 | See below. |
| E Cross-canon coherence | 4 | 5 | 10 | No contradiction left with primary canon. |
| F Repository hygiene | 2 | 4 | 4 | `word_count` and summaries are right. Three timestamps are still early. |
| G Canon value | 4 | 4 | 4 | Lineage Registration is documented and usable by later stories. |
| **Total** | **53** | **59 / 70** | | |

Hard gates: PASS
Craft minimum: CAPPED at Promote after fixes (D = 3)
Recommendation: **Promote after fixes.** The band and the cap agree.

**Why D is still 3.** The first round fixed the ending. The reader found no slack
scene and no soft ending, and called this a high 3. What remains is the third
thing the rubric names, a repeated habit of explaining what the prose already
showed, in five of the six scenes. For example, 0019:327-336 shows a heavy patent
beside a thin file, and 0019:340 then says "It was too heavy." Four separate
lines also rate the clerk's decency (0019:467, 588, 693, 782).

**Ledger errors both earlier readers missed.**

- **Objects.** Yaret lifts her hand from the seal (0019:226), then "took her hand
  away from the seal" (0019:257).
- **Counts.** "One sentence" introduces two sentences (0019:485-487).
- **Dates.** F1 in section 7 was incomplete. The clerk refuses her at `T0+3h`, and
  she spends a full shift after that, so registration cannot fall at `T0+1
  shift`. Every later time moves with it.

### Second-round fixes

All are wording, trimming, or metadata. They were proposals when this section was
written and have since been applied. Each passage was checked against the
manuscript at `bcb2d04`. On a scratch copy they take the
story from 4,635 to 4,376 words and from 12 negation fragments to 5, with no
scene over the limit of one except scene I, which keeps three.

**S1. Correct the ledger errors.** Required.

| Line | Current | Proposed |
|------|---------|----------|
| 257 | "She took her hand away from the seal and went looking for the stairs." | "She shifted the tool case on her shoulder and went looking for the stairs." |
| 485 | "she sent only the patent projection and one sentence." | "she sent only the patent projection and two sentences." |
| 39 | "Two Core shifts, from patent discovery" | "A little over two Core shifts, from patent discovery" |
| 46, 75 | `T0+1 shift` | `T0+1 shift+3h` |
| 48, 88 | `T0+1 shift+1h` | `T0+1 shift+4h` |
| 50 | `T0+2 shifts` | `T0+2 shifts+3h` |

**S2. Cut the explaining.** These are the edits that could bring D to 4.

| Lines | Current | Proposed |
|-------|---------|----------|
| 340 | "The patent did not need to argue. It was too heavy." | Cut. |
| 357-358 | "The corrected name landed again: Ms. The hyphen. The presumption that a name could be owned by civility." | "The corrected name landed again, with a title in front of it." |
| 439 | "There it was. A simple sentence with a large door behind it." | Cut. |
| 441-444 | From "If she registered the name, Ivo-Senn would no longer" to "more than their hands could choose." | "If she registered the name, it would persist after the living line wanted to put it down. The children who learned at the old bench would inherit more than their hands could choose." |
| 467 | "He was decent enough for that." | Cut. |
| 473 | "Of course it would. The Core was very good at remaining." | Cut. The scene ends on "The patent will remain." |
| 553-554 | From "At home, a name could be tried on" to "It also blocked doors." | Cut. |
| 558-559 | "A name could be a nail. It could also be a wedge in a closing seam." | Cut. |
| 567 | "The Core liked refusals. They made good evidence later." | Cut. |
| 588 | "That was almost kind. Yaret disliked needing kindness from him." | Cut. |
| 616 | "The sentence entered the room and stayed." | Cut. |
| 619-620 | "No names beyond the line. No private dead for the Core to turn into handles." | "She gave no names beyond the line." |
| 650-651 | "Joined, they meant the people currently answerable for this work. Not blood exactly. Not property. A promise with an exit." | "Joined, they meant the people currently answerable for this work, a promise with an exit." |
| 653 | "The Core was waiting to remove the exit." | Cut. |
| 697 | "She thought of her mother's sentence. A fixed name is a nail." | Cut. |
| 699 | "She thought of future apprentices paying licensing fees to repair their own inheritance." | Cut. |
| 782 | "It was the first answer from him she wholly trusted." | Cut. The scene ends on "Yes," he said. |
| 807 | "No travel status. No temporary holder. No current-use name." | "The lines for travel status and temporary holder were gone." |
| 811-813 | From "He had learned her from the room." to "his mind had obeyed." | "A minute ago she had been a stranger." |
| 829-830 | "Properly. Officially. With the small caution given to people whose names had acquired institutional density." | Cut. |
| 842 | "He nodded, but the room did not. The room had learned the formal version and preferred it." | "He nodded." |

The reader also proposed cutting "She thought of release" (0019:703). It is kept
here. With the other two thoughts gone, it is the only line that puts the price
beside the reason at the moment she consents.

**S3. Small corrections.** Optional.

| Line | Current | Proposed |
|------|---------|----------|
| 247 | "The gallery wanted a permanent answer." | Cut. |
| 270-271 | "Core bodies aged through density more than years." | Cut. No source supports it. |
| 734 | "The mother's coil" | "Her mother's coil" |
| 786 | "The public gallery updated before Yaret reached the stairs." | "The public gallery had updated before Yaret got back to it." |
| 866 | "recognition plate" | "registry plate" |
| 882 | "second reply" | "second message" |

`word_count` was updated to match when these landed.

**Independence of this reader.** The reader was told not to open this report, the
repository review, or the git history, and reported opening none of them. It was
not fully blind. It could see from its session context that fixes had been
applied and that promotion was wanted. It said so, and scored below the minimum
anyway. It named D as its least certain score, and the one that decides the
outcome: at D = 4 the total would be 61.

## 11. Second rescore and promotion of story-0019

**Authorization.** The author approved applying the second-round fixes, a rescore
by a new reader, and promotion if D reached 4.

**Text scored and promoted:** commit `8f78624`, 4,376 words. The body is
byte-identical in the promoted file. SHA-256 of the text after the frontmatter:

```text
4526433589c6087951a09ce53e85afd4876dc7657e60f9cc7eedb7f6993b0639
```

| Criterion | First review | After round 1 | After round 2 | Points | Evidence for the final score |
|-----------|--------------|---------------|---------------|--------|------------------------------|
| A Metaphysical fidelity | 4 | 4 | 4 | 12 | Record weight traces to `mechanics/MEMORY_PHYSICS.md:77, 84`. Deduction: the distant bench reacts before word arrives (0019:510-511). |
| B Bible compliance | 5 | 5 | 5 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 3 | 4 | 4 | 8 | Restrained, with a physical sign in every scene. Deduction: three quips (0019:215, 348, 752). |
| D Craft and structure | 3 | 3 | 4 | 8 | See below. |
| E Cross-canon coherence | 4 | 5 | 5 | 10 | No contradiction and no story prerequisite. |
| F Repository hygiene | 2 | 4 | 4 | 4 | `word_count` is exact. The departure has no event. |
| G Canon value | 4 | 4 | 4 | 4 | First primary story set in the Core. |
| **Total** | **53** | **59** | **61 / 70** | | |

In this section `0019:n` means a line in that version.

Hard gates: PASS
Craft minimum: MET (D = 4)
Recommendation: **Promote**

**Why D is 4.** No slack scene and no soft ending. The ending moves: she refuses
the title from the docent (0019:803), gives in to the gate (0019:847), then lets
the attendant's use stand (0019:878-880). The reader counted about five lines
that still explain (0019:417, 433, 648-649, 666, 783) and read them as isolated.

**How firm this is.** Not very. The total clears the band by one point, and the
reader called D the closest call. Someone who saw those lines as a habit would
give 3, and the total would be 59. Each score in the table is for a different
version of the text; no version was scored again in search of a better number.
This reader could also see that promotion was wanted, and said it set that aside.

### What the promotion changed

- Manuscript: the tier and status fields, `retrieval_role`, the tier of its four
  events, and `metadata.modified`. The original frontmatter formatting was kept
  after confirming that its parsed values match the promotion tool's output.
- The four events stay local. No other story refers to them, so none was added to
  `data/timeline/events.yaml`.
- `stories/README.md`, `docs/STORY_OPPORTUNITIES.md`,
  `docs/EDITORIAL_REVISION_PLAN.md`, and `atlas/Halix_Exchange.md` no longer call
  the story a draft. The Halix entry still approves no added services.

### What it did not change

- `char-0024` Yaret Ivo-Senn stays `speculative` and `term-0035` Lineage
  Registration stays `draft`. Each needs separate approval under
  `docs/governance/source_first_approvals.md`. The profile is now listed in
  `docs/governance/provisional_profiles.md`.
- No mechanics, lore, faction, or map file changed. The naming custom belongs to
  one pod.
- Section 8, question 2 is still the author's to settle. With story-0019 now
  locked, drafts 0010 and 0020 share its climactic act with a primary story.

### Optional wording, not applied

None is required. The promoted text is the scored text, so these were left out.
Any of them would now be an edit to primary canon and needs the author's
approval.

| Lines | Current | Proposed |
|-------|---------|----------|
| 417 | "Not everything needed to stay." | Cut. |
| 530 | "choose it as yourself. Not as our apology. Not as our rescue." | "choose it as yourself, not as our apology or our rescue." |
| 542-543 | "expensive enough that clade repairs became infringement if" | "and where a clade repair became infringement if" |
| 572 | "It was the size of both her hands, thin as a page," | "It was as long as her forearm, thin as a page," |
| 648-649 | "Perhaps he knew there was no clean apology for making the wound procedural." | Cut. |
| 666, 668 | "That surprised her." / "The clerk saw the surprise." | Cut the first. "The clerk saw her surprise." |
| 744-745 | "He closed the plate. The name remained faintly visible under the surface, as if the fiber had bruised around it." | "The plate went dark. The name remained faintly visible under its surface, as if the black had bruised around it." |
| 760-762 | "She had not meant to return there. Her feet did it, or the Core did, routing her through the fourth terrace with" | "She had meant to go straight to transit. The lift let her out on the fourth terrace instead, with" |
| 783 | "A minute ago she had been a stranger." | Cut. |

Three have a small logic problem behind them: a plate the size of two hands holds
three coils and both her palms (0019:572, 655), a plate as thin as a page is
"closed" (0019:744), and her return to the gallery has no motive (0019:760).

## 12. Revision of story-0011

The author approved revising the story from the brief in section 7. The prose goes
from 3,085 to 3,049 words. No scene is added, removed, or reordered. The outcome
changes in one respect: the custody claim now stays open at the end.

### Where the revision departs from the brief

**R1 needed more than the sample text.** The sample makes the pocket move, so that
only Oren's memory can lead back to it. Two gaps were left.

- *Nothing sent the shard back to the pocket.* He gives up the way to a place the
  shard is no longer in. Scene II already had the answer: the shard shifts to
  point at the scar tissue. Scene III now uses it. "Released, it would find its way
  back there, and he would know where to look." This is his inference, and the
  continuity notes say so.
- *Nothing required the star.* The lesson went because it happened to be attached.
  Now he finds the star "at the start of every watch" in scene I, and gives it up
  in scene IV "because with that left to him he could work out the rest."

**R2 goes past the sample text.** A light that stays red is a mark with no
consequence. The clerk already warned that custody could compel recovery, so that
line now adds that Oren would be ordered to guide the cell in. In scene V the order
arrives, and he acknowledges it. The Orders are coming, and they have named as
guide the one person who can no longer find the way. No penalty is invented, and
`characters/Oren_Vale.md` still holds.

**Smaller departures.**

| Item | Brief | Applied |
|------|-------|---------|
| F6 | "the first star he had ever found without help" | "the first star he had ever learned," because his mother teaches it to him in scene II |
| F11, line 537 | "It was true, and no one could use it." | Applied. The report also marks both of its cuts, so that the sentence holds. |
| F13 | `term-0035` | `term-0036`; story-0019 took the earlier ID |

### Changes the brief did not list

All of these answer a fault the review counted, or a slip found while tracing the
revised text.

- **Negation fragments and negated definitions.** Rephrased in every scene. By
  script, fragments fall from 23 to 2, at most one in any scene.
- **Aphorisms.** Cut "Resenting clerks was a waste of gravity," "A chapel for
  custody," "Starved of shame," "That was the mercy and the terror of the place,"
  and "Then it understood emptiness."
- **The mother's first maxim.** "Make the body small and accurate" becomes
  something she did: she put a cup in his hands before a hard question and made
  him finish it. That leaves the map as her one saying, and gives the last line
  something to answer.
- **A physical trace instead of a coined term.** "Kin pressure" becomes a slight
  settling of dark matter around the cup.
- **A fact he could not know.** The band is no longer cold "in the same intimate
  way" as a pilot's ring. He is not a pilot.
- **Frontmatter.** The report now has an event, `event-story-0011-005`. Summaries
  no longer say the memory held coordinates, because the prose says it did not.

### Still open

- Section 8, question 1. This story keeps the mother's lesson about maps, as it
  did before. Draft story-0016 is untouched.
- `docs/STYLE.md` section 16. The story still ends at the bench with the record
  made, which is the anthology's most repeated shape. What now differs is that the
  record is not the end of the matter.
- The craft score, which had to come from a new reader. Section 13 has it.

## 13. Rescore of story-0011 after the revision

Text scored: commit `4f0133b`, 3,049 words. In this section `0011:n` means a line in
that version.

| Criterion | Before | Rescore | Points | Evidence for the rescore |
|-----------|--------|---------|--------|--------------------------|
| A Metaphysical fidelity | 4 | 4 | 12 | The cost is paid on the page and never reversed (0011:473-488, 585-586). Deduction: the shard's return is inferred from one shift but stated flatly (0011:374-375), and the moving pocket has a rule with no reason (0011:360-361). |
| B Bible compliance | 5 | 5 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 4 | 4 | 8 | The refusal is restrained (0011:384-432). Deduction: whimsy near the climax (0011:502, 556-557), and doctrine explained at the moment of consent (0011:470-471). |
| D Craft and structure | 2 | 4 | 8 | See below. |
| E Cross-canon coherence | 4 | 5 | 10 | No contradiction and no story prerequisite. |
| F Repository hygiene | 3 | 4 | 4 | Events match the chronology. Deduction: `summary_200` says the shard "sings," and the prose says it gave no sound (0011:211). |
| G Canon value | 3 | 3 | 3 | Useful but local. The map lesson repeats in draft story-0016. |
| **Total** | **53** | **60 / 70** | | |

Hard gates: PASS
Craft minimum: MET (D = 4)
Recommendation: **Promote**, with no margin. One point lost anywhere makes it
Promote after fixes.

**Why D is 4.** Every scene ends on a changed state. The star, the empty third cup,
the tea, and the shard's shift are planted early and paid off. The order to guide
arrives after the loss that defeats it, so the ending is not soft. The reader
counted two lines that still explain, and part of a third (0011:539, 590-591,
371-372), and read them as isolated.

**Why not 5.** The route logic asks for some goodwill (0011:357-375), the clerk's
best argument is never answered (0011:400-401), and the last page returns to the
report's accuracy after its strongest line.

**What the reader understood unaided.** Asked before scoring to say what Oren loses
and why, the reader gave the intended answer: the star has to go because the route
hangs on it, and the Orders have named a guide who can no longer guide. That was the
fault behind the Hold.

**The gap that is left.** The chip still holds the way in, and it leaves by the same
lock as the shard. T1 below closes it.

### Suggested edits

None is required by the contract. They were proposals when this section was written
and have since been applied. T1 to T5 matter most.
Where the wording differs from the reader's, the reason is given.

| # | Lines | Current | Proposed |
|---|-------|---------|----------|
| T1 | 494-495 | "It was the only way in now, and it could not stay aboard. Oren put it into the sample cup with the black shard." | "It was the only way in now, so it would go in with the shard. Oren put it into the same cup." |
| T2 | 590-591 | "Two absences, one of them entered accurately enough to trouble anyone who read carefully." | "Two absences." |
| T3 | 360-361 | "someone had to have made a memory of the way in." | "someone had to have made a memory of the way in, and a remembered way kept its shape while the folds moved around it." |
| T4 | 166-167 | "He had brought in the morning's catch alone, and now" | "He had gone out alone for the morning's catch, and now" |
| T5 | 12 | "one shard sings with stable memory"; "Publishing the full assay would trigger Archivist custody and Mnemosyne Lattice Consortium extraction claims." | "one shard holds stable memory"; "His preliminary classification triggers an Archivist custody request and a Mnemosyne Lattice Consortium declaration of interest." |
| T6 | 483-484 | "He found the warmth at his neck and a sentence with its center removed." | "He found the warmth between his shoulders, and one sentence." |
| T7 | 272-273, 466 | "her hand on the back of his neck"; "hand at the back of his neck" | "her hand between his shoulders"; "hand between his shoulders" |
| T8 | 497-498 | "He would not have called it gratitude, and was glad of that." | Cut. |
| T9 | 470-471 | "Ethical rendering required consent. Coercion left scars in the stone, and the Orders, for all their failures, had taught him that much with severity." | "Coercion left scars in the stone. The Orders had taught him that much." |
| T10 | 556 | "The white light went dark." | "The white light went dark, its threshold unmet." |

- **T1.** The reader proposed that the chip begin to clear as it falls. The slate has
  just called it stable (0011:490-492), so that would contradict the text and add a
  rule about chips. Sending the key in with the shard needs neither.
- **T6.** The sentence is quoted whole in the next line, so its center is not
  missing. The reader's wording explains that. This wording lets the next two lines
  show it.
- **T7.** The hand on the back of the neck is also the central image of primary
  story-0004 (its line 512). The reader noted this and proposed no change.

These take the story to 3,019 words.

**Nearest story.** Primary story-0015, three of five: premise, opponent, and the
release through a lock. Cost and final image differ. That is below the four-match
threshold.

**If this story is promoted,** question 1 in section 8 is settled in practice. The
map lesson becomes locked here, and draft story-0016 has to change its version
(0016:542-545) before it can be promoted.

**Independence of this reader.** It reported opening none of the barred files and no
git history. It could see that the story had been revised, and the review contract
itself mentions the lesson shared with story-0016. It named A as its least certain
score and D as the next. Either one falling to 3 would take the story out of the
Promote band.

## 14. Second rescore and promotion of story-0011

**Authorization.** The author approved applying T1 to T10, a rescore by a new reader,
and promotion if the story still qualified: a total of at least 60, D of at least 4,
and no hard-gate failure.

**Text scored and promoted:** commit `e38e81c`, 3,019 words. The body is
byte-identical in the promoted file. SHA-256 of the text after the frontmatter:

```text
612491fd3002b919637612e2592a381061b25c0832f6b8761a1559de27376ffd
```

| Criterion | First review | After revision | After T1 to T10 | Points | Evidence for the final score |
|-----------|--------------|----------------|-----------------|--------|------------------------------|
| A Metaphysical fidelity | 4 | 4 | 4 | 12 | The route as memory rests on `lore/MEMORY_ECONOMY.md:40` and `mechanics/MEMORY_PHYSICS.md:77`. Deductions: the shard's return is stated as certain from one small shift (0011:375-376), and its change of pressure is not explained (0011:498). |
| B Bible compliance | 5 | 5 | 5 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 4 | 4 | 4 | 8 | Restrained. Deductions: two light touches (0011:220, 428) and crowded personification. |
| D Craft and structure | 2 | 4 | 4 | 8 | See below. |
| E Cross-canon coherence | 4 | 5 | 5 | 10 | No contradiction and no story prerequisite. |
| F Repository hygiene | 3 | 4 | 4 | 4 | `word_count` is exact and events match the chronology. Deduction: one false causal note, corrected at promotion. |
| G Canon value | 3 | 3 | 3 | 3 | First primary story set in the Remnant Seas. Deduction: close to primary story-0008, and a conceit shared with draft story-0016. |
| **Total** | **53** | **60** | **60 / 70** | | |

In this section `0011:n` means a line in that version.

Hard gates: PASS
Craft minimum: MET (D = 4)
Recommendation: **Promote**, with no margin

**Why D is 4.** The setup is planted early: the trip alone, the star, the lesson, the
shard turning. Scene IV holds a real and irreversible act, and scene V adds a turn.
The reader found no slack scene and no soft ending, and read three lines that still
explain as isolated (0011:539, 541-542, 590).

**How firm this is.** Two readers in a row reached 60 with D at 4, on two versions of
the text, without seeing each other's scores. That is some support. It is still the
lowest score that promotes, and the ten edits did not raise it. Both readers named A
as the least certain score; at 3 the total would be 57. This reader could also see
that promotion was hoped for, and said it set that aside.

**The weakest point in the story.** Recovery is unlikely, not impossible. The Orders
have the field, the resonance curve, and a shard that was first found by an ordinary
collecting trip. The prose claims only that nobody can be led there, so this is a
limit and not a contradiction. A sequel may use it.

**Nearest story.** This reader put primary story-0008 first, three of five: an
Archivist assayer with an anomalous stone, the Orders' review chain, and one memory
tied to a mother's place. Earlier readers put primary story-0015 first, also three of
five. Both are below the four-match threshold.

### What the promotion changed

- Manuscript: the tier and status fields, `retrieval_role`, the tier of its five
  events, and `metadata.modified`. The original frontmatter formatting was kept after
  confirming that its parsed values match the promotion tool's output.
- One sentence of metadata, corrected before the text locked. The causal note on
  `event-story-0011-002` said the anomaly was "explicitly framed as evidence with
  several possible explanations." The prose names none. It now reads "The prose treats
  the anomaly as evidence of unresolved origin, not as settled canon."
- The five events stay local. No other story refers to them, so none was added to
  `data/timeline/events.yaml`.
- `stories/README.md`, `docs/STORY_OPPORTUNITIES.md`, and
  `docs/EDITORIAL_REVISION_PLAN.md` no longer call the story a draft.
- `atlas/Remnant_Seas.md` now lists story-0011 in `cross_refs`.
  `atlas/Mnemosyne_Lattice_Core.md` now lists story-0019, which section 7 called for
  and the earlier promotion missed. No other field changed in either, apart from the
  modified date.
- The review contract's note on the map lesson now says that story-0016 has to change.

### What it did not change

- `char-0015` Oren Vale stays `speculative` and `term-0036` Rendering Chip stays
  `draft`. Each needs separate approval. The profile is now listed in
  `docs/governance/provisional_profiles.md`, with the three points to settle.
- No mechanics, lore, faction, or map file changed. The shard proves nothing about
  the origin of memory, and the moving pocket sets no general rule.
- Draft story-0016 is untouched.

### Optional wording, not applied

None is required. The promoted text is the scored text, so these were left out. Any
of them would now be an edit to primary canon and needs the author's approval.

| Lines | Current | Proposed |
|-------|---------|----------|
| 372-373 | "He could give the institutions nothing and still betray the shard by remembering too well." | "He could refuse them tonight. He did not trust himself to go on refusing while he still knew the way." |
| 376 | "Released, it would find its way back there," | "Released, it would likely go back there," |
| 467 | "His mother's hand between his shoulders came with it." | "He felt his mother's hand between his shoulders, and did not know whether it would go too." |
| 498 | "The shard's pressure changed." | Cut. |
| 539 | "It was true, and no one could use it." | Cut. |
| 556-558 | From "The blue remained for three breaths, considering" to "held there." | "The blue remained for three breaths. Then it dimmed to a thin line and held there." |

The first is the most useful. He has just refused one order, and the prose does not
say why he could not refuse the next.
