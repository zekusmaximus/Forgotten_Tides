# Canon Promotion Review: Story 0014

This review scores draft story-0014, *The Public Weight of a Private Lie*, and answers one
question: does it need a revision or a new premise?

**Answer: a revision, and a structural one.** It scores **42/70 with D = 2**, which is
**Hold**. The premise is sound. The events do not yet carry it.

- **The title's promise is missing.** The public bulletin is mostly honest, and the one flat
  lie, Mael's "No" to his mother, never gains any public weight.
- **Nobody pays.** The harm is described, but it does not happen to anyone the reader meets.
- **The climax has no opposition, and the ending returns to the first scene.**
- **What works is worth keeping:** the station that shortens public sentences until the
  warnings fall out, and the call from Mael's mother.

No manuscript, profile, or canon file was changed. Citations such as `0014:628` give a line in
that story's `manuscript.md`.

## 1. Scope and baseline

- **Story:** story-0014, `draft` / `draft` / metadata.status `draft`.
- **Commit:** `e424e8c`.
- **Checks:** every step of `npm run validate:ci` passed, with 0 hard failures and 0 soft
  warnings.
- **Compared against:** primary stories 0001, 0010, 0017, and 0020, and draft story-0016,
  which lists 0014 as a prerequisite.

## 2. Summary table

| ID | Title | Total | Hard gates | Craft (D) | Final recommendation | Fixes | Depends on |
|----|-------|-------|------------|-----------|----------------------|-------|------------|
| story-0014 | The Public Weight of a Private Lie | 42 / 70 | PASS | 2 | **Hold** | 4 revisions, 9 fixes | primary canon only |

An independent reader scored craft at 3, "at the bottom of the band." That would make the total
44, which is still Hold. Both reads agree that wording alone cannot bring craft to 4.

## 3. Hard-gate failures

None. Two points were close enough to check:

- **Fear that speeds collapse is not a new law.** The locked faction profile says that panic
  "would accelerate the very collapse it is trying to prevent"
  (`factions/Heliodrome_Authority.md:62`).
- **A repeated sentence that steadies a floor (0014:436) is allowed.** Institutional and
  cultural memory stabilizes stations (`mechanics/MEMORY_PHYSICS.md`, section 1.1).

## 4. Recommended order of work

1. **Revise 0014** along the lines of section 7.
2. **Then review 0016.** It quotes 0014's bulletin and shares its cast, so its text depends on
   what 0014 becomes.

## 5. Cross-story register

### Nearest stories

| | 0014 (draft) | 0016 (draft) | 0017 (primary canon) |
|---|---|---|---|
| **Premise** | A calming public sentence hides damage | The same sentence hides damage on a map | A clean public chart hides a pilot's burned anchor |
| **Opponent** | An unnamed, tired director | The same director, and the route board | An unnamed, tired supervisor |
| **Climactic act** | Seals a true record with a witness and a stone (701-731) | Seals a memory in a stone, with a witness, to correct the record (527-619) | Signs the correction into the ledger (794) |
| **Cost** | A detail of a childhood memory with his mother | A childhood memory with her mother | His standing |
| **Final image** | At his desk, starting the next bulletin | At her desk, before the next route update | In the records room, with the ledger |

- **Against 0016: five matches of five.** Some of that is natural in a sequel. The climax, the
  cost, and the final image are not.
- **Against 0017: four of five.** The contract treats four as a finding, and 0017 is locked, so
  0014 yields.
- **Against 0020: about three of five.** See the register below.
- **0014 also follows the shape that `docs/STYLE.md` section 16 asks writers to avoid,** almost
  point for point.

### Contradiction and sameness register

| Item | Evidence | Finding and proposed treatment |
|------|----------|--------------------------------|
| The argument against telling people | 0014:272-274, 525; primary 0010:549-564 | **Correction to the earlier review.** The 0010/0020 review said 0014 must change this argument because 0010 now owns it. Canon already gives the belief to the Authority (`factions/Heliodrome_Authority.md:62`, `lore/POLITIES_AND_FACTIONS.md:172`), so 0014 may keep it. Garrow backs his with two deaths, though, and the director backs hers with nothing. |
| Opening | 0014:128-130; primary 0020:138-140 and 0010:168 | "The first report arrived" and "Mael Ivar noticed because" repeat 0020's first two paragraphs. Five other stories open on something arriving. The draft yields. |
| A detail lost from a memory at age twelve | 0014:645-650, 905-908; primary 0020:320-338, 728-741 | In 0020 the loss is the climax. Here it is decoration. The draft yields. |
| Chalk praised as the humble truth | 0014:838-839; primary 0020:243 | Cut the praise and keep the chalk. Story-0016 needs the line on the wall (0016:278). |
| Lines shared with 0016 | 0014:661-663, 786-787, 611; 0016:599-601, 220-221, 919 | The ledgers that approved undocked ships, the queue that did not look up, and "That is not what I asked." Keep the last in 0014, where it belongs to the best scene. |
| The trade lanes | 0014:228; `factions/Heliodrome_Authority.md:47` | The director says the lanes are "paused." The Authority's locked doctrine is that they "must not close." Reconcilable (F7). |
| One day after the rescue | 0014:175, 704; primary 0001:172, 195 | After Rell burns his last memory, "The station remembered itself." Here it is failing again a day later, with his ship still docked and unmentioned. See decision 2. |

## 6. Card

### story-0014 — The Public Weight of a Private Lie

Current tier: draft / draft / metadata.status draft
Hard gates: PASS
Craft minimum: CAPPED at Hold (D = 2)
Depends on: primary canon only (story-0001)
Depended on by: story-0016

**What it establishes:** On the Heliodrome, the day after the rescue in story-0001,
communications officer Mael Ivar (char-0018) broadcasts a calming bulletin. The station and its
people repeat it until it loses its warnings. Mael seals a private confession and goes on
writing bulletins. It would also lock a population of eighty thousand, which no canon source
gives.

| Criterion | Score | Weight | Points | Evidence |
|-----------|-------|--------|--------|----------|
| A Metaphysical fidelity | 3 | 3 | 9 | The compressed sentence is good physics. Two effects are weak. A palm on a stone puts the chairs right and nothing is spent (300-301). Mael's one loss is hedged and then taken back: "Not gone, perhaps. Not yet." (652, 908) |
| B Bible compliance | 4 | 3 | 12 | The dementia is not cured, and `bible_refs` are cited. Deduction: the stone, against the rule that any stabilization needs sacrifice or memory (bible section 7.7). |
| C Tonal fidelity | 3 | 2 | 6 | Grave and restrained, but the characters trade maxims under pressure (755-757, 767-769). |
| D Craft and structure | 2 | 2 | 4 | See below. |
| E Cross-canon coherence | 3 | 2 | 6 | No contradiction with primary canon. Several reconcilable tensions are in section 5. The floor that settles at no visible cost (436) also strains Mael's own profile (`characters/Mael_Ivar.md:45`). |
| F Repository hygiene | 3 | 1 | 3 | One `bible_refs` anchor does not resolve (109). The frontmatter puts the broadcast three hours in (48), but the prose gives twenty minutes (204). |
| G Canon value | 2 | 1 | 2 | The shortened sentence is a strong device for later stories. The rest repeats what 0017 has locked. |
| **Total** | | | **42 / 70** | |

**Recommendation: Hold.** The band and the craft minimum give the same result.

#### Why craft is a 2

1. **The lie is not a lie.** The bulletin admits soft walls and duplicated doors and asks people
   to report them (340-344). Its key sentence, that critical systems "are being held by active
   work," is true. Mael's sealed confession says the same: "The Heliodrome is held." (716) He
   still treats it as the lie (438).
2. **The real lie goes nowhere.** Mael tells his mother that he is not afraid (628). It is the
   best moment in the story, and nothing follows from it.
3. **The harm has no victim.** Three strangers get one sentence between them (495-499). The
   woman at Stairwell Nine "lost ten minutes. She says she can spare them." (803)
4. **The opponent always gives way:** on the bulletin (371), the line he adds on air (416), the
   staff answers (550, 562), and the next bulletin (879).
5. **The climax is unopposed.** Mael reads a confession to someone who was in the room when the
   decision was made (701-731).
6. **The ending restores the beginning.** He is at the same desk, with the same report, the same
   caller, and another draft due (900-912).

**The case for a 3:** the sentence cannot be recalled once it is out, he does lie to his mother,
and the sequence of events is clear. The reader put it at 65 to 35 for a 3 over a 2.

#### Tic counts

| Tic | Limit | Count |
|-----|-------|-------|
| One-line verdicts | 2 per scene | 27 in six scenes. Five scenes are over |
| Closing aphorisms | 1 per story | About 15, such as "fear was a poor engineer" (322) |
| Negation fragments | 1 per scene, never two in a row | Over in four scenes. Two in a row at 542, 726, and 908 |
| "The way a…" | 3 per story | 1 |

Mael, the director, and the witness also sound alike. With the tags covered, "That is not a legal
category" and "It is not a public one either" (694-696) could belong to any of them.

#### Ledger rows that fail

| Row | Lines | Problem |
|-----|-------|---------|
| The rumor | 498-499, 176, 404-419 | A clerk kept quiet because "the bulletin had said to avoid rumor." That phrase was only in the draft Mael rejected. The real bulletin asks for the very report she held back. "Accurate fear is not rumor" (503, 568, 811) therefore answers something nobody heard. |
| The mother's wall | 586, 594, 635, 741, 890 | The failing wall is in the sleeping room, and the kitchen is safe. Later it is the kitchen wall, "still wrong." |
| The sixth-watch bulletin | 423, 573, 851 | It is promised on air and never happens. |
| Stairwell Nine | 799, 449-475, 780 | Before first watch, a clerk says that it reopened "at second watch." The last second watch was before the stairwell was closed. |
| The transit board | 449, 457 | The board has "replaced" the warnings, and then Mael watches them fade. |
| The deadline | 204, 43-48 | The director allows "twenty minutes." The frontmatter puts the broadcast two hours after her call, and nobody in the story remarks on it. |

**Checked and sound:** the booth surviving "every drift event of the last week" (390), "two days"
(825), and the vendor's "no evacuation" (497).

**Contradictions found:** none with primary canon. See section 5 for the tensions.

## 7. Fix list

### Revisions

These change events, so they are restructuring under the contract. They need your approval, and
the result needs a new score.

**R1. Give the private lie its public weight.** Mael's "No" should be the sentence that spreads.

**R2. Give the director a name, a want, and a win.** She wants the elder residential blocks to
stay where they are. The people there remember the station whole, and their recitation is holding
the decks around them. That follows from the bible, section 3.3, and she could be right.

**R3. Replace the confession with an act in front of people.**

**R4. End somewhere other than the desk, on something that cannot be undone.**

One outline that does all four, built mostly from what is already on the page:

1. **Scenes I and II become one.** The report shows the elder blocks softening. Mael gets soft
   walls and duplicated doors into the bulletin. The director gets "residents remain in
   quarters." Mael's mother lives there, and he does not say so.
2. **The broadcast and the transit board stay,** without the closing maxims.
3. **The call stays almost word for word,** through "No."
4. **The "No" spreads.** His mother tells her corridor that her son is the voice on the pane, and
   that he is not afraid. Neighbors who had packed to leave unpack. By evening the wall there has
   written *HE IS NOT AFRAID.* This is the station's habit from scene I (160-167), applied to a
   private sentence.
5. **He goes to the block instead of the booth,** with the sixth-watch bulletin due. The neighbors
   quote him to himself. His mother asks again, in front of them, whether he is afraid, and he
   says yes. They panic, and the floor starts to go, so the director was right. Then his mother
   tells them that he never said "No" to her, and that she made it up. His word is good again,
   they follow it out, and she is the liar. He could correct her. He does not.
6. **The concourse at dawn.** His voice comes on and the queue settles. Nobody is standing near
   his mother. She turns to the clerk and asks whether it is true.

His mother has done this before. When he forgot his line at twelve, she nodded "as if the missing
line had been planned" (647-648).

| Design gate | Answer |
|-------------|--------|
| Want | To calm his mother and go back to work still thinking of himself as honest |
| Opponent | The director, who needs the elder blocks to stay and the voice to be believed |
| Climactic act | He goes in person, admits that he is afraid, and lets his mother take the blame |
| Price | His mother's name among the people she lives with, and her trust in him |
| Difference | A betrayal by silence, a cost that is not a memory, and a last image away from the desk. In 0010 the climax is a name spoken; here it is one withheld |
| Turn | The reader thinks the bulletin is the lie with weight. It is "No" |

This is a proposal and has not been scored. It keeps what 0016 relies on: Mael on the air, the
booth, the sentence on the wall, the chalk, and Stairwell Nine.

### Fixes

These apply to the current text. Some will be moot after a revision. Together they would make a
cleaner draft, but not a promotable one.

| # | Line | Current | Proposed |
|---|------|---------|----------|
| F1 | 499 | "since the bulletin had said to avoid rumor and she had not wanted to start one" | "since everyone said the systems were being held and she had not wanted to start a rumor" |
| F2 | 741 | "his mother in her kitchen, the wall behind her claiming to face vacuum" | "his mother in her kitchen, and the wall in the next room claiming to face vacuum" |
| F2 | 890 | "Kitchen wall still wrong. I am still here." | "Bedroom wall still wrong. I am still here." |
| F3 | 423 | "The next bulletin will follow at sixth watch." | "The next bulletin will follow at first watch." |
| F4 | 799 | "It remembered being open at second watch." | "It remembered being open, some time in the night." |
| F5 | 449 | "replaced three specific warnings with one public line:" | "wrote one public line over three specific warnings:" |
| F6 | 204 | "Public bulletin in twenty minutes." | "Public bulletin in two hours." |
| F7 | 228 | "The trade lanes are paused but intact." | "The trade lanes are slow, but they are open." |
| F8 | 109 | `#canonical-timeline-of-events` | `#1-canonical-timeline-of-events` |
| F9 | 480, 838-839 | "Public memory was macrogravity. It pulled." and "Chalk had the dignity of remaining itself until touched." | Delete both |

F1 also helps the story: the clerk's silence becomes the work of the shortened sentence.

## 8. Author decisions

**1. Which route for 0014?**

| Option | What it costs |
|--------|---------------|
| **A. Revise along section 7 (recommended)** | Roughly half the text would be new, mostly after the call. Needs a new score. |
| B. Apply the wording fixes only | Little work, but craft stays at 3 or below, so it cannot be promoted. |
| C. Leave it as a draft | Nothing now. Story-0016 stays blocked. |
| D. Retire it and move the board sequence into 0016 | Loses the call, which is the best scene, and 0016 needs rebuilding. |

**2. How soon after the rescue does it happen?** As written, promotion would lock the station's
relapse at one day after Rell burns his last memory.

- **Later (recommended):** a week or more, after his ship has gone. It changes about three lines
  and leaves the locked sacrifice some value.
- **The next day:** bleaker, and allowed by the bible. The story should then say that the ship is
  still docked.

**3. Does the sealed confession survive a revision?** Mael's profile lists it as an invariant
(`characters/Mael_Ivar.md:43`). The profile is speculative, so either answer is open.

- **Drop it (recommended)** and update the profile. An honest record would soften the ending.
- **Keep it as two or three lines,** and leave the profile alone.

## 9. Method note

- I read the story, its linked profiles, the bible, the memory and anchor mechanics, the style
  guide, and stories 0001, 0010, 0016, and 0020 in full for this review.
- I read story-0017 only in part: the opening, extracts of the supervisor and signature scenes,
  and the ending. I searched the pilot manual, the lore files, and the lexicon for what they say
  about the Heliodrome and civic memory, and did not reread them in full.
- I fixed my scores before opening the independent reader's report and did not change them.
- The reader had not seen my notes or any earlier review. It found the same main faults and
  proposed a similar repair. It also found the transit board row. The step in which his mother
  takes the blame is mine.
- Every quotation was checked against the file.
