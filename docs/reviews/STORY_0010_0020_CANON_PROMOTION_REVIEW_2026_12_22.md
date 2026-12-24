# Canon Promotion Review: Stories 0010 and 0020

This review scores drafts 0010 and 0020 and settles one question: which of them, if
either, can keep the climax they share with story-0019, now primary canon.

**Answer: neither.** Both stay at draft. (Both were later revised and promoted; see the
updates below.)

- **Story-0019 keeps the climax.** It is locked, and it is the only one of the three
  where giving a name weight is the injury.
- **The larger problem is between the two drafts.** Stories 0010 and 0020 match on all
  five points of comparison. They would be the same story if 0019 did not exist.
- **Story-0020 should be revised first.** It is the better story, and most of a better
  climax is already in it, unused.
- **Story-0010 should keep its central idea and change its ending.** A system that can
  remember the truth only as an employee's fault belongs to this story alone.

Sections 1 to 9 are the review as written, before any edit. Story-0020 has since been
revised at the author's request, and section 10 records what changed. Its scores, line
numbers, and quotations below refer to the earlier text. Story-0010 was revised on December
23, 2026, and section 13 records what changed. The same applies to its scores and citations.

**Rescore of story-0020, December 22, 2026.** A new reader scored the revision at **59/70
with D = 4**, which is **Promote after fixes**. Section 11 has the scores and the fixes.
The author then approved the fixes, and S1 to S13 are applied.

**Promotion of story-0020, December 22, 2026.** Another new reader scored the edited text
at **61/70 with D = 4**, which met the author's condition. **Story-0020 is now primary
canon.** Section 12 is the record.

**Revision of story-0010, December 23, 2026.** The climax and most of the text are new, and
Sera Venn is now Sera Dask. Section 13 is the record.

**Rescore of story-0010, December 23, 2026.** A new reader scored the revision at **61/70
with D = 4**, which is in the Promote band. Two failing ledger rows have to be fixed first.
Section 14 has the scores and the fixes. The author then approved the fixes, and T1 to T13
are applied.

**Promotion of story-0010, December 23, 2026.** Another new reader scored the edited text at
**61/70 with D = 4** and no failing ledger row, which met the author's condition.
**Story-0010 is now primary canon.** Section 15 is the record.

**Wording change to story-0010, December 24, 2026.** With the author's approval, two lines of
the climax changed after promotion. Section 16 is the record.

**Linked profiles, December 23, 2026.** The author approved Toma Vey, Ansa Ruddock, and
Heavonly after a [separate claim review](STORY_0020_PROFILE_CLAIM_REVIEW_2026_12_23.md),
and Sera Dask and Emmet Garrow after [another](STORY_0010_PROFILE_CLAIM_REVIEW_2026_12_23.md).
Statements below that these are speculative describe the earlier state.

Citations such as `0010:747` give a line in that story's `manuscript.md`.

## 1. Scope and baseline

- **Stories:** story-0010, *The Error That Remembered Itself*, and story-0020, *The
  Inventory of Absence*. Both are `draft` / `draft` / metadata.status `draft`.
- **Commit:** `5440ff7`.
- **Checks:** `npm run validate:ci` passed. Continuity reported 0 hard failures and 0
  soft warnings.
- **Compared against:** story-0019, *The Miniaturist's Name* (primary canon).

## 2. Summary table

| ID | Title | Total | Hard gates | Craft (D) | Final recommendation | Fixes | Depends on |
|----|-------|-------|------------|-----------|----------------------|-------|------------|
| story-0010 | The Error That Remembered Itself | 51 / 70 | PASS | 2 | **Hold** (capped from Promote after fixes) | 2 revisions, 9 fixes | primary canon only |
| story-0020 | The Inventory of Absence | 47 / 70 | **FAIL** (novel draft) | 3 | **Hold** | 2 revisions, 9 fixes | the novel draft's bleaching plot |

Story-0010 scores higher because the rubric is mostly about compliance, and it breaks
fewer rules. Story-0020 is the better piece of fiction. Its setting is new to the
anthology, its narrator has a voice, and its opponent does something.

## 3. Hard-gate failures

**Story-0020: dependency on a wider outcome of the novel draft.** The story declares no
novel prerequisite, but it asserts the novel's plot as fact in two places.

- **Metadata.** One event note calls the lot "a logistics-level trace of memory
  extraction" (0020:61). Another refers to "the broader bleaching conspiracy" (0020:95).
  The `bleaching-conspiracy` tag repeats it (0020:118). Promotion would make all three
  primary canon. The only sources are the novel's outline and notes, where memory cargo
  "extracted at scale" moves off ships from a sector under "administrative quarantine"
  (`stories/novel/NOVEL_FORGOTTEN_TIDES/outline.md`, chapters 5 and 7).
- **Prose.** The drifting speck is called a "floater" (0020:656-657). That word appears in
  no bible, mechanics, lore, atlas, or lexicon file, only in the novel's files. There it is
  the early symptom of a bleached world.

Heavonly itself is not the problem. It has its own profile, `atlas/Heavonly.md`, and a
story may use a speculative location.

The failure can be removed without settling the open policy on novel dependencies. The
prose already leaves the lot's sender and purpose unknown. Fixes F1 and F2 take out the
rest.

## 4. Recommended order of work

Nothing is ready to promote. If you authorize revision:

1. **Story-0020.** Its new climax uses props and people already on the page.
2. **Story-0010**, after 0020, so that its new ending can be checked against both.

If you want to keep only one, keep 0020.

## 5. Cross-story comparison

### The three climaxes side by side

| | 0010 (draft) | 0019 (primary canon) | 0020 (draft) |
|---|---|---|---|
| **Premise** | A system with no category for a fact keeps erasing it | A patent has absorbed a family's work without credit | A system with no category for a fact keeps erasing it |
| **Opponent** | An unnamed senior auditor, and a system that rewrites entries | A clerk who explains the price honestly, and the patent's weight | An unnamed compliance voice, and a system that rewrites entries |
| **Climactic act** | Signs the evidence into her own personnel record (0010:684-702) | Consents to make her family's name permanent (0019:679-680) | Types his own name into the owner field (0020:530-534) |
| **Cost** | Job, benefits, housing, oath status | A name that was free to change is now fixed and searchable | Meals, housing access, shift history |
| **Final image** | Her name entered in the ledger, and the Core remembers (0010:1139-1149) | She stops correcting the name and leaves | His name holds on the slate, and he sleeps (0020:1030-1035) |
| **Where the act falls** | 60% of the way through | 77% | 47% |

**0010 against 0020: five matches of five.** The contract treats four as a finding.

**Either draft against 0019: the act matches, and little else does.** The meaning is also
reversed. In 0019 the name becomes heavy, and that is the harm. In both drafts the name is
only a peg to hang evidence on, so a reader who meets 0019 first will find the drafts
thinner.

### Who should keep what

| Element | Keep in | Reason |
|---|---|---|
| A name that becomes heavy when it is recorded | 0019 | Locked, and the only version with a real reversal |
| Truth that survives only as the employee's fault | 0010, as the midpoint | It is the title and the premise. "The institution had found a way to blame her for remembering" (0010:393) is the story's best idea |
| A count that holds only while people say it | 0020, as the climax | No other story's climax uses it, and the scenes are already built on it |
| Filing the lot as personal effects | 0020, as an attempt that fails | It is funny and well planted (0020:314), but it is 0010's trick in a different office |

### Contradiction and sameness register

| Item | Evidence | Finding and proposed treatment |
|------|----------|--------------------------------|
| Same story twice | Table above | 0010 and 0020 cannot both be promoted as written. Change both climaxes (R1 in each card). |
| Shared climax with 0019 | 0010:702-749; 0020:530-572; primary 0019:679-720 | Primary canon wins. Both drafts yield. |
| A secret that is not secret | 0010:329-331 against `atlas/Mnemosyne_Lattice_Core.md:48` and `factions/Mnemosyne_Lattice_Consortium.md:53` | The Consortium conceals its node drift and "dare not disclose" it. Here a junior auditor quotes it to her superior, and he is not alarmed. The draft yields (0010 F2). |
| Near-identical surnames | Sera Venn; primary Yaret Ivo-Senn | Both stories are set in the Core. The draft yields (0010 F8). |
| Shared sentence | 0010:944 and primary 0012:742 | "that was not metaphor" appears in both. The draft yields (0010 F6). |
| What a floater is | 0020:656-668 against the novel's `notes.md` | The novel calls floaters weightless creatures. Toma guesses they are uncounted cargo. Removed by 0020 F2. |
| "Three galaxies" | 0020:155, 955 against the novel's `notes.md:264` | The notes list this number as undecided and ask for a choice before Heavonly is approved. Promoting 0020 would decide it by accident (0020 F7). |
| Chalk against the system | 0020:242; draft 0014:836-839 | Both praise chalk for being too simple to corrupt. Two drafts, so no canon conflict. Keep it in 0020, where it drives the plot, and trim it when 0014 is revised. |
| Witness stone | 0020:709-711, 855; draft 0018:469-647 | Neither draft's stone has a lexicon entry, and both brighten as someone answers under oath. See 0020 F5 and decision 5. |
| Ending on sleep | 0020:1034-1035; primary 0008's last line, "She slept." | Removed by 0020 R2. |

## 6. Per-story cards

### story-0010 — The Error That Remembered Itself

Current tier: draft / draft / metadata.status draft
Hard gates: PASS
Craft minimum: CAPPED at Hold (D = 2)
Depends on: primary canon only
Depended on by: none

**What it establishes:** In the Mnemosyne Lattice Core, junior auditor Sera Venn (char-0014)
receives an unsigned report of drift in a node's service seam. The audit system erases it
but keeps the evidence as proof of her mistake. She records the seam as maintenance work and
ties the file to her own personnel record. She loses her post, and maintenance keeps
watching the seam. It adds no lexicon terms.

| Criterion | Score | Weight | Points | Evidence |
|-----------|-------|--------|--------|----------|
| A Metaphysical fidelity | 4 | 3 | 12 | Record weight follows `mechanics/MEMORY_PHYSICS.md:84`, and drift fails in the canonical order (0010:506-507). Deduction: the seam may change "when observed" and so needs "the same observer" (0010:1039-1040), which no mechanics document explains. |
| B Bible compliance | 5 | 3 | 15 | Nothing locked is touched. The story says plainly that no anchor is burned (0010:937). |
| C Tonal fidelity | 3 | 2 | 6 | Restrained, with a physical sign in each scene. Deduction: every meeting with the senior auditor is an exchange of maxims (0010:345-352, 537-551, 795-833). |
| D Craft and structure | 2 | 2 | 4 | See below. |
| E Cross-canon coherence | 4 | 2 | 8 | Agrees with Sera's invariants and the Core's profile. Deduction: the concealed crisis is quoted as common knowledge (0010:329). |
| F Repository hygiene | 4 | 1 | 4 | Schema, summaries, and events are in order, and `word_count` is right within one word. Deduction: the public copy of the record does not match the record (F5). |
| G Canon value | 2 | 1 | 2 | The premise is strong. Deduction: five of five matches with story-0020, and a climax story-0019 already holds. |
| **Total** | | | **51 / 70** | |

**Why D is 2.** The first two scenes work. The structure fails after that.

- **The story ends at 65% and keeps going.** The ledger accepts the entry at 0010:747. The
  story then shows it surviving at 0010:807, 873-881, 974-1001, 1048-1050, 1102-1106, and
  1141-1149. Nothing later puts it at risk.
- **The opponent never opposes her.** The senior auditor finds her at the seam and walks
  away (0010:553). He appears twice more, to talk.
- **The opening question is dropped.** "The report arrived with no author" is the first line
  and "the first error" (0010:122-124). Nobody asks who wrote it.
- **She has nobody to lose.** Her costs arrive as badge notices (0010:920-930, 1015-1017).
- **The ending explains itself.** "Not disclosure." "Not justice." "Continuity."
  (0010:1113-1117).

**House tics (`docs/STYLE.md`, section 15).** 36 negation fragments, including ten
paragraphs with two or three in a row. Of 406 paragraphs, 157 (39%) are eight words or
fewer. By the same count, primary stories 0019 and 0011 have 4 and 2 fragments.

Recommendation: **Hold**

**Revisions required (these are restructuring):**

- **R1. A new climax: she names the author.** Make the senior auditor the person who wrote
  the unsigned report. The draft already behaves as if he did. His mouth tightens when he
  sees the seam (0010:533), he answers her with "Recognition" (0010:545), and he says
  "burden should move upward" (0010:839).
  - Give him a name and a want. He believes that panic, badly spread, breaks things. The
    narration already grants the point (0010:820-821).
  - In scene V, he arrives with an order to seal the seam. Her entry cannot stop it, because
    her suspended name no longer carries weight. That is the reverse of 0019.
  - She can save the evidence only by telling the crew, in front of him, who filed the first
    report. She does it. He pays.
  - Give the crew's line "we need the same observer" (0010:1039-1040) to him. End on the two
    of them at the seam, with him not speaking to her.
  - This answers the first line, gives the opponent a stake, and lets the protagonist do
    harm. No other story's climax is a betrayal of this kind.
- **R2. Cut the repeated proofs.** Drop the concourse scene (0010:860-952, about 430 words)
  and the closing summary (0010:1089-1117). Reduce the filings to two: the one that turns
  into her fault, and the maintenance entry. Aim for about 4,000 words.

**Fixes that apply whatever you decide about the climax:**

- **F1. Repository language** (0010:183-187).
  - Current: `There was no field for drift.` through `with the confidence of prayer.`
  - Proposed: `There was no field for drift. The public stability assurance said a core node could not have any.`
- **F2. Repository language, and the secret** (0010:329-333). This also plants R1.
  - Current: `"The faction file says several nodes are under private review."` / `"The faction file says many things for many audiences."` / `"This is not an audience. This is a sensor record."`
  - Proposed: `"Then someone filed a false one in a Core queue. I would like to know who."` / `"Nobody filed it. There is no author."` / `"It had six captures. That was a sensor record."`
- **F3. Her hand** (0010:283, 287-288). She withdraws it from the column, and then the column
  dims "between her fingers."
  - Proposed: `The registry column dimmed, and every desk in the office continued its work with slightly more attention than before.`
- **F4. Which way is inward** (0010:135, 469, 819). She goes down from the "forty-third
  inward tier" to tier nineteen, and the Core gets heavier because she is going inward.
  - 0010:135, `forty-third inward tier` becomes `forty-third tier`.
  - 0010:469, `The inward tiers carried` becomes `The lower tiers carried`.
  - 0010:819, `under tier nineteen` becomes `on tier nineteen`.
- **F5. Two counts and a copy.**
  - 0010:958, three workers hold readers, but only two readers exist (0010:889-890, 970).
    Proposed: `Three service workers stood around the seam, two of them with readers in their hands.`
  - 0010:880-881, the public duplicate says `Preserve contradictory orientation until second inspection.`
    She wrote `Maintain panel in observed state until second inspection.` (0010:638-639). In a story
    about exact wording surviving, use her words.
- **F6. The shared sentence** (0010:944). Delete `In the Core, that was not metaphor.`
- **F7. Tics.** Bring fragments to one per scene. Start by deleting 0010:418
  (`It was not a threat. It was worse. It was doctrine.`), 0010:698, 0010:720, 0010:765, and 0010:932.
- **F8. Rename Venn.** `docs/STYLE.md` section 16 also asks for no new surnames in V.
  Proposed: **Sera Dask**. "Dask" does not appear in the repository. The change touches the
  manuscript and `characters/Sera_Venn.md`, which should be renamed to match.
- **F9. Metadata.** After R1, rewrite both summaries, the last two chronology entries, and
  events 003 and 004.

**Ledger rows that fail:** her hand (F3), tier direction (F4), readers (F5), the record's
wording (F5), and the report's author (R1). The bells, the six captures, and the cast of four
workers reconcile.

**Nearest existing story:** draft story-0020, which matches on premise, opponent, climactic
act, cost, and final image. Among primary stories it is 0019, on the climactic act.

**Contradictions found:** the concealed crisis, the surname, and the shared sentence. See
section 5.

**Author decisions needed:** 1, 3, and 4 in section 8.

---

### story-0020 — The Inventory of Absence

Current tier: draft / draft / metadata.status draft
Hard gates: **FAIL** (dependency on a wider outcome of the novel draft, 0020:61, 95, 118, 656-657)
Craft minimum: CAPPED at Promote after fixes (D = 3)
Depends on: the novel draft's bleaching plot, undeclared
Depended on by: none

**What it establishes:** On Heavonly (loc-0014), freight auditor Toma Vey (char-0025)
receives seventeen sealed containers that the manifest calls no cargo. They make the bay
forget its number and the system forget the count. He files them as his own property so that
the count will hold, and the system starts to lose him instead. An Archivist novice witnesses
the lot, and it goes to restricted custody. It uses two terms that have no lexicon entry:
the witness stone and the floater.

| Criterion | Score | Weight | Points | Evidence |
|-----------|-------|--------|--------|----------|
| A Metaphysical fidelity | 3 | 3 | 9 | The containers behave like the approved Null Stone (`term-0027`): absence thins nearby meaning, and attention contains it (0020:253-266, 300-303). Deduction: the residue has no source, and the only account of it is Toma's guess (0020:656-670). |
| B Bible compliance | 5 | 3 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 4 | 2 | 8 | Dry humor that belongs to the work: "Chalk had the advantage of being stupid" (0020:242). Deduction: two runs of banter under pressure (0020:729-737, 754-760). |
| D Craft and structure | 3 | 2 | 6 | See below. |
| E Cross-canon coherence | 2 | 2 | 4 | No conflict with primary canon. Deductions: the novel dependency, a floater the novel defines differently, and an open number stated as fact (0020:155, 955). |
| F Repository hygiene | 3 | 1 | 3 | Schema and events are in order. Deductions: "Authority" names no Heavonly body (0020:150), `word_count` is 4,300 against 4,247, and the witness stone has no lexicon entry. |
| G Canon value | 2 | 1 | 2 | The lower decks are useful to later stories. Deductions: five of five matches with story-0010, and it would lock part of the novel's mystery early. |
| **Total** | | | **47 / 70** | |

**Why D is 3.** Scenes I to III are close to publishable. The opponent makes demands, the
bay gets worse, and the choice has a real moral snag: the filing "would be false" but "less
false than zero" (0020:517-519). Unlike 0010, the cost keeps growing after the act, from
lunch to his front door. Three things hold it back.

- **The climax is at the halfway mark.** He types his name at 47%. Scene V asks him to
  decide it again (0020:815) and then has him swear to it three times (0020:834-853).
- **The stakes it plants are never used.** The chocks are set (0020:238) and never mentioned
  again. A blocked bay means "hunger six levels away" (0020:417-418), and nobody goes hungry.
  "No one leaves the bay alone" (0020:363), and nobody does. The three delayed trains vanish
  after 0020:415.
- **The ending is soft.** The last 260 words follow the best closing image, the chalked door
  (0020:968-985), and explain it: "That was not victory. It was inventory" (0020:1018).

**House tics (`docs/STYLE.md`, section 15).** 26 negation fragments, including five
paragraphs with two or three in a row, although some are the system's own "No cargo." Of 372
paragraphs, 116 (31%) are eight words or fewer.

Recommendation: **Hold**

**Revisions required (these are restructuring):**

- **R1. A new climax: they make the officer count.** The best beat in the draft is one
  sentence of summary: the novice "made them count aloud" before each unit moved
  (0020:876-877). Make it the climax.
  - Move the filing down to an attempt that fails. The system takes his name, drops the lot,
    and starts deleting him. The lunch joke stays, and "It believes I can be punished"
    (0020:788) explains why it failed.
  - He then leaves the chocks on and stops the line. Give the food supervisor a name and make
    her the opponent in the room. Her stock is for Level Seven, and she is right that people
    will go without.
  - Let the youngest handler leave alone and come back without the number.
  - At dawn, officers arrive with a manifest that says zero. The crew will pull one chock for
    each number an officer says aloud. The officer has to say "one."
  - The price falls on other people: Level Seven's food spoils, and the supervisor who
    counted with him answers for it.
- **R2. Cut the second oath and end at the door.** Remove 0020:815-853. End at
  `The door opened.` (0020:985). Because the system has lost his name by then, have him chalk
  only `SEVENTEEN`. That also removes the last trace of 0019's device.

**Fixes that apply whatever you decide about the climax:**

- **F1. Remove the novel from the metadata.**
  - 0020:61 becomes `The lot's own paperwork denies it. Its sender and contents stay unknown.`
  - 0020:95 becomes `Preserving the count costs the witness. The lot's purpose stays unknown.`
  - 0020:103 becomes `The lot's sender, contents, and purpose are unknown at the end.`
  - 0020:106 becomes `Heavonly (loc-0014) is a speculative profile. Its approval is a separate decision.`
  - 0020:12, delete `or exposing the larger conspiracy`.
  - 0020:118, delete the tag `bleaching-conspiracy`.
- **F2. Remove the floaters.**
  - 0020:286-287, `Not light enough for floaters in the drains. Not old enough to be politically heavy.`
    becomes `Too settled to drift and too young to be politically heavy.`
  - 0020:287, `landcraft` is also the novel's word. Use `tools`.
  - 0020:656-658 becomes `There was no word for it in the maintenance briefings. He had read all of them, because nobody else did.`
  - 0020:743-744, the speck erases an oxygen label, escapes into the air supply, and is
    forgotten. Proposed: `The old recycler pinned it to the ceiling with a rag on a broom handle, and for the rest of the night he did not look away from it.`
- **F3. The Authority** (0020:150). The only Authority with a faction file runs the
  Heliodrome. `behind the Authority routing stamp` becomes `behind Heavonly's own routing stamp`.
- **F4. The slate** (0020:709). It is on his wrist (0020:148, 219, 249). Then the novice carries
  it, he rests both hands on it (0020:798), and he sets it on a shelf (0020:1034). Proposed: `with a
  witness stone in one hand and Toma's slate, unstrapped from his wrist, in the other.`
- **F5. The stone** (0020:855). Delete `The witness stone brightened.` It answers three sworn
  statements and reads as proof that they are true, which `docs/STYLE.md` section 12 bars. A
  stone that only records can stay.
- **F6. The first number lost** (0020:441). `Twelve went first.` becomes `Twelve went.` Fifteen
  had already faded (0020:341).
- **F7. Three galaxies** (0020:155, 955). Use `a gateway between galaxies` in both places.
- **F8. Physics lecture and tics.**
  - 0020:305-306 becomes `Labels always went first.`
  - 0020:148-150, `Not illegal. Not uncommon. Not comforting.` becomes `It was legal, it was common, and he did not like it.`
  - 0020:410 becomes `So it was not a mistake. Somebody wanted it.`
  - Delete 0020:796, which repeats 0020:510, and also 0020:859, 951, and 1018.
- **F9. Metadata.** Set `word_count` from the final text. The chronology gives hours (T0+2h,
  T0+4h, T0+6h) that the prose never states. Rewrite the summaries and events 003 and 004 after R1.

**Ledger rows that fail:** the slate (F4), the first number lost (F6), the speck (F2), and the
chocks, trains, and Level Seven (R1). The container counts, the chalk numbers, and the seven
witnesses reconcile.

**Nearest existing story:** draft story-0010, which matches on premise, opponent, climactic
act, cost, and final image. Among primary stories it is 0019, on the climactic act.

**Contradictions found:** floaters and the three galaxies. See section 5.

**Author decisions needed:** 1, 2, and 5 in section 8.

## 7. Fix list by story

| Story | Restructuring | Wording and metadata |
|---|---|---|
| story-0010 | R1 she names the author; R2 cut the repeated proofs | F1 to F9 |
| story-0020 | R1 they make the officer count; R2 cut the second oath and end at the door | F1 to F9 |

F1 and F2 clear story-0020's hard gate. They do not lift its recommendation above Hold,
because the climax also has to change. Each story needs a new score from its revised text.

## 8. Author decisions

1. **Does story-0019 alone own the name-in-a-record climax?**
   - *Yes (recommended).* Both drafts change as described above.
   - *One draft keeps a variant.* It should be 0010, whose premise depends on it. Story-0020
     must change even then, because the two drafts match on all five points.
2. **Should 0020 be cut loose from the novel?**
   - *Yes (recommended).* F1 and F2 do it, and no policy decision is needed. The novel can
     still claim the seventeen containers later, because the story leaves their sender unknown.
   - *No.* The story waits until the novel's bleaching plot is approved.
3. **May the senior auditor be the author of the unsigned report?** This is a new fact, so it
   is yours to add.
   - *Yes (recommended).* It answers the story's first line.
   - *No.* Story-0010 still needs a different climax. The fallback is a refusal in person: she
     keeps her hand in the seam, and he has to touch it to move her. That is simpler, but it
     leaves the first line unanswered.
4. **What should Venn become?** *Recommendation: Dask.* Any surname works if it is not in V
   and not one letter from another name.
5. **What is a witness stone?** Drafts 0018 and 0020 both use one.
   - *Define it once as a recorder (recommended)*, before either story is promoted.
   - *Cut it from both.* In 0020, the novice can witness the count without it.

## 9. Method note

- **Reading.** I read both manuscripts in full, with their profiles, the Heavonly and Core
  entries, the Consortium's profile, and the novel's outline and notes. For the claim that a
  climax is unused, I checked the other stories' summaries and did not reread all of them.
- **Order.** The contract asks for each card to be finished before the next story is opened.
  I had read the first third of both before a break in the session. I then finished 0010 and
  counted its tics before returning to 0020, but wrote the two cards together.
- **Independence.** I also wrote the earlier notes on both drafts, so this is not a fresh
  reader's score. The scores come from the text at `5440ff7`.
- **Counts.** Fragments and short paragraphs were counted by script. Short paragraphs leave
  out dialogue and all-capitals screen text but include lines such as "Then:".

## 10. Revision of story-0020

On December 22, 2026, asked whether to revise story-0020 first, with the new climax and the
novel's plot removed, the author answered: **"Revise 0020."** That is a yes to decisions 1 and
2 in section 8 as far as they concern this story. It did not cover a new score or promotion.
The story is still `draft`, and the scores above have not been changed.

### What changed

| Item | Result |
|---|---|
| R1, a new climax | Done. The captain says "One" at 78% of the text, and the count breaks at 84%. The filing is now a failure at 45%. |
| R2, the second oath and the ending | The oath is gone. The ending is **not** the one proposed. See below. |
| F1, the novel in the metadata | Done. The summaries, chronology, events, and continuity notes were rewritten, and the tag was removed. |
| F2, floaters | Done. The drifting speck is now a flake of the containers' own seal tape. |
| F3, F7 | Done as proposed. |
| F4, F5 | No longer apply. The novice and the witness stone were cut, so decision 5 now concerns only draft 0018. |
| F6 | No longer applies. Twelve is the only number that will not hold. |
| F8, tics | Done or cut with their passages. Negation fragments fell from 26 to 0, and paragraphs of eight words or fewer from 31% to 8%. |
| F9 | Done. `word_count` is 4,097. |

In scenes I to III, 39 of 114 paragraphs are unchanged word for word. Scenes IV to VI are new.

### Where the revision departs from section 6

- **The door does not open.** The proposed ending had the chalked `SEVENTEEN` open his door.
  That would have been a rescue, and it would have left him paying only in paperwork.
- **He pays with a memory instead.** The captain's count stops after eleven. Toma finds the
  next number in his aunt's old question, "How old are you?", and answers it. At home, his
  door asks for his age at registration, and he can no longer say it. The question is set
  up in scene II.
- **No Archivist comes.** Toma sends the youngest handler for one, alone and against his own
  rule, and the handler forgets the errand. With no outside witness, the captain is the only
  person left who can hold the count.

### Design gate

- **Want:** to pass the lot to somebody else without being the last name on it.
- **Opponent:** Ansa Ruddock, food supervisor. She is right that people will miss a meal, and
  right that the count is hurting the crew. After her, the custody captain, who knows what
  saying "one" will commit her to.
- **Climactic act:** a spoken count, forced by chocked wheels.
- **Price paid by others:** 1,116 breakfasts, the youngest handler's errand, the lead
  handler's level, and Ruddock's own number.
- **Turn:** the filing he is proud of turns out to be the receipt compliance wanted.
- **Against story-0010:** the premise still matches. The climactic act, the cost, and the
  final image no longer do. The opponent matches only in part, because compliance leaves
  after scene III.

### Ledger rows that forced a change

- **Breakfasts:** 31 crates of 36 make 1,116, the number Ruddock gives at the start.
- **Cold packs:** they last until first bell, so they now fail while the hall is clearing and
  not "sometime in the night."
- **The aunt's crates:** the board said twelve and he found eleven, so the memory is of a
  number that is missing. It is the same gap the captain reaches.
- **Lifts:** Ruddock cannot go around, because the west lifts are booked until after first bell.

### New facts for the author to accept or change

- **Ansa Ruddock** has a `speculative` profile, `char-0032`.
- **Toma** came to Heavonly at twelve and was registered then.
- **Restricted disposal** stages in an unnumbered room on Level Seven, behind the cold stores.

### Weak points to test in a new score

- Ruddock changes sides because the disposal room shares a wall with her stores. That is
  motivated, but it is also convenient.
- The captain speaks into a recorder, so the climax still makes a record. It differs from the
  anthology's other record endings in who has to make it, and in being forced.
- He goes back to work in the last line. It is a loss, but several stories end near a desk.

## 11. Rescore of story-0020 after the revision

Text scored: commit `aff0d10`, 4,097 words. In this section `0020:n` means a line in that
version. The author asked for the rescore. The scorer was a new reader, because the
reviewer who wrote sections 1 to 9 also wrote the revision.

| Criterion | Before | Rescore | Points | Evidence for the rescore |
|-----------|--------|---------|--------|--------------------------|
| A Metaphysical fidelity | 3 | 4 | 12 | The flake fails in the canonical order (0020:487-500), and the costs stay paid (0020:695-706, 737-743). Deductions: nothing shows why Toma's file goes white (0020:719-726), and the cost of attention rests on a source that covers only null stones. |
| B Bible compliance | 5 | 5 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 4 | 4 | 8 | Scenes IV to VI are restrained, with a physical sign in each. Deduction: scenes I to III joke more than the style guide's rare, dry humor allows (0020:152, 315, 379-383). |
| D Craft and structure | 3 | 4 | 8 | See below. |
| E Cross-canon coherence | 2 | 4 | 8 | No contradiction with primary canon. Deduction: "a gateway between galaxies" (0020:168) comes from the novel draft and is an open question there. |
| F Repository hygiene | 3 | 4 | 4 | Events match the chronology, and `word_count` is right. Deduction: `atlas/Heavonly.md` records none of the new setting. |
| G Canon value | 2 | 4 | 4 | Two usable working characters and a cost shared across a crew. Deduction: the chalk line nearly repeats draft story-0014. |
| **Total** | **47** | **59 / 70** | | |

Hard gates: PASS. The novel dependency is gone. The prose has no bleaching, no floaters,
and no event from the novel.
Craft minimum: MET (D = 4)
Recommendation: **Promote after fixes.** Three fixes are required, all wording.

**Why D is 4.** The story turns five times: the filing, the handler who comes back blank,
Ruddock's change of side, the count that stalls, and the question at the door. The last is
planted in scene II. No scene can be removed, and the ending changes who he is.

**Why not 5.** One sentence is false (S1), one obstacle has a hole in it (S2), and the
three rejected entries in scene II mark time (0020:290-305). Scenes I to III also add a wry
remark to things they have just shown (0020:243, 270, 424). The reader counted these as
isolated lines. If a later reader calls them a habit, D falls to 3.

**What the reader understood unaided.** Asked before scoring to say what Toma loses and
why, the reader gave the intended answer: twelve is the number nobody can find, and his
answer to his aunt is where he keeps it. The one thing the reader had to infer was why his
personnel file goes white.

### Required fixes

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| S1 | 674 | "For the first time since last bell, it was right." | "This time it was right." | The board already showed the right number once: "Seventeen. There it stayed" (0020:426). |
| S2 | 450-452 | "My cold packs are good until first bell, and the west lifts are booked until after it." | "My cold packs are good until first bell, the west lifts are booked until after it, and no lift takes loose crates." | People walk past the row all night, and her load is 31 crates. As written, three idle crews could carry breakfast through by hand. |
| S3 | 167-168 | "The upper levels called Heavonly a political hub and a gateway between galaxies." | "The upper levels called Heavonly a political hub." | Promotion would lock the gateway, which the novel's `notes.md:264-265` still lists as undecided. F7 in section 6 removed the number and left the claim, which was not enough. |

### Optional fixes

| # | Line | Change | View |
|---|------|--------|------|
| S4 | 719-721 | "the owner of nothing, and above that, where nineteen years" becomes "the owner of nothing. The nothing had been working its way up the page, and where nineteen years" | Apply. It gives the white file a cause. |
| S5 | 424 | Delete "Systems loved a living person to blame." | Apply. It hints at the trap before the trap closes. |
| S6 | 383 | Delete "The lead handler made a small approving sound and stopped when he glanced at her." | Apply. It applauds his retort. |
| S7 | 388-389 | "The lower decks were a body with narrow arteries. A clot in one bay became" becomes "A stoppage in one bay became" | Apply. The station is already a throat. |
| S8 | 456 | "Then push them against the wall" becomes "Then have that tug shove them against the wall" | Apply. Later the officers are stuck because none of them can drive the tug (0020:597). |
| S9 | 275 | "The route sleeve" becomes "The routing tag" | Apply. Sleeve is `term-0034`, with another meaning. |
| S10 | 161 | "this one carried" becomes "this lot carried" | Apply. The reader suggested "this board," but the stamp belongs to the lot. |
| S11 | 84, 116 | Say that the cost of attention is by analogy with null stones, and that the lot is not identified as one. | Apply. Metadata only. |
| S12 | `atlas/Heavonly.md` | Add a continuity note placing Bay Twelve and the disposal room on Seven. | Apply. |
| S13 | `characters/Toma_Vey.md` | "He does not know what he lost" becomes "He knows that he cannot answer the question. He does not know that the number is twelve." | Apply. The reader called the current line loose. |
| S14 | 243 | Delete "Heavonly's systems could forget numbers. Chalk had the advantage of being stupid." | **Keep the line.** It is within the limits, and the echo is in a draft. Section 5 already asks story-0014 to give way. |

### Nearest story

**Primary story-0011, not 0019 or 0010.** The reader found two full matches of five and two
partial ones, which is below the threshold of four.

- **Cost matches.** Each man loses a childhood lesson from the person who raised him.
- **Final image matches.** Each reaches for it during routine and cannot find it.
- **A smaller echo.** Story-0011 opens on "A tray marked twelve might hold eleven" (0011:139).
  Toma's aunt has a board that says twelve and eleven crates.
- **The difference.** Oren gives up his memory on purpose and knows what it was. Toma's goes
  before he notices.

The revision record in section 10 did not catch this. Whether two stories in one anthology may
end this close is a judgment for the author. The contract does not require a change.

Against story-0010, the reader found two full matches (premise and opponent) and two partial.
Against story-0019, there are no full matches and three partial.

### Before promotion

- S1 to S3 have to land. The band is Promote after fixes, so the contract does not demand
  another score, but stories 0011 and 0019 each had one before they were promoted.
- **59 is one point short of Promote.** The reader's least certain score was G. A 3 there
  makes 58, in the same band.
- Toma, Ansa Ruddock, and Heavonly stay `speculative` until their claims are reviewed
  separately.
- Section 10 of the review contract still says that this story is written against the novel's
  bleaching plot. That flag is out of date.

**Independence of this reader.** It reported opening none of the barred files and no git
history. It knew that earlier scores existed but had not seen them. It read
`CANONICAL_INDEX.md` only in part and took each story's tier from its own frontmatter. Every
passage quoted in this section was checked against the file.

## 12. Second rescore and promotion of story-0020

**Authorization.** The author approved applying the fixes in section 11, a rescore by a new
reader, and promotion if the story reached Promote: a total of at least 60, D of at least 4,
and no hard-gate failure.

**Text scored:** commit `ccd1d93`. In this section `0020:n` means a line in that version.

| Criterion | First review | After revision | After S1 to S13 | Points | Evidence for the final score |
|-----------|--------------|----------------|-----------------|--------|------------------------------|
| A Metaphysical fidelity | 3 | 4 | 4 | 12 | Holding the count costs the people who hold it, and nothing is refunded (0020:481-483, 516-524, 693-695). Deductions: why an empty ownership record whitens the rest of his file (0020:717-719), and why twelve goes from everyone at once (0020:633-637). |
| B Bible compliance | 5 | 5 | 5 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 4 | 4 | 4 | 8 | Scenes V and VI are fully restrained. Deduction: scenes I to III joke too often (0020:152, 315, 438-439). |
| D Craft and structure | 3 | 4 | 4 | 8 | See below. |
| E Cross-canon coherence | 2 | 4 | 5 | 10 | No contradiction, no story prerequisite, and both character profiles match the prose. |
| F Repository hygiene | 3 | 4 | 4 | 4 | Events match the chronology. Deductions: `word_count` did not follow the repository's convention, and "Consortium memory tape" (0020:206-207) appears nowhere else. |
| G Canon value | 2 | 4 | 4 | 4 | A working setting for later stories and an open lot. Deduction: the kind of cost is common in the anthology. |
| **Total** | **47** | **59** | **61 / 70** | | |

Hard gates: PASS
Craft minimum: MET (D = 4)
Recommendation: **Promote**, with one point to spare

**Why D is 4.** No slack scene, and more than one real reversal. The ending changes his
standing and his sense of himself, and it leaves the irony of Bay Twelve unsaid. The reader
put the cases of over-explaining at three, all in scene II (0020:270, 286-288, 345), and did
not call them a habit.

**How firm this is.** Two readers in a row gave D a 4, on two versions, without seeing each
other's scores. The two extra points came from E, after the gateway claim was removed. The
reader named C as the least certain score, because 0020:313-315 is banter while the bay is
failing. C at 3 would make 59. This reader could also see that promotion was hoped for, and
said it set that aside.

### One correction between scoring and promotion

The reader found one ledger row that fails, and the contract makes every such row a required
fix. The text said that everything going up had to cross Bay Twelve, and then Ruddock named
the west lifts as another way up.

| Line | Scored text | Promoted text |
|------|-------------|---------------|
| 172-173 | "everything bound upward had to cross it" | "everything going up that side had to cross it" |

This is the reader's own wording, and it is the only change to the prose after scoring. The
promoted story was not scored again.

SHA-256 of the text after the frontmatter:

```text
scored    343ca06992a4fd0ace4805465ca4c115a8e220f75deabfd5ed6046c57065b129
promoted  adc91ca6e6bcddad30fdfc24ec0c7441ee4f6620e9af87e9cd42cadcc3f4d92a
```

### What the promotion changed

- **Manuscript:** the tier and status fields, `retrieval_role`, the tier of its five events,
  and `metadata.modified`. The original frontmatter formatting was kept after confirming that
  its parsed values match the promotion tool's output.
- **Two metadata corrections before the text locked.** `word_count` is now 4,100, counted the
  way the other primary stories count it, with headings. The note on the drifting flake said
  the tape "has lost coherence." A fully incoherent thing cannot touch anything
  (`mechanics/MEMORY_PHYSICS.md`, section 2.2), and the flake does, so it now says "is losing."
- **Events:** the five stay local. No other story refers to them, so none was added to
  `data/timeline/events.yaml`.
- **Lists:** `stories/README.md`, `docs/STORY_OPPORTUNITIES.md`, and
  `docs/EDITORIAL_REVISION_PLAN.md` now count the story as primary canon.
- **Review contract:** its note on story-0020 was out of date and has been replaced.

### What it did not change

- `char-0025` Toma Vey, `char-0032` Ansa Ruddock, and `loc-0014` Heavonly stay
  `speculative`. Each needs separate approval, and all three are now listed in
  `docs/governance/provisional_profiles.md`.
- Heavonly's profile still calls it a "gateway to three galaxies." The story does not support
  that, so the claim is still open.
- No mechanics, lore, faction, or map file changed.

### What this locks for the drafts

- **Story-0010** has to change more than its climax. Its form also refuses the same fact three
  times (0010:211-225), and "The Core remembered everything that had a category" (0010:281) is
  close to a line that is now locked (0020:309).
- **Story-0014** has to give up its praise of chalk (0014:836-839).
- **Primary story-0011** is still the nearest locked story, with two firm matches of five and
  one partial. The author promoted story-0020 with that overlap on record in section 11.

### Optional wording, not applied

None is required. Any of these would now be an edit to primary canon and needs the author's
approval.

| Line | Current | Proposed |
|------|---------|----------|
| 184 | "the manifest corrected itself to sixteen." | "the manifest put up a count. It said sixteen." |
| 199-200 | "Lower-deck workers survived by respecting sentences that sounded foolish until they killed someone." | Cut. |
| 206-207 | "sealed at the corners with Consortium memory tape" | "closed at the corners with Consortium seal tape" |
| 243 | "Heavonly's systems could forget numbers. Chalk had the advantage of being stupid." | Cut. |
| 309 | "System takes what it has a category for." | "It takes it and gives it back." |
| 315 | "Upstairs thinks cargo levitates into their speeches." | "How long a delay?" |
| 457-458 | "is that they are in the way." | Add: "Against the wall, you and I would both be walking past them by first bell." |
| 490 | "who had come down because" | "who had come up because" |
| 743-744 | "Then he picked up his bag and went back" | "Then he went back" |

Three are worth the most. The addition at 457 supports the weakest link in the plot, which is
that moving the containers would lose them. The changes at 184 and 490 fix small slips: the
manifest shows no number before it "corrects" one, and the recycler comes "down" to a bay that
sends its waste down to him.

## 13. Revision of story-0010

On December 23, 2026, the author was asked whether to revise story-0010 next, with the senior
auditor as the report's author and Venn renamed Dask. The answer was: **"Revise 0010 that
way."** That is a yes to decisions 3 and 4 in section 8. It did not cover a new score or
promotion. The story is still `draft`, and the scores above have not been changed.

### What changed

| Item | Result |
|---|---|
| R1, a new climax | Done. Sera names him at 87% of the text. Everything between the boy's hand and the readings is one scene. |
| R2, the repeated proofs | Done. The concourse scene and the closing summary are gone, and Sera files only once, in the maintenance ledger. The story is 4,577 words, down from 5,227. That is over the 4,000 I proposed. |
| F1, F2, F3 | Done. F2 keeps the line that plants the author: "Nobody filed it. There is no author." |
| F4, F5 | Done or cut with their passages. There is one reader, and the entry is quoted in her own words. |
| F6 | Done. |
| F7, tics | Negation fragments fell from 36 to 0, and paragraphs of eight words or fewer from 39% to 6%. |
| F8, the name | Done. `characters/Sera_Venn.md` is now `characters/Sera_Dask.md`. The ID is still `char-0014`. |
| F9 | Done. The summaries, chronology, events, and continuity notes were rewritten. |
| Section 12's two lines | Done. The form refuses her once, and the line about categories is gone. |

Of 204 paragraphs, 21 are unchanged word for word, mostly in scene I.

### Where the revision goes beyond section 6

- **He used her name first.** Garrow put the captures in Sera's personnel record himself,
  because it was the only place that kept them. The best line in the draft, "The institution
  had found a way to blame her for remembering," stays, and turns out to be only part of the
  truth. When she uses his name without his leave, she is doing what he did to her.
- **She promises first.** He tells her why he will not sign, and she agrees to keep quiet.
  Without the promise, naming him would be a disclosure and not a betrayal.
- **What forces her hand is a hand.** While the seam is being sealed, a worker's fingers go
  into the wall. Garrow sees it and says nothing. She gives him a count of ten, his own rule
  for deciding what is really there, and then she speaks.
- **"The same observer" has a reason.** The crew lead wants somebody who knew the seam when it
  was right, because her own crews rotate. That is personal memory steadying a structure
  (`mechanics/MEMORY_PHYSICS.md`, section 1.1), not a new rule about observation.
- **The seal order is not his idea alone.** The assurance office sends it. He carries it and
  lies for it.

### Design gate

- **Want:** to find the other person who has seen it, so as not to be the only one.
- **Opponent:** Emmet Garrow. He may be right that telling people makes the Core weaker. After
  the tier is told, the drift goes from three seams to six by second bell.
- **Climactic act:** she breaks her word and says his name.
- **Price paid by others:** Garrow's standing, and the trust between them. She also leaves a
  boy's fingers in the wall for a count of ten, to give Garrow the chance to speak.
- **Turn:** the author she hopes is an ally is the man who put her under review.
- **Against the most repeated shape** (`docs/STYLE.md`, section 16): the tired, reasonable
  superior is named, wrote the report himself, and is the one who gets hurt. The last image is
  two people looking away from each other.

### Ledger rows that forced a change

- **How he could know there was no author.** The old draft had Sera ask the column for
  "unattributed" arrivals, so he could have learned it from her. She now asks only for
  arrivals, and her note says only that a report was received.
- **The white mark.** Real fiber does not shed. She proves it with the drawing that she has
  carried against her jacket since third bell, so the mark on his shoulder has to be pipe
  lagging.
- **His name would fade too.** Once he is suspended, his reading has the same weakness as her
  entry. The text says so. Hers took a night, and his has to last until fourth bell.
- **The unsaid name.** The reader has already refused Sera's name from the crew lead. It
  "might have taken it from him," and the story does not promise more.

### New facts for the author to accept or change

- **Emmet Garrow** has a `speculative` profile, `char-0033`.
- **The east stair:** a landing failed after a mistaken safety notice, with two people on it.
  That was when Garrow was an apprentice.
- **Tier nineteen** holds about two hundred copyists. It has been cleared, and they were told
  only that it was maintenance.
- **The drift** reached the sixth seam. Its cause is unknown, and node engineers are due.

### Weak points to test in a new score

- **It is close to story-0020 in one place.** In both, somebody in authority has to say a
  reading aloud in front of a crew, and in both, a filing under the protagonist's own name
  fails first. Here the climax is the broken promise that comes before the reading, but a new
  reader should say whether that is enough.
- **The reader will probably guess him early.** The mark on his jacket is in scene I, and Sera
  works it out at 55%. The story is built on what she does about it, but it is a risk.
- **The climax is late.** It comes at 87%, against 78% to 84% in story-0020.
- **His argument is close to drafts 0014 and 0016,** where a truth told in public could also
  weaken a station. Those drafts are not locked.
- **I wrote both this review and the revision,** so this section is not an independent opinion.

## 14. Rescore of story-0010 after the revision

Text scored: commit `b0c30a3`, 4,577 words. In this section `0010:n` means a line in that
version. The author asked for the rescore. The scorer was a new reader, because I wrote both
the earlier review and the revision.

| Criterion | Before | Rescore | Points | Evidence for the rescore |
|-----------|--------|---------|--------|--------------------------|
| A Metaphysical fidelity | 4 | 4 | 12 | Orientation fails before material, and both are shown (0010:367-378, 636-655). Deductions: seven nights of holding the seam cost Garrow nothing visible (0010:497-498), and losing her name has no physical effect on Sera (0010:557-559). |
| B Bible compliance | 5 | 5 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 3 | 4 | 8 | Restrained, with a physical sign in every scene. Deductions: a retort under pressure (0010:282) and a narrator's verdict (0010:306). |
| D Craft and structure | 2 | 4 | 8 | See below. |
| E Cross-canon coherence | 4 | 5 | 10 | No contradiction with primary canon, and no story dependency. |
| F Repository hygiene | 4 | 4 | 4 | `word_count` and summary lengths are right. Deductions: seven chronology entries but five events, and three loose phrases in the profiles. |
| G Canon value | 2 | 4 | 4 | The first node drift inside the Core that a story shows. |
| **Total** | **51** | **61 / 70** | | |

Hard gates: PASS. No new law is stated. Garrow's claim that certainty holds the building up is
his own belief, and the crew lead questions it (0010:535, 708).
Craft minimum: MET (D = 4)
Recommendation: **Promote, once T1 and T2 land.** The total is in the Promote band, but
section 4 of the review contract makes every failing ledger row a required fix. Both are
wording.

**Why D is 4.** Every scene ends in a changed state. The clues planted early pay off later: the
count of ten, the grip on the glove, the white mark, and the line that closes. The opponent has
a real argument, and events partly support it. The climax is an act, and the written entry
fails.

**Why not 5.** Two ledger rows fail, and several joints around the climax are weaker than they
should be. **Why not 3.** There is no slack scene and no soft ending, and explaining what was
already shown is limited to isolated lines.

**What the reader understood unaided.** Reading the prose alone, the reader gave the intended
account of what Sera wants, what she does, and who pays. The reader took Garrow's last silence
as either anger or care, which is also intended.

### The weak points from section 13

- **Overlap with story-0020:** one full match of five (premise) and three partial, below the
  threshold of four. Primary story-0017 has one full and two partial.
- **Guessing Garrow early:** the reader suspected him in the service passage and was sure when
  he looked at Sera's shoulder (0010:382-384). It "mostly helped," at the cost of "a little
  drag" in scene III.
- **The late climax:** not raised as a fault.
- **Drafts 0014 and 0016:** 0014 shares Garrow's argument. The draft yields.

### Required fixes

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| T1 | 594-595 | "She tried Sera's name in it, twice, and shook her head." | "Sera told her the name that ought to be there. The lead tried it, twice, and shook her head." | Nobody has told the lead her name. |
| T2 | 264, 266 | "Then someone filed a false report in a Core queue, and I would like to know who." / "Nobody filed it. There is no author." | "Then there is a false report in a Core queue, and it should be looked into." / "There is nothing to look into. There is no author." | Sera's line all but tells him that the report was unsigned, so his reply gives nothing away. Scene III treats it as a slip (0010:469-471). |

T2 is mine in part. The reader proposed "It has no author," which would have him admit that the
report exists while he is denying it. T2 also undoes half of F2 in section 6, which was my
wording and caused the problem.

### Optional fixes

| # | Line | Change | View |
|---|------|--------|------|
| T3 | 607-609 | "I saw it yesterday," she said. / "One look isn't worse. One look's just a look." becomes "There are six nights of pictures," she said. "I saw it myself yesterday." / "Who took them?" / Sera did not answer. / "Then it's yesterday," said the lead. "One look isn't worse. One look's just a look." | Apply. It is the strongest of these. She promised only to protect his name, so she can mention the captures, and the promise is then tested out loud. |
| T4 | 689 | "The left," said Garrow. becomes "The right," said Garrow. "Then the left, when I looked again." | Apply. He told Sera that it was wrong the first time he looked (0010:495), and the left is how it should lie. |
| T5 | 586 | Add after "They're both on top," she said: She looked away, and back. "Still are." | Apply. It explains why the lead can believe that the seam does not move. |
| T6 | 636 | "Where it crossed the lip, his last two fingers had gone in" becomes "He had stopped to press it down where it crossed the lip, and his last two fingers had gone in" | Apply. His hand has to stay in one place for a count of ten. |
| T7 | 494-496 | "The first time, it was wrong, and I looked away and counted, and when I looked again" becomes "I look in on the passages, going home. I had dropped a stylus behind the pipe, and from down there it was wrong. I looked away and counted, and when I looked again" | Apply. Nothing says how he came to be behind the pipe. The reader proposed only the stylus. |
| T8 | 356 | After "let her in," add: She asked it who else had been through that week. It said that nobody had. | Apply. An auditor looking for a visitor would ask. |
| T9 | 563-564 | "so she went down by the stair" becomes "so she went down as she had come up, by the stair" | Apply. She reached the forty-third tier that morning with no role. |
| T10 | 520 | Delete "Four people." | Apply. She cannot know the number. He can, and he says it (0010:536). |
| T11 | 466-467 | "it had been folded against the dark cloth since third bell" becomes "it had been in and out of the dark cloth since third bell" | Apply. She took it out on nineteen. |
| T12 | 719 | "There was still only the one place to see it from. They got down into the gap together," becomes "There was still only the one place to see it from, and it was a tight fit for one. They got down into it together," | Apply. She was jammed in there alone earlier. |
| T13 | Frontmatter, profiles | Add events for the first capture and the ledger entry. Cite section 8.3 of the bible for the order of failure (0010:121). In `Sera_Dask.md`, "audit building" becomes "building," and "it costs him his standing" becomes "it puts his standing at risk." In `Emmet_Garrow.md`, "once the tier is told" becomes "once the crew is told and the tier is cleared." | Apply. Metadata only. |
| T14 | 306 | Delete "The institution had found a way to blame her for remembering." | **Keep the line.** The reader calls it a verdict on what the screen has just shown. It is inside the limit, and scene IV makes it only half true. |

T10 to T12 are my wording for faults the reader listed without proposing a change.

### Before promotion

- **61 is one point above the line.** One point off C, D, or E would make it 59. The reader
  thought E the likeliest, because the atlas says Core stations resist drift "for centuries
  without maintenance" and tier thirty-one needed a panel corrected six years ago. The atlas's
  next paragraph, on the concealed drift, covers it. The reader's least certain score was C,
  where a 5 would make 63.
- T1 to T4 and T7 change what characters say or know. Stories 0011, 0019, and 0020 were each
  scored again after their fixes, and this one should be too.
- Sera Dask and Emmet Garrow stay `speculative` until their claims are reviewed separately.
- Section 10 of the review contract still lists the old text's faults for this story. The
  reader checked those flags and found that they no longer apply.

**Independence of this reader.** It reported opening none of the barred files and no git
history. It knew that earlier scores existed but had not seen them. It read a precedent that
also ends at 61/70, settled D before adding up, and said that it could not rule out some
anchoring. It skimmed short stretches near the ends of stories 0019 and 0022. I checked every
passage quoted in this section against the file.

## 15. Second rescore and promotion of story-0010

**Authorization.** The author approved applying the fixes in section 14, a rescore by a new
reader, and promotion if the story reached Promote: a total of at least 60, D of at least 4,
and no hard-gate failure.

**Text scored:** commit `053e7d5`, 4,676 words. In this section `0010:n` means a line in that
version. The promoted file has the same line numbers.

**What was applied:** T1 to T13. T14 was not, so "The institution had found a way to blame her
for remembering" stays. Two edits differ slightly from section 14. T7 reads "The first night,
I had dropped a stylus," so that Garrow's account keeps its starting point. T11 reads "it had
been in and out of there since third bell. It had not left a mark on the cloth."

| Criterion | First review | After revision | After T1 to T13 | Points | Evidence for the final score |
|-----------|--------------|----------------|-----------------|--------|------------------------------|
| A Metaphysical fidelity | 4 | 4 | 4 | 12 | Orientation is lost on the page, and no cost is refunded (0010:392-396, 684-685). Deductions: looking makes a colleague "heavier" (0010:234), which the bible says only of corridors, and Garrow's hand resets the seam at no stated cost (0010:523-524). |
| B Bible compliance | 5 | 5 | 5 | 15 | Nothing locked is touched. |
| C Tonal fidelity | 3 | 4 | 4 | 8 | A physical sign in every scene. Deductions: a retort (0010:306) and a narrator's verdict (0010:330). |
| D Craft and structure | 2 | 4 | 4 | 8 | See below. |
| E Cross-canon coherence | 4 | 5 | 5 | 10 | No contradiction, no story prerequisite, and both character profiles match the prose. |
| F Repository hygiene | 4 | 4 | 4 | 4 | Events match the chronology. Deductions: one inaccurate event note (0010:125), and no link back from the Core's or the Consortium's file. |
| G Canon value | 2 | 4 | 4 | 4 | Gives the Consortium's concealment a face and leaves the cause of the drift open. |
| **Total** | **51** | **61** | **61 / 70** | | |

Hard gates: PASS
Craft minimum: MET (D = 4)
Recommendation: **Promote**, with one point to spare and no required fix

**Why D is 4.** Every scene ends in a changed state. The rule of looking away is planted, fails
to certify the seam, and then convicts Garrow. The last image changes the relationship and does
not summarize it. **Why not 5.** The obstacle at the climax depends partly on Sera leaving out
things she knows and never promised to hide.

**How firm this is.** Two readers gave the same total and the same score on every criterion, on
two versions, without seeing each other's work. The margin is still one point. A drop of one in
A, B, C, D, or E would put the total at 58 or 59. The second reader named A as the least
certain score. A at 3 would make 58, and A at 5 would make 64. This reader could also see that
promotion was hoped for, and said it set that aside.

**Nearest stories.** Story-0020: one full match of five and one partial. Story-0017: one full
and two partial. The threshold is four.

### What the promotion changed

- **Prose:** nothing. The promoted text is byte for byte the text that was scored. SHA-256 of
  the text after the frontmatter:

```text
13729f67c8be83a379b3ab5e9d22683df74c589ca66e06af5c1cae7867e62df8
```

- **Manuscript frontmatter:** the tier and status fields, `retrieval_role`, the tier of its
  seven events, and `metadata.modified`. The original formatting was kept after confirming that
  its parsed values match the promotion tool's output.
- **One metadata correction before the text locked.** The note on the sixth event said that the
  sealing stops because the crew learns the drift is spreading. In the prose it stops at Sera's
  warning, so the note now says that. Garrow's readings are what get the tier cleared.
- **Events:** the seven stay local. No other story refers to them, so none was added to
  `data/timeline/events.yaml`.
- **Lists:** `stories/README.md`, `docs/STORY_OPPORTUNITIES.md`, and
  `docs/EDITORIAL_REVISION_PLAN.md` now count the story as primary canon.
- **Review contract:** its notes on story-0010 were out of date and have been replaced.

### What it did not change

- `char-0014` Sera Dask and `char-0033` Emmet Garrow stay `speculative`. Each needs separate
  approval, and both are now listed in `docs/governance/provisional_profiles.md`.
- No mechanics, lore, faction, atlas, or map file changed.

### What this locks for the drafts

- **Story-0014** shares Garrow's argument that telling frightened people the truth can bring a
  station down (0014:221-223, 273-274, 525). It has to give its version a different basis or a
  different outcome, as well as giving up its praise of chalk (0014:836-839).

### Weak rows left in the text

The reader found no failing row. These are the ones it called weak that matter most.

- **What Sera leaves out.** The lead asks whether the seam is getting worse. Sera knows from
  the captures that it is (0010:204), but says only that there are six nights of pictures. The
  obstacle holds because the lead needs a name as well as a trend (0010:628-629).
- **Seams not counted.** By Garrow's readings two seams were wrong when Sera looked, and three
  when the lead did (0010:721-723). Each mentions only the one in front of them.
- **The white mark.** It does not brush off, and he had been behind the pipe for six nights, yet
  Sera had "never before seen anything on his jacket" (0010:258-259).

### Optional wording, not applied

None is required. Any of these would now be an edit to primary canon and needs the author's
approval.

| Line | Current | Proposed |
|------|---------|----------|
| 258-259 | "jacket, and she had never before seen anything on his jacket." | "jacket. Until that week she had never seen anything on his jacket." |
| 583 | "nobody had called her" | "nobody else had called her" |
| 609 | "She got down into it" | "The lead got down into it" |
| 624 | "In my file. It's locked." | Sera gave her the drawing. The lead turned it over, to see who had signed it, and gave it back. "The pictures are in my file," Sera said. "It's locked." |
| 633 | "There are six nights of pictures," she said. "I saw it myself yesterday." | "There are six nights of pictures," she said. "It gets worse. I saw it myself yesterday." |
| 639 | "Then it's yesterday," said the lead. "One look isn't worse. One look's just a look." | "Then they're nobody's," said the lead. "I can't get people out of bed on nobody's pictures. One look isn't worse. One look's just a look." |
| 649 | "bent, put his left shoulder to the pipe, and looked at the seam." | "stooped into the gap with his left shoulder to the pipe, and looked at the seam." |
| Atlas, faction | No link to this story. | Add `story-0010` to `cross_refs.stories` for the Core and the Consortium. |

(The changes at 633 and 639 were approved later, and section 16 records them.)

The changes at 633 and 639 go together and are worth the most. They let Sera say that it is
getting worse, and they make the missing name the whole obstacle. The wording is mine. The
reader's version has Sera say one seam became two and the lead count three, and that would give
the lead the trend she asks for with no reason left to refuse.

## 16. Wording change to story-0010 after promotion

On December 24, 2026, the author approved the paired change that section 15 lists for lines
633 and 639, and it was applied. After a new reader checked the scene, the author also
approved a shorter form of the lead's reply. The table shows the final text.

| Line in section 15 | Before | After |
|------|--------|-------|
| 633 | "There are six nights of pictures," she said. "I saw it myself yesterday." | "There are six nights of pictures," she said. "It gets worse. I saw it myself yesterday." |
| 639 | "Then it's yesterday," said the lead. "One look isn't worse. One look's just a look." | "Then they're nobody's," said the lead, "and all I've got is yesterday. One look isn't worse. One look's just a look." |

**Why.** The lead has just said that she would clear the tier if the fault is getting worse.
Sera knew that it was, had promised to hide only Garrow's name, and said nothing. Now the
missing name is the whole obstacle. This closes the first weak row in section 15.

**What else changed:** `word_count` is 4,685, and `metadata.modified` is updated. Lines after
633 move down by one, and lines after 639 by two. No event, profile, or summary needed an edit.
SHA-256 of the text after the frontmatter:

```text
e60f361f03bb13f9cfa153cb1aed9e432c2180f50e8d5ad7a2608675b4c70b74
```

**Check by a new reader.** The reader read the whole story, judged the scene, and only then
compared the original wording with section 15's, without being told which was newer.

- The reader preferred section 15's wording, at about 70% confidence. It called Sera's silence in
  the old one "a real fault" and found that the new one "introduces no logic fault."
- **The cost was repetition.** The lead made her point twice, "nobody's" and then "nobody's
  pictures," and "get people out of bed" repeated her previous speech.
- The old line "Then it's yesterday" was the best in either version, and it was gone.
- The reader had seen the new wording in place first, and said that this may have favored it.

The story was not scored again. The 61/70 in section 15 belongs to the earlier text.

**The shorter reply.** The reader proposed it to fix the repetition and bring back
"yesterday," and was about 80% sure that it beats both versions. The author approved it the
same day.

| Section 15's wording | Final |
|---------|----------|
| "Then they're nobody's," said the lead. "I can't get people out of bed on nobody's pictures. One look isn't worse. One look's just a look." | "Then they're nobody's," said the lead, "and all I've got is yesterday. One look isn't worse. One look's just a look." |

The final wording is the reader's own. No reader has read it in place.
