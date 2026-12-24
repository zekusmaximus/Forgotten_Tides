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

**Update, later the same day:** the author approved the revision, and it is recorded in
section 10. The scores and line numbers in sections 1 to 9 belong to the text at commit
`e424e8c`. The revised story is scored in section 11: **59/70 with D = 4, Promote after fixes.**
After those fixes a second new reader scored it at 61/70, and it is now `primary_canon`
(section 12). Section 13 records three wording changes made after the promotion.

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

## 10. Revision of story-0014

On December 24, 2026, the author was asked whether to revise story-0014 along the outline in
section 7, set at least a week after the rescue and without the sealed confession. The answer
was: **"Revise 0014 that way."** That settles all three decisions in section 8. It did not cover
a new score or promotion, and the story is still `draft`.

### What changed

| Item | Result |
|------|--------|
| R1, the private lie | Done. Linnet tells her corridor what Mael said, the neighbors unpack, and the wall writes *HE IS NOT AFRAID* (509). |
| R2, the director | Done. Hedda Brannic gets her line into the bulletin, gets one good evening out of Mael's lie, and is right that people will run. |
| R3, the climax | Done. Mael says yes in front of sixty people (569), and his mother takes the blame. |
| R4, the ending | Done. It ends in the queue, with his mother checking his bulletin with somebody else. |
| Timing | Eleven days after the rescue, eight days after the ship left. |
| The sealed confession | Gone, along with the permit archive scene. Mael's profile now says that no such record exists. |
| F1 to F9 | Done, or cut with their passages. |
| The free stone correction | Gone. When the chairs turn around, the three of them get up and turn them back. |
| Tics | Negation fragments and closing aphorisms are down to none that I can find. Paragraphs of eight words or fewer, outside dialogue, fell from 79 to 14. |

The story is 5,269 words, up from 4,480. Of 210 paragraphs, 29 are unchanged word for word, mostly
in the call.

### Where the revision goes beyond the outline

- **The station drops one word.** When Mael says yes, the wall does not go blank. It keeps its
  habit of shortening things and loses the NOT, so the corridor reads *HE IS AFRAID* (574). This
  is the thing Brannic warned about: fear that has been given public weight.
- **He says no three times.** The first is to Brannic, who asks whether there is anything else on
  Deck Three (257). The second is to his mother (396). The third is to Brannic again, who asks the
  same question about the report that blames her (696).
- **Brannic knew.** She had seen his mother's door on the list, and she would have moved her if he
  had asked. He was proud of not asking.
- **Somebody pays whom the reader has met.** A key-cutter stays in a storage bay because Mael said
  there was no evacuation. He tells Mael his name, and Mael does not catch it. He comes out of the
  market without it, and Mael cannot help him.
- **His mother loses more than her neighbors.** Brannic marks her route card and bars her from
  recitation, because this is a station where a false sentence can end up in a wall.
- **The clerk knows.** She is the one person his mother can ask, and the last scene depends on it.
- **He has one more chance.** At dawn everyone is out, the reason for keeping quiet is gone, and
  the man from Twelve hopes that somebody has spoken to her. Mael says he hopes the boy is warm
  enough (738).

### Design gate

- **Want:** to get through the day as the honest man in the building.
- **Opponent:** Hedda Brannic. She needs the elders in their chairs because the east market is
  standing on their recitation, and the market is lost when they stop.
- **Climactic act:** he tells the truth, it fails, and he lets his mother take the blame for the
  lie so that people will follow him.
- **Price paid by others:** his mother's name, the key-cutter's, one woman's leg, the market, and
  whatever the residents recite on the way out.
- **Turn:** the bulletin was never the lie with weight.
- **Against the most repeated shape** (`docs/STYLE.md`, section 16): the superior is named and wants
  something concrete, nothing is written down as an act of conscience, and the last image is two
  people going through his words without him.

### Ledger rows that forced a change

- **The doors.** The stair was twenty doors away in one line, and the numbers did not allow it. It
  is now thirty from Eleven in both places, at the high end of forty.
- **The cot.** A reader would ask why it was not simply moved to the kitchen. The clerk now says
  that she tried (441).
- **The market.** "Nearly all of them" implied deaths that nobody mentioned. It is now everyone but
  the key-cutter.
- **Deck numbers.** The elder blocks are on Deck Three. Deck Six belongs to story-0016, and "Deck
  four is residential" is a refrain in story-0005.

### New facts for the author to accept or change

- **Hedda Brannic** (`char-0034`) and **Linnet Ivar** (`char-0035`) have `speculative` profiles.
  Mael's has been rewritten to match, and is still `speculative`.
- **The director before Brannic** was found after the rescue in his own office, asking whose it was.
- **Deck Three** has about four hundred elder residents, whose evening recitation holds up what is
  above them. By the end the south corridor's forty sleeping rooms and the east market are gone.
- **The west lifts** lost their doors because everybody said that they were closed.
- **A voice can bring back a stair.** The corridor fails when people stop believing what Mael has
  said, and it recovers when they believe him again. I read this as civic memory acting on a
  structure (`mechanics/MEMORY_PHYSICS.md`, section 1.1), paid for by the residents' recitation. It
  is the strongest use of that rule so far, so it is worth a deliberate yes.
- **Eighty thousand residents** is still in the text (204), and no canon source gives a number.

### Effect on story-0016

It still works. Mael is in post, and the booth, the sentence on the wall, the chalk, Stairwell
Nine, and the witness are all where 0016 needs them. The two shared lines about undocked ships and
the queue that does not look up are now only in 0016. The director there has no name, and I have
not decided that she is Brannic.

### Weak points to test in a new score

- **Length.** It is over 5,000 words, and the Deck Three scene is about 1,580 of them.
- **Story-0010 is still near.** Both stories clear people out of a failing place, and in both
  somebody holds a door for them (0010:734-735, and the stair door here). The acts at the center
  are opposites, but a new reader should say whether the scenes feel alike.
- **The narrator** may sound too much like the narrators of 0010 and 0020, which I also revised.
- **His mother's lie works quickly.** The scene depends on the reader accepting that sixty people
  would rather blame her than doubt him.
- **Brannic's error is only implied.** She meant to move people from behind twenty-three doors, and
  forty went. Nobody in the story says so.
- **I wrote both this review and the revision,** so this section is not an independent opinion.

## 11. Rescore of story-0014 after the revision

Text scored: commit `8df6581`, 5,269 words. In this section `0014:n` means a line in that
version. The author asked for the rescore. The scorer was a new reader, because I wrote both the
review and the revision.

| Criterion | Before | Rescore | Points | Evidence for the rescore |
|-----------|--------|---------|--------|--------------------------|
| A Metaphysical fidelity | 3 | 4 | 12 | Failure runs in the canonical order: the sentence, then the arrow and the looping corridor, then the floor (0014:571-593). Costs are shown and stay paid. Deduction: Brannic says recitation holds up what is above it (0014:235), and no mechanics file explains why only above. |
| B Bible compliance | 4 | 5 | 15 | The station gets worse, every rescue is paid for, and the right sections are cited. |
| C Tonal fidelity | 3 | 4 | 8 | Restrained and subtextual. Deduction: `docs/STYLE.md` asks for rare humor, and scenes I and II have several dry jokes. |
| D Craft and structure | 2 | 4 | 8 | See below. |
| E Cross-canon coherence | 3 | 4 | 8 | No contradiction. Deduction: the clerics who recite for whole stations are never mentioned. |
| F Repository hygiene | 3 | 4 | 4 | Deduction: `references` is a copy of `cross_refs`. |
| G Canon value | 2 | 4 | 4 | Brannic's map of loads, the elders, and the marked route card can carry later stories. |
| **Total** | **42** | **59 / 70** | | |

Hard gates: PASS. No new law. Walls that take up repeated sentences trace to
`mechanics/MEMORY_PHYSICS.md`, sections 1.1 and 2.1, and to the bible, section 3.3.
Craft minimum: MET (D = 4)
Recommendation: **Promote after fixes.** The total is one point below the Promote band. Every fix
is wording or metadata.

**Why D is 4.** Every scene ends in a changed state. The nod is planted at the end of scene III
and changes its meaning when it comes back (0014:409, 627). Brannic's question comes back too
(0014:251, 692), when both of them know the answer. She is right often enough to be a real
opponent.

**Why not 5.** Scene II is more a run of consequences than a choice with a cost. Three lines
explain what was shown (0014:620, 650, 689). One doubt about the crowd is left open (U5 below).
**Why not 3.** No scene is slack, the ending is not soft, and three such lines in 5,269 words are
not a habit.

**What the reader understood unaided.** Reading the prose alone, the reader gave the intended
account of what Mael wants, what he does, and who pays, including his chance to clear her name at
dawn.

### The weak points from section 10

- **Length.** Attention dipped once, between the transit board and the storage bay (0014:302-342).
  The Deck Three scene did not drag.
- **Story-0010.** It is the nearest story, with about two matches of five. The threshold is four.
  The held door is a minor echo. Stories 0016 and 0020 have about one and a half each.
- **The narrator** is clearly distinct from story-0020's, and related to story-0010's but
  distinguishable.
- **His mother's lie.** It works, except for U5. The reader guessed that she would take the blame
  as soon as she spoke, and says that this cost nothing, because the question becomes whether he
  will let her.
- **Brannic's error** was not raised.
- **The stair that comes back** was not raised as a problem.

### Required fixes

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| U1 | 421 | "A little later the Deck Three clerk came up to his office, by the stair." | "Toward sixth watch the Deck Three clerk came up to his office, by the stair." | A failing ledger row. A watch is about three hours, and two of them go missing between fifth watch and the bulletin. |
| U2 | 719-720 | "On the far wall the station had been at work in the night, and had got his sentence down to five words." | "On the far wall the station had been at work on his sentence in the night, and had got the critical systems out of it altogether." | A failing ledger row. The transit board's version was already five words long (0014:304). The new wording is mine. |
| U3 | 245 | "and something else to hold the market up with. I need a week." | "and something else to hold the market up with. Every cleric we have is on the arrays. I need a week." | Clerics hold stations against drift (`lore/POLITIES_AND_FACTIONS.md:49`), and they were on this one eleven days earlier (0001:178). |
| U4 | 27-40 | `references` repeats `cross_refs` | Keep `char-0018`, `loc-0001`, `fact-0007`, `mech-0001`, and `story-0001` | The two lists must be recorded independently. The copying is my mistake. Mael's profile needs the same correction. |

### Optional fixes

| # | Line | Change | View |
|---|------|--------|------|
| U5 | 608 | After "I told you the other thing." add: "He did not say so when he came in, because he did not like to say it of me." | Apply. It is the most useful of these. Minutes earlier the man from Twelve said "you'd tell your own mother" (0014:525), and Mael walked past him without a word. |
| U6 | 669 | "The market went at the same time as the chairs," becomes "You'll have heard the market," she said. "It went at the same time as the chairs. | Apply. He was leading people up a stair beside it. |
| U7 | 602 | "in thirty years" becomes "in twenty-five years" | Apply. He lived there until he was nineteen. |
| U8 | 650-651 | Cut "It was costing them." | Apply. The next sentence shows it, and the barometer confirms it. |
| U9 | 292 | "From the office window" becomes "Afterward, from the office window," | Apply. He was in the booth a line earlier. |
| U10 | 645 | After "there was the door." add: "The sentence over the coats had not changed, and nobody was reading it." | Apply. The wall is otherwise forgotten. |
| U11 | 235 | "whatever's above them stays where it is" becomes "whatever's around them stays where it is" | Apply. It removes the reader's deduction under A. The wording is mine. |
| U12 | 222 | "Residents should remain in their quarters." becomes "Residents should remain in their quarters when they are not at work." | Apply. The bulletin he reads has the longer version. |
| U13 | 141, profiles | Limit the claim that every steadying shows its cost. In Mael's profile, add his mother to those who know. In Linnet's, "the one person there who knows" becomes "the one person there, apart from her son, who knows." | Apply. Metadata only. |
| U14 | 380 | "That is not what I asked." becomes "I asked you whether it was true." The line is also in draft story-0016 (919) and locked story-0019 (305). | **Keep the line.** The call is built on it, and story-0019 uses it for something else. Change it in 0016. |

### Before promotion

- **59 is one point short.** The reader's least certain score was E, where a 5 would make 61. U3
  answers the reason for that deduction. A strict reading of A would be 3, for 56, and the
  recommendation would be the same.
- **Landing the fixes does not raise the score by itself.** U3 and U5 change what characters say,
  so the story should be scored again.
- Mael Ivar, Hedda Brannic, and Linnet Ivar stay `speculative` until their claims are reviewed
  separately.
- `atlas/Heliodrome.md` is canonical and records neither the lost market nor the lost corridor.
  Whether to add them is a separate choice for the author, after promotion.
- Section 10 of the review contract still lists the old text's faults for this story. The chalk
  flag no longer applies. The other, that telling people about a fault can bring a building down,
  is now something the story tests.

**Independence of this reader.** It reported opening none of the barred files and no git history.
It could see that the story had been revised and scored before, but not the scores or anyone's
opinion of it. It read eight stories in full and only the summaries and endings of eleven others,
so its search for repeated images is weaker there. I checked every line cited in this section
against the file.

## 12. Second rescore and promotion of story-0014

**Authorization.** The author approved applying the fixes in section 11, a rescore by a new
reader, and promotion if the story reached Promote: a total of at least 60, D of at least 4, and
no hard-gate failure.

**Text scored:** commit `99b1838`, 5,320 words. In this section `0014:n` means a line in that
version. The promoted file has the same line numbers.

**What was applied before scoring:** U1 to U13. U14 was not, so the mother's "That is not what I
asked" stays.

| Criterion | First review | After revision | After U1 to U13 | Points | Evidence for the final score |
|-----------|--------------|----------------|-----------------|--------|------------------------------|
| A Metaphysical fidelity | 3 | 4 | 4 | 12 | Text fails first, then the stair and direction, then the rooms (0014:582-586, 700-702). Deduction: recitation in the evenings costs the reciters their walls (0014:236), while recitation on the way out costs them memories (0014:649-651), and the difference is not explained. |
| B Bible compliance | 4 | 5 | 5 | 15 | The station is not cured, and each large steadying is paid for. |
| C Tonal fidelity | 3 | 4 | 4 | 8 | Deduction: about eight dry jokes, where the style guide asks for few. |
| D Craft and structure | 2 | 4 | 4 | 8 | See below. |
| E Cross-canon coherence | 3 | 4 | 5 | 10 | No contradiction found. The first reader's reason for a 4, the missing clerics, was fixed. |
| F Repository hygiene | 3 | 4 | 4 | 4 | Deduction: no place, faction, or lore file records the new facts about the station. |
| G Canon value | 2 | 4 | 4 | 4 | Brannic, Linnet, and the clerk can carry later stories. |
| **Total** | **42** | **59** | **61 / 70** | | |

Hard gates: PASS
Craft minimum: MET (D = 4)
Recommendation: **Promote**

**Why D is 4.** Every scene changes something that cannot be undone. The climax turns twice, and
each turn has a cause on the page. **Why not 5.** Scene II makes one point four times, and the
largest loss, the market, happens out of sight. **Why not 3.** No scene is slack, the ending is
not soft, and three explaining sentences are not a habit.

**How firm this is.** The margin is one point. A drop of one in A, B, C, D, or E would put the
total at 58 or 59. The two readers of the revised story agreed on every criterion except E. The
second reader named C as the least certain score, where a 5 would make 63, and A as the main risk,
where a 3 would make 58. This reader could also see that promotion was hoped for, and said it set
that aside.

**Nearest stories.** Story-0010: two full matches of five and two partial. Story-0020: three
partial. The threshold is four.

**Where the readers differ.** The first found this narrator clearly distinct from story-0020's.
The second says that he notices different things but sounds the same, and that stories 0010, 0014,
and 0020 read in a row sound like one narrator. That is not a fault in this story. It is a reason
to give the next one a different voice.

### Two corrections made after scoring

The reader found two failing ledger rows, so both were fixed before the text locked. The promoted
prose therefore differs from the scored prose in these two sentences, and in nothing else.

| Line | Scored | Promoted | Reason |
|------|--------|----------|--------|
| 700 | "They were all up by the middle of the night" | "The rest were all up by the middle of the night" | The sentence goes on to say that none of them had run. In the first group, the man from Twelve did (0014:585-586). |
| 754 | "His mother heard it through to the end with her head a little on one side." | "His mother listened to it with her head a little on one side." | The bulletin ended here and then ended again in the last sentence (0014:768). |

### What the promotion changed

- **Prose:** only the two sentences above. SHA-256 of the text after the frontmatter:

```text
d6e9b6b565405ae1abff35e5dd31f70dbbfe4eda330c311fcd4a33f7ef1ff2ff
```

- **Manuscript frontmatter:** the tier and status fields, `retrieval_role`, and the tier of its
  six events. The original formatting was kept after confirming that its parsed values match the
  promotion tool's output, apart from the modification time. One note no longer calls
  story-0016 a draft, so that it cannot go stale.
- **Two profile lines:** Linnet's and Mael's profiles said that the whole corridor was gone. Only
  the sleeping rooms are.
- **Events:** the six stay local. None was added to `data/timeline/events.yaml`.
- **Lists:** `stories/README.md`, `docs/STORY_OPPORTUNITIES.md`, and
  `docs/EDITORIAL_REVISION_PLAN.md` now count the story as primary canon.
- **Review contract:** its notes on story-0014 were out of date and have been replaced.

### What it did not change

- `char-0018` Mael Ivar, `char-0034` Hedda Brannic, and `char-0035` Linnet Ivar stay
  `speculative`. Each needs separate approval, and all three are now listed in
  `docs/governance/provisional_profiles.md`.
- `atlas/Heliodrome.md` still records neither the lost market nor the lost rooms.
- The Heliodrome plate follows a rule of showing primary canon only
  (`design/map/CARTOGRAPHIC_BRIEF.md`, Q29), and that entry still calls this story's deck details
  a draft. They are now eligible to be drawn. Whether to draw them is the author's choice.

### What this locks for draft story-0016

- The east market and forty sleeping rooms on Deck Three are gone, and about four hundred people
  have been moved. Story-0016 mentions none of this.
- It has to give up "That is not what I asked" (0016:919).

### Weak rows left in the text

- **The market.** "You'll have heard the market" (0014:669) refers to a sound that the corridor
  scene never records. This came from my own fix, U6.
- **Asking twice.** If his mother had been lying about his answer, why did she ask him again in
  front of everybody (0014:558-560)? Nobody wonders.
- **The last sentence.** Both readers had to work out who "They" are (0014:768).
- **The count of twenty-three.** Deck Three had stopped reporting, and the text does not say how
  Brannic knows (0014:416, 470).

### Optional wording, not applied

None is required. The first three are worth making, and it is easiest to do so before the
promotion is merged. (The author then approved those three, and section 13 records them.)

| Line | Current | Proposed | View |
|------|---------|----------|------|
| 588 | "The floor leaned." | "Overhead something heavy went over, and then a great many things went after it. The floor leaned." | Apply. It gives line 669 its sound, and puts the loss of the market in the scene. |
| 607 | "because he did not like to say it of me." | "because he did not like to say it of me. So I asked him again out here, where you could all hear him." | Apply. It closes the gap in her story. The wording is mine. |
| 768 | "They had got as far as the stairwells" | "The two of them had got as far as the stairwells" | Apply. Both readers stumbled here. |
| 526-527 | "On the other side of that wall" | "On the other side of the far wall" | Optional. |
| 689-690 | "She knew perfectly well what he had said at fourth watch. She had put it on this same pane" | "She had put the other answer on this same pane" | Leave. The reader needs to be sure that Brannic knows. |
| 670 | "It took a quarter of an hour, and we got them out" | "It took a quarter of an hour, and the clinic stair after it, and we got them out" | Leave. It adds a second loss that nothing later uses. |

## 13. Wording changes to story-0014 after promotion

**Authorization.** On December 24, 2026, the author approved the first three changes in the last
table of section 12, and then merging. They were made before the promotion reached `main`.

| Line in section 12 | Line now | Change | What it repairs |
|--------------------|----------|--------|-----------------|
| 588 | 588 | Added before "The floor leaned.": "Overhead something heavy went over, and then a great many things went after it." | "You'll have heard the market" now refers to a sound in the scene. |
| 607 | 608-609 | Added after "he did not like to say it of me.": "So I asked him again out here, where you could all hear him." | His mother's story now explains why she asked him twice. |
| 768 | 770 | "They had got as far as the stairwells" is now "The two of them had got as far as the stairwells" | Both readers had to work out who "They" were. |

- **Line numbers.** Citations in section 12 of lines after 588 are now off by one, and of lines
  after 607 by two.
- **Not scored again.** The 61/70 belongs to the text at commit `99b1838`. These changes answer
  three of the four weak rows in section 12. They were not made to raise the score, and no new
  score is claimed.
- **Facts.** No event, summary, profile, or place changes. The market was already lost at that
  moment (0014:669), and the corridor now hears it.

SHA-256 of the text after the frontmatter, 5,348 words. It replaces the one in section 12:

```text
aa1bf5cfc3f24eebc6200b27d8ecf9e58c693f44cf92d488a081519b8e043c1b
```
