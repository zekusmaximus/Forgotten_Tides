# Canon Promotion Review: Story 0003

This review scores story-0003, *The Tuner of Last Lights*, against locked canon. It was the last short story still in
draft.

**Update, December 25, 2026:** the author chose the rebuild, and [section 10](#10-rebuild-of-story-0003) records it.
Sections 1 to 9 describe the earlier text, and their line numbers refer to commit `785a1f6`.
[Section 11](#11-first-score-of-the-rebuilt-story-0003) scores the new text: **60/70 with D = 4, which is Promote.** Seven
wording fixes followed, and the story is now `primary_canon`.
[Section 12](#12-fixes-applied-and-story-0003-promoted) records both.

**Result for the earlier text: 41/70 with D = 2, so it is a Hold.** No hard gate fails. A second reader, who had not seen my scores, gave it 37
with the same craft score, which is also a Hold.

- **The story does not know whose memory is in the stone.** Everything turns on a stolen memory, and the text gives
  three different answers about who it was stolen from. The detail it shows points to an answer that nobody in the story
  considers: Mira herself.
- **The dilemma goes away for free.** We are told that without the stone Mira will die in fear. Indre refuses it, talks to
  her instead, and Mira dies quietly.
- **The refusal has no real opponent and no price.** The night sister says early on what she would have done. Indre then does it.
- **It is worth one rebuild,** because its worst mistake is also its best idea. Section 7 sets it out. If you do not want
  that, I would retire the story. I would not patch it.

Citations such as `0003:132` give a line in that story's `manuscript.md`. Bare line numbers mean 0003.

## 1. Scope and baseline

- **Story:** story-0003, `draft` / `draft` / `metadata.status: draft`.
- **Commit:** `785a1f6`.
- **Checks:** all 21 local checks passed, which cover every step of `npm run validate:ci`. There were 0 hard failures
  and 0 soft warnings, and no report names this story.
- **Compared against:** primary stories 0004, 0007, 0008, and 0021, and the passages about coerced memory in 0011 and
  0015.

## 2. Summary table

| ID | Title | Total | Hard gates | Craft (D) | Final recommendation | Fixes | Depends on |
|----|-------|-------|------------|-----------|----------------------|-------|------------|
| story-0003 | The Tuner of Last Lights | 41 / 70 | PASS | 2 | **Hold** | 1 rebuild, or 10 fixes | primary canon only |

## 3. Hard-gate failures

None. The device that looks risky is the "cut harmonic," a note that shows a memory was taken by force
(136-144). It passes, because primary canon already has it. In story-0015, coerced memories "catch on a cut note"
(0015:248-249). In story-0011, "Coercion left scars in the stone" (0011:471). `lore/MEMORY_ECONOMY.md:66-68` calls
such stones "unstable" and "damaged." It is damage that a tuner can hear, and not a reading of anybody's mind.

## 4. Recommended order of work

Nothing depends on story-0003, and it depends on no other story. It can be rebuilt, left, or retired without holding
anything up. Three records mention it: `atlas/Halix_Exchange.md:29` and `:145-146`, `atlas/Solace_Hospice.md:86`, and
map question Q18.

## 5. Cross-story register

### Nearest story: 0008, *The Reliquarist's Doubt*

| | 0003 (draft) | 0008 (primary) | Match |
|---|---|---|---|
| **Premise** | A tuner at a night bench hears something wrong in a stone meant for a family | The same | Yes |
| **Opponent** | None. A kind senior leaves the choice to her | None. A kind senior chooses not to ask | Yes |
| **Climactic act** | Refuses the stone and talks at a bedside | Seals the stone and burns a knot | No |
| **Cost** | Claims "a small piece of her own childhood" (388), but nothing is lost | Loses a childhood memory | Half |
| **Final image** | At dawn, at her bench under the doctrine on the wall, which she now reads better | At dawn, she stops under the doctrine on the lintel, which she now understands, and goes to bed | Mostly |

That is about three of five. Four would be a finding. It stays under only because the cost in 0003 is not real.

### Repeated from 0007, the other hospice story

| Repeated | 0003 | 0007 |
|----------|------|------|
| One line of doctrine on a hospice wall, dark with old smoke | 76-78 | 174-176 |
| Section V is called "Dawn Audit" | 328 | 520 |
| A clipped audit entry in italics, then the ledger is closed | 348-350 | 614-616 |

The draft may have come first. Its creation date is four days earlier. Story-0007 is locked, so the draft yields.

### Contradictions

Primary canon is favored in every row.

| Item | Evidence | Finding |
|------|----------|---------|
| The Synod destroys stones "for sport" | 244; `factions/Obsidian_Synod.md:56-58`; 0012:180-187, 236-238 | Canon makes the Synod sincere. Its members think that release is mercy, and one of them answers this kind of charge: "Hatred was hot. The work was cool." Olenne could be prejudiced, but the narration agrees with her at 298 and 358. |
| Halix "moves Synod stock" | 238-240; `atlas/Halix_Exchange.md:78-82, 145-146` | The canonical profile says that a Synod front there is an unproved rumor, and that this story's claims are not approved. |
| The Remembrancers were founded "in answer to" the Synod | 298 | No source says so. It would become canon in a subordinate clause. |
| A Continuity Cleric will find the letter | 358; `term-0022` | Clerics keep the liturgies of stations. Auditing stones is a Reliquarist's work (`term-0025`). |
| The stone would be safe to use | 294, 310; `lore/MEMORY_ECONOMY.md:66-68` | Lore says that coerced stones are unstable and "prone to causing drift." That is the best practical reason not to hold one to a dying woman's head, and nobody mentions it. |
| Telling a memory spends it | 388; 0004:608-612; `lore/theology/THEOLOGY_OF_MEMORY.md`, section 4 | In canon, telling strengthens. When Yenu recites her grandfather, the wall gets firmer. |

**Names:** "Tess" is a station here (182, 374) and the Halix broker in three primary stories. "Indre Vael" adds another
V surname, and it repeats half of Ostra-Vael.

## 6. Card

### story-0003 — The Tuner of Last Lights

Current tier: draft / draft / metadata.status draft
Hard gates: PASS
Craft minimum: CAPPED at Hold (D = 2)
Depends on: primary canon only (no story is listed)
Depended on by: none

**What it establishes:** Indre Vael tunes memory stones for the dying at an unnamed Remembrancer hospice. A
stone arrives for Mira Calvent, who has one night left, and Indre hears that it was cut from somebody by force. She withholds it,
sits with Mira, and tells her a memory of her own. Mira dies. Indre locks the stone away and writes the donor a letter
that will never be delivered.

| Criterion | Score | Weight | Points | Evidence |
|-----------|-------|--------|--------|----------|
| A Metaphysical fidelity | 3 | 3 | 9 | The one cost is stated and never shown, and canon says that it would not be a cost (388). The danger of a coerced stone is missing (294). After section II, no scene has a clear physical sign of coherence or decay. |
| B Bible compliance | 5 | 3 | 15 | No locked character, place, or rule is touched, and nothing burned is restored. |
| C Tonal fidelity | 3 | 2 | 6 | Quiet and grave throughout. But the talk in section III is an exchange of maxims (224-228, 248-254), and it ends on a creed (386-392). |
| D Craft and structure | 2 | 2 | 4 | See below. |
| E Cross-canon coherence | 2 | 2 | 4 | Six conflicts with canon in section 5. Each could be fixed with a sentence. |
| F Repository hygiene | 1 | 1 | 1 | Three named people have no profile. Five chronology entries have no `events` block (30-40). The factions and the Halix location are missing from both reference lists (13-26). One listed event is not in the story (35-36). "Cut harmonic" has no lexicon entry. |
| G Canon value | 2 | 1 | 2 | The trade in coerced stones is worth a story, and no primary story has one. This one adds little to what 0011 and 0015 already say, and it would lock the claims in section 5 by accident. |
| **Total** | | | **41 / 70** | |

**Recommendation: Hold.** The result is not close. It would need nine more points and a craft score of 3 to reach
Promote after fixes.

#### Whose memory is it?

| Line | What the text says | Whose memory that makes it |
|------|--------------------|----------------------------|
| 132 | A woman's voice calls "*Mira.*" The listener feels "a hand around hers, a sense of being seen and unhurried" | The child being called. She is called Mira |
| 132 | "the donor had clearly been someone close to her, someone whose voice the dying mind would lean toward" | The woman calling |
| 150 | "A woman, probably a mother or older sister" | The woman calling. Mira is eighty-three (152), so her mother or older sister would be older still, and Indre pictures the donor "still walking around" (194) |
| 152, 314, 340 | "someone else's love"; "it isn't anyone you knew"; "a stranger's afternoon" | Somebody who has no connection with her |

Canon has a rule for this. A personal memory has a viewpoint (0008:166; 0011:203-205), and the viewpoint is the donor's (0008:244).
The person whose hand is held lost the afternoon, and her name is Mira. So the donor is a stranger with the same
name, or she is the woman in room twelve.

Indre has done this work for twenty-two years, and she does not notice. She then writes to the donor, "I do not know your name" (354),
although the stone has just told her a first name. I do not think that this is a planted clue, because the narrator
says "stranger" in her own voice. But it is the most interesting thing in the story. The second reader found it independently.

#### Why craft is a 2 and not a 3

1. **The central choice costs nothing.** Olenne says, "Without a stone, she will die in fear" (182). The story's own
   summary says the same (12). Then Mira's breathing slows (322) and she dies between two people holding her hands (330).
   Both sides of the dilemma are honored, and no one pays.
2. **The ending is given away.** Olenne says that she would have "sat with Mira myself and held her hand through every
   hour of it" (224). That is what happens. She also doubts that it was right, and nothing ever tests the doubt.
3. **Nobody opposes Indre.** Somebody paid for the stone and told the courier that she would understand (88, 106).
   Who that was, and why they expected her to look away, is never asked again.
4. **Nobody asks Mira.** Indre tells a frightened woman that there is something that would help, that she cannot have it, and
   that "tonight will be harder" (310). The story takes this as honesty. It is also cruel, and the story does not notice.
5. **It ends five times:** the audit line (346-350), the letter (352-360), its two reasons (362-370), the closed
   door (376-382), and the doctrine (384-396). The door is the best of them.

**The case for a 3:** the scenes are in a sound order, the death is permanent, and section II is good. A 3 would not
change the result.

#### Tic counts

| Tic | Limit | Count |
|-----|-------|-------|
| "The way a…" similes | 3 per story | 8 (76, 90, 118, 128, 142, 224, 290, 380) |
| Quoted doctrine | Only when the story changes what it means | 4 (78, 156, 300, 386), and once more in paraphrase (390-392) |
| One-line paragraphs of narration | 2 per scene as verdicts | 29, with 9 in section IV and 10 in section V. Many are plain actions, but the last two sections run on them |
| Busy small gesture | Name it or cut it | "did the thing eyes do" (98); "did the small searching thing" (274) |
| Negated definition | 1 per story | 2 (128, 390) |

`docs/STYLE.md` uses line 390, "It was not a triumph. It was not a tragedy," as its own example of what to avoid.

#### Ledger rows that fail

| Row | Lines | Problem |
|-----|-------|---------|
| The donor | 132, 150, 152, 314, 340, 354 | See above. |
| The case | 290, 340 | Indre has the courier-case at her hip in room twelve. Afterward the stone is "still in the case where she had left it," at her bench. |
| The tuning ring | 110, 120, 270 | It is a halo that hangs over the bench and is lowered. In room twelve it is on her belt. |
| The death | 12, 182, 322-330 | It is promised as a death in fear, and it is a quiet one. |
| What refusing does | 244-248, 346 | They agree that a refused stone goes to the next buyer. Indre locks it in a drawer, which nobody had suggested. |
| Whom she sat with | 218-224, 366 | Indre insists that six weeks is "still knowing." By morning she has been "holding a stranger's hand." |
| The door | 260, 378 | It is "always open now," in Mira's last days. Then it is closed "for the first time in six weeks." |
| Halix | 12, 28, 100 | Indre objects that Halix is "on the outer ring." The frontmatter puts the hospice on the outer rim too. |
| The last walk | 370-382 | She gets up from her bench to start the dawn audit, passes room twelve, and "went on to her bench." The audit is never shown. |
| The doctrine | 300-302 | "The doctrine was specific." The line just quoted says nothing about theft. |
| Olenne's count | 172, 230, 254 | She finishes it and writes the number down. Then she "went back to her count." |
| The courier | 35-36, 82-108 | The chronology has Indre confront him three hours in. In the story he leaves before she opens the case. |

**What is good:** the two sour notes that she feels in her teeth (94), the account of a clean memory and a torn one
(142-144), the niece asleep with her thumb in the book (266), Mira's two unfinished questions (272, 288), and the cat who
"decided, for a season, that she belonged to Indre" (320).

## 7. Fix list

### The rebuild I recommend

Keep the hospice, the stone, the cut note, Mira, the niece, and the night. Change one fact: **the memory was cut from Mira.**

1. **The stone arrives.** Indre hears a woman calling *Mira*, a hand around hers, dry grass, and under them the
   cut. She lifts the ring at once. She has heard that note four times before, and she will not listen to any more of it. The
   hand is in plain sight for the reader, and Indre goes straight past it.
2. **Somebody wants it used.** Mira's elder daughter is on the line from a station that the corridor cannot reach
   this week. She bought the stone, and it cost more than she had. She did not know that it was cut. When Indre tells her, she says that
   whoever it was has already paid, and that her mother is frightened tonight.
3. **Mira asks for it.** Line 288 now stops at "Do you have —". In the rebuild she finishes: does Indre have her
   sister? Indre takes it for wandering.
4. **The climax.** Mira gets hold of the stone, and Indre takes it out of her hand.
5. **It costs what it should.** Indre stays and tells her about the courtyard, the chalk, and the cat. It helps
   for a while, and then it does not. Mira dies afraid.
6. **Morning.** The niece asks what was in the stone. Indre tells her about the dry grass and the woman calling. The
   niece knows it. Mira used to tell that one to everybody, and about a year ago she stopped. They had thought that it was
   the illness.
7. **The last image.** The niece asks to hear it. Indre lowers the ring, and a woman calls Mira in from the grass.

| Design gate | Answer |
|-------------|--------|
| Want | To have no part in that sound. She has caught it four times, and she is proud of that |
| Opponent | The daughter, by name, who wants her mother not to be afraid. She is right |
| Climactic act | She takes the stone out of a dying woman's hand |
| Price | Mira, who dies without it, and the daughter, who will have to be told |
| Difference | The lead is wrong and is not rescued. The motives are love and pride, not duty. Nothing is decided by an entry, a seal, or a letter |
| Turn | The reader thinks that the victim is a stranger a long way off. She is in the bed |

**Why it fits canon.** The rule about viewpoint is already locked. So is the limit: a person can listen to a stone of
their own, but it "could not put the lived memory back" (0021:367-368). Indre could not have
cured Mira. She could have let her hear her sister. Remembrancer hospices take people with failing memories
(`lore/POLITIES_AND_FACTIONS.md:150`), so a theft could easily pass for the illness. The instability of coerced stones
gives Indre a sound clinical reason, which makes her mistake a reasonable one. The story no longer needs the Synod, Halix, or a
Cleric, and four of the six conflicts in section 5 go with them.

**What it fills.** [Story Opportunities](../STORY_OPPORTUNITIES.md) asks for someone who is wrong, for an opponent
with a name and a want, and for love or pride as the motive. This has all three.

**What it risks:**

- **Fairness.** Readers must be able to look back and find the clue. An expert must also have a believable reason to miss it.
  Lifting the ring too soon is that reason, and it has to be played clearly.
- **Coincidence.** The daughter buys the one memory that was stolen from her own mother. That needs a cause, and
  there is a good one: she asked for a stone with her mother's name in it, and there was only one.
- **Story-0004.** It also has a stone at a deathbed. There the stone is heard and the old man dies content. The rebuild has
  to stay the reverse of that.
- **No guarantee.** Story-0018 had a full rebuild and three scores. It reached 59, and you retired it.

**What it costs:** most of sections III to V would be new. Indre, Mira, the niece, and the daughter would need profiles. Indre's surname
and the station called Tess should change.

This is a proposal and has not been scored.

### Fixes to the current text

These would make the story consistent, but not promotable. I estimate about 50, and craft would still be 2, which
holds it. The rebuild would replace nearly all of them.

| # | Line | Current | Proposed |
|---|------|---------|----------|
| F1 | 132 | "the donor had clearly been someone close to her, someone whose voice the dying mind would lean toward." | "somebody had gone looking for a stone with her name in it." |
| F1 | 150 | "A woman, probably a mother or older sister, in some warm afternoon, calling Mira's name. Someone had been made to give that up." | "A woman, probably a mother or older sister, in some warm afternoon, calling a child named Mira. That child had been made to give it up." |
| F1 | 354 | "I do not know your name." | "I know your first name, and nothing else." |
| F2 | 340 | "The stone was still in the case where she had left it." | "She set the case down and opened it." |
| F2 | 270 | "The tuning ring at her belt." | Delete |
| F3 | 190 | After "And you would refuse the stone anyway." | Add: "It was torn out of somebody. I can't promise you that it would hold." |
| F4 | 238 | "Halix moves Synod stock." | "Somebody there moves stock like this." |
| F4 | 244 | "Or it doesn't sell, and the Synod takes it as a tithe, and they unmake it for sport, because that is what they do." | "Or it doesn't sell, and somebody breaks it up." |
| F4 | 298 | ", and the Obsidian Synod had built a doctrine on it, and the Remembrancers had built their entire Order in answer to it" | Delete |
| F4 | 358 | "The Synod's chains of extraction"; "a Continuity Cleric" | "The chains of extraction"; "some later tuner" |
| F5 | 388 | "She had spent a night, and a small piece of her own childhood, telling a dying woman" | "She had spent a night telling a dying woman" |
| F6 | 366 | "holding a stranger's hand" | "holding Mira's hand" |
| F7 | 182, 374 | "the corridor from Tess"; "telling daughters in Tess" | "the corridor from their station"; "telling two daughters" |
| F8 | 382-396 | The walk back, the doctrine, and the verdict | Cut. End on the closed door |
| F9 | 12, 35-36 | "she must let the patient die in fear"; "Indre confronts the courier" | "she must refuse the patient comfort"; "Indre consults the night sister" |
| F10 | 13-40 | Empty lists and no `events` | Add an `events` block, `fact-0004`, `fact-0006`, `loc-0013`, and profiles and references for Indre, Mira, and Olenne. Give "cut harmonic" a lexicon entry |

## 8. Author decision

**Decided on December 25, 2026: option A.** See section 10.

**Which route for 0003?**

| Option | What it costs |
|--------|---------------|
| **A. Rebuild it around Mira's own memory (recommended)** | In effect a new story under the same title and ID, with new profiles and a new score. It may still fall short |
| B. Retire it | Nothing depends on it. The cut stone and the hospice could go on the opportunities list |
| C. Apply the fixes and leave it in draft | A cleaner draft that still cannot be promoted. I advise against it |

If you choose A, who cut the memory from Mira can stay unknown. The story only needs it to have happened before she came to the
hospice.

## 9. Method note

- I read story-0003 in full for this review, along with primary stories 0007, 0008, and 0021, and 0004 from line 422 to the end;
  the memory, anchor, and corridor mechanics; the factions, economy, and theology lore; the style guide; the profiles
  of the Synod, the Remembrancers, the Drift Clades, and Halix; the lexicon definitions; and the bible's red lines and
  tests. I checked 0011, 0012, and 0015 only at the passages cited.
- I fixed my scores and wrote the review, including the rebuild, before the second reader's report arrived.
- **We differ on two scores and by four points.** The reader gave A 2 and F 0, for 37. I gave A 3 and F 1, for 41. The other
  five scores are the same, and craft is 2 in both. A total of 37 falls one point into the lowest band, "Hold, consider sandbox or
  deprecate."
- **On F, the reader has the better case.** The rubric gives 0 when people named in the prose have no files. I have not
  changed my number.
- **On A, the reader worried that the cut harmonic is a device that proves consent,** which could fail the gate. I had not given
  the reader stories 0011 and 0015, where primary canon already has it. With those two sources I think that it passes.
- The reader added the last walk, the doctrine row, and Olenne's count. I checked each against the text. The reader also
  advised making the buyer somebody whom Indre has to refuse to their face, which the rebuild already does.
- **Limit on independence:** the reader ran inside this session and could see three of the author's messages. The reader
  reports that none of them named a target score.
- The quotations and line numbers were checked against the files.
- No manuscript, entity, lexicon, timeline, or lore file was changed.

## 10. Rebuild of story-0003

On December 25, 2026, I asked the author, "Should I rebuild story 0003 around the stone holding Mira's own
memory?" The answer was **"rebuild story 0003 around the stone holding Mira's own memory."** That settles section 8
as option A. It does not cover a new score or promotion, and the story is still `draft`.

### What changed

The text is new. It is 3,914 words, up from 3,656. The hospice, Indre, Mira, the great-niece with her thumb in the
book, the courtyard, and the cat are kept.

| Section 7 | Where it is now |
|-----------|-----------------|
| 1, the stone arrives | Section I. Indre listens to five seconds of forty. |
| 2, somebody wants it used | Section II. Dorit Calvent, who runs a canteen, on a line that opens for ten minutes at a time. |
| 3, Mira asks | Section III. "It's got too high, you know. I can't see over it." |
| 4, the climax | Indre opens Mira's fingers and takes the stone out. |
| 5, the cost | Mira dies frightened, in a room that has drawn out to nineteen steps. |
| 6, morning | Section IV. Nell Tamm-Harrin says what the girl in the memory says before Indre has heard it. |
| 7, the last image | Changed. See below. |

### Where the rebuild goes beyond the outline

- **The memory is of being found.** Mira was four, and lost in tall grass, and her sister Joan came through and
  took her hand. Whoever cut the memory out took the finding and left her lost. That is what she is afraid of.
- **Joan's comforting line was a lie.** She had not seen the grass move at all. Indre has never told a dying person
  anything untrue, and when Mira asks whether she is the one being called, Indre says no. The story puts the two side by
  side and does not comment.
- **Dorit paid with the same story.** The dealer wanted a memory of hers, and she gave him her mother telling her
  a story in bed. This comes out in section II, where it sounds like nothing more than the price.
- **There are two refusals.** Indre has a good reason for the first. The stone has gone quiet, and she has been taught that
  a cut stone goes quiet before it fails. It has not failed, so for the second she has only her principle.
- **It ends on Dorit's question and not on the voice in the stone.** Playing the stone to Nell would have comforted
  everybody in the room. Dorit asking how her own bedtime story goes does not.

### Design gate

- **Want:** to have no part in what was done to somebody.
- **Opponent:** Dorit, who wants her mother not to be frightened, and Nell, who acts for her. They are right.
- **Climactic act:** she takes the stone out of a dying woman's hand, and later refuses to give it back.
- **Price:** Mira's last night. Dorit has already lost the story, and now she has paid for nothing.
- **Turn:** the memory belonged to the woman in the bed.
- **Difference from recent stories:** a lead who is wrong and is not rescued, a harm done out of principle, and an ending
  on a question over a line. Nothing turns on a clerk, a record, or an entry.

### What a cold reader changed

A separate AI reader read the first full draft. It was not asked for a score. These points forced a change:

- **The second refusal was one sentence of summary.** It is now a scene. The reader called this the change that would
  help most, and I agree.
- **Nell knew the grass story and could do Joan's voice, and had no reason for not putting the two together.** She now
  says that she left the line out, because Mira had not known the story and she did not want to upset her.
- **Dorit is too sharp to draw a blank.** In the first draft she said that she did not think she knew that one. She now
  works out which memory she sold.
- **Dorit could have heard Nell recite the whole story over the open line.** Nell now has her hand over it.
- **One clue was unfair.** The hand is said to have come "down" the first time, and it had not been.
- **Mira's fall was mentioned only in the last scene.** It is now on her card at the start.
- **The night sister sounded like Dorit.** She now has her own way of speaking.
- **There was too much "and."** The count of ", and" fell from 94 to 69.

My own ledger found two more errors: the line's cord could not stop four steps short in the middle of a room of
nineteen, and Nell's voice could not have "been enough" all week if the room had stretched the night before.

### What happened to the problems in section 5

| Item | Now |
|------|-----|
| The Synod "for sport," Halix stock, the Remembrancers' founding, the Continuity Cleric | Gone. None of them is named. |
| A coerced stone treated as safe | Its danger is Indre's first argument, and it damages the tray and her apron. |
| Telling a memory spends it | Gone. Indre tells hers and keeps it. |
| Closeness to 0008 | The premise still matches. The opponent, the act, the cost, and the final image do not. |
| Repeats from 0007 | The doctrine line, the "Dawn Audit" heading, and the ledger entry are gone. |
| "Tess" as a place; Indre Vael | Gone. She is Indre Lowry. |

### New facts for the author to accept or change

- **Four `speculative` profiles:** Indre Lowry (`char-0041`), Mira Calvent (`char-0042`), Dorit Calvent
  (`char-0043`), and Nell Tamm-Harrin (`char-0044`).
- **One `draft` lexicon entry:** Cut Note (`term-0037`). The name is from primary story-0015.
- **The cut is felt at the edge of the memory, and polishing does not remove it.** The earlier draft said much the same.
- **Cut stones go quiet before they fail.** Indre was taught this. It leans on the lexicon's Tuning Cradle entry, where
  a corrupted memory can go silent.
- **The note stops while Mira holds the stone.** Two explanations are possible and the story offers neither as a
  rule. This is the largest addition.
- **Selling one telling of a story can take all the others, if it was always told the same way.** This is Dorit's account
  of what happened to her.
- **Rooms at this hospice draw out when a patient is frightened.** Primary story-0007 shows a chamber that seems to
  lengthen (0007:244).
- **At this hospice the tuner alone decides,** and need not give a reason before the morning.

### Left alone

`atlas/Halix_Exchange.md` is canonical, and I have not edited it. Lines 145-146 say that this draft "makes" claims about
hospice stock and Synod stock at Halix. It no longer does. If the author agrees, the sentence could read: "An earlier
version of draft *The Tuner of Last Lights* (story-0003) made offstage hospice-stock and Synod-stock assertions about Halix. The
rebuilt story does not, and those claims remain unapproved." The link to story-0003 in its `cross_refs` would go too.

### Weak points to test in a new score

- **Nobody has read it without knowing the turn.** The cold reader could see the author's request, so it could not say
  whether the turn is a surprise or is given away. A new reader should start in a separate session, with the
  story and nothing else, and should be asked first when they knew.
- **There are two coincidences.** Dorit buys her own mother's memory, and she pays for it with the same story. Each has a cause:
  she asked for the name, and there only ever was the one story. A reader may still feel arranged for.
- **Indre may look obtuse.** She hears a girl calling *Mira* and never wonders. The story gives her a rule that
  she breaks, and a reason that she thinks well of herself for.
- **No second reader has seen the changes** made after the first one.
- **I wrote both this review and the rebuild,** so this section is not an independent opinion.

## 11. First score of the rebuilt story-0003

On December 25, 2026, the author wrote: **"have a new reader score story 0003 that way."** That meant a separate session
that got the story first and was asked when it guessed the turn. It did not cover fixes or promotion, which
came later (section 12). In this section `0003:n` means a line at commit `595f5da`.

**Result: 60/70 with D = 4 and no hard-gate failure, which is Promote.** It is the lowest total in that band. The
reader marked four fixes as required all the same, and I agree that they should land first.

### How this reader was kept independent

- It ran in a separate cloud session. It could not see this session or the author's messages.
- It read the story one section at a time in the chat, with no tools and no repository, and answered the same questions after each
  section. It was given the rubric only after the last one.
- It reported seeing no score, no target, and no wish about the outcome. From the frontmatter it learned that the story
  had been rebuilt at the author's request.
- It fixed all seven scores before adding them up, and changed none afterward.
- **Limit: my questions hinted that there was something to find.** I told the reader not to open the older version because it
  would spoil the reading, and I asked each time what was "not what it seems." An ordinary reader gets no such hint, so
  the percentages below are probably high.
- **An error of mine:** the commit number in my scoring message was wrong. The reader used the branch I had given as a
  fallback, and it reported the right commit, `595f5da`.

### When the reader knew

| After | "The stone is Mira's own memory" | What gave it away |
|-------|----------------------------------|-------------------|
| Section I | 85% | The hand that "took hold of hers"; "found on some stairs"; "gone to pieces from there" |
| Section II | 95% | "asked me if I'd found her yet"; "there was only the one" |
| Section III | 99% | The note stops; "It's got too high"; Mira telling Nell "You're not" |

After section II it was also 85% sure that Dorit had paid with the same story.

**The turn is not a surprise, and the story survives that.** The reader went through section III "in dread rather than
suspense," and wrote: "That helped the scene: every kind, honest sentence of Indre's hurt." It had not foreseen that Joan's
line was a kind lie, that Nell had left it out on purpose, or that Nell would break the news to Dorit so happily. It called
the last line "devastating because it is an ordinary question."

**It would still be better a little later.** The reader thought that about 60% after section I would be right. It also said that
the first half of section IV held it less, because it was waiting for Indre to catch up.

### Scores

| Criterion | Earlier text | This reader | Points | Deduction in this score |
|-----------|--------------|-------------|--------|-------------------------|
| A Metaphysical fidelity | 3 | 4 | 12 | The note stops in Mira's hand and no source covers it (0003:370). |
| B Bible compliance | 5 | 5 | 15 | None. |
| C Tonal fidelity | 3 | 4 | 8 | Nell's two long explanatory speeches (0003:451-458, 462-466). |
| D Craft and structure | 2 | 4 | 8 | See below. |
| E Cross-canon coherence | 2 | 5 | 10 | None. |
| F Repository hygiene | 1 | 3 | 3 | The prose never names the Remembrancers; the note at 0003:94 is wrong; `atlas/Halix_Exchange.md:145-146` is out of date. |
| G Canon value | 2 | 4 | 4 | "You weren't lost" echoes a signature line of story-0016. |
| **Total** | **41** | | **60 / 70** | |

Hard gates: PASS. The note stopping is not stated as a rule.
Craft minimum: MET (D = 4)
Recommendation: **Promote**

**Why D is 4.** No scene is slack and the ending is not soft. **Why not 5.** Section IV explains some of what the reader
already has (0003:454, 465-466, 472-474), and Indre misreads a viewpoint that she has just felt (0003:145-146 against
165). **Why not 3.** Every scene changes something for good, and the explaining is kept to the one place where Nell and
Indre have to learn the fact.

**My own score was 59,** fixed before the reader's session was created. It does not count. I gave E a 4 for the Halix profile,
which the reader counted under F, and I gave F a 4. I had missed three things: how the stone got through, the wrong
note at 0003:94, and the echo of story-0016. In section 10 I had looked for repeated names and images, and not for that line.

### What does not fully reconcile

- **How the stone arrived.** The lane is shut to Dorit (0003:132) and a courier brings the stone that night (0003:123).
  Nothing says that it got through first. Fix 1.
- **Why an expert mistakes the donor.** Indre feels the hand close on hers, so she is inside the child. She then pities
  the woman who was calling (0003:165). Fix 5.
- **Why nobody comes** while Mira is calling and Nell is shouting. The reader called this minor, and so do I.

The room counts, the weeks and years, the light, the bed, the stone's movements, and who knows what all reconcile.

### Sameness

- **Nearest primary story: 0021,** *Receipt for a Voice*, at about two points of five. The cost and the last image are close:
  "Tell me about him" (0021:508) and "How does it go?" The threshold is four.
- **The strongest echo is 0016:** "Tell my sister I'm not lost" (0016:432) against "You weren't lost" (0003:453, 486). Both lines are
  the emotional center of their story, and in both the sister is what matters.
- Smaller echoes of 0004, 0008, and 0022 are matters of setting and sound, and need no change.

### Fix list

The reader's wording, except where I say otherwise. Section 12 says which were applied.

| Fix | Where | Change | Reader | My view |
|-----|-------|--------|--------|---------|
| 1 | 0003:131 | "bought something with her mother's name in it" gains "and got it onto the last courier through" | Required | Agree |
| 2 | 0003:259 | "In that house it was the tuner who decided." becomes "The Remembrancers ran the house, but it was the tuner who decided." | Required | Agree. It also tells us who "them" is in the next line. |
| 3 | 0003:94 | "Nobody notices it here, because Indre does not hear enough of the stone." becomes "Indre hears the child's side of it and does not draw the conclusion." | Required | Agree |
| 4 | `atlas/Halix_Exchange.md:145-146`, 29 | Delete the two sentences about this story, and its link | Required | Agree. It is simpler than the wording I proposed in section 10. The profile is canonical, so it needs the author's yes. |
| 5 | 0003:165-166 | Put Indre on the right side of the memory | Optional | Yes, but not in the reader's words. See below. |
| 6 | 0003:453, 486 | "You weren't lost" becomes "I knew where you were" | Optional | No. See below. |
| 7 | 0003:128-130, 463-464 | Take the stairs out of section I and let Nell supply them | Optional | Agree. See below. |
| 8 | 0003:454 | Delete "That's them. That's Mira and Gran." and begin the next sentence "Mira and Gran used to do it between them" | Optional | Agree |

**Fix 5.** The reader's version is: "Somewhere there was somebody who had once stood in that grass in the sun." It corrects the viewpoint
and opens a worse question. The girl in the memory is calling *Mira* to whoever is standing in the grass, so Indre would know that
the donor had the same name as her patient, and would not wonder. I would give her the wrong answer out loud:

> Somewhere there was another Mira, who had once been called in out of a field. She didn't have it any more. She
> wouldn't even know what it was that she didn't have.

Dorit asked for a stone with that name in it, so another Mira is a reasonable thing to suppose. Fix 3 would then end "and takes
the child for another Mira." The risk is that it puts the name in front of the reader early. No reader has tested it.

**Fix 6.** The reader says that the original is the stronger line, and it is. Mira says *I was lost,* and Joan's lie has to answer
that. In 0016 the line is a man's pride, and here it is a girl's lie. I would accept the echo.

**Fix 7.** The first cold reader wanted the fall planted in section I, and this one wants it out. Both can be met. Section I
keeps the date:

> According to her card she had gone to pieces the winter before, as people often do.

Nell then supplies the cause: "She's not done it for anybody since last winter, since she had that fall and they found her
on the stairs." Both halves have to change, or neither.

The reader withdrew one of its first suggestions, to cut "He had to ask all round, and there was only the one"
(0003:229). That line is what makes the coincidence believable.

### What the author would be accepting

The list in section 10 stands. The reader added three points:

- **The note stopping is the strongest reason not to promote.** Later writers could take it for a test of ownership, or for a
  hint that a stolen memory can go home. The reader did not think that this was enough to stop it, because the story says
  that nobody knows, says "They didn't go back," and gives Mira nothing back. I agree.
- **The cut certifies force.** `docs/STYLE.md` section 12 wants a mechanics document before a device certifies consent.
  The support here is `lore/MEMORY_ECONOMY.md:66-68` and two primary stories, 0011 and 0015.
- **Dorit lost every telling by selling one.** In 0021 a careful assay finds a memory that is bounded (0021:354-358). The two can both be
  true if Dorit's dealer was careless or dishonest.

### Method note

- I checked the reader's quotations and line numbers against the files. All those used here are right.
- The reader did not open the manuscripts of 0010 or 0014 beyond search results, and read 0022 only in part. It read 0016 in full.
- Fixes 1 to 8 are wording. None adds, removes, or reorders a scene.

## 12. Fixes applied, and story-0003 promoted

On December 25, 2026, the author wrote: **"apply those seven fixes, including the Halix Exchange edit, and promote story
0003 to primary canon."** Both are done.

### The seven fixes

| Fix | What changed |
|-----|--------------|
| 1 | The daughter "got it onto the last courier through." |
| 2 | "The Remembrancers ran the house, but it was the tuner who decided." |
| 3 | The continuity note now says that Indre "hears the child's side of it and takes the child for another Mira." |
| 4 | `atlas/Halix_Exchange.md` no longer mentions this story, and the link to it is gone. |
| 5 | "Somewhere there was another Mira, who had once been called in out of a field." This is my wording and not the reader's. |
| 7 | Mira's card gives only the winter. Nell supplies the fall and the stairs in section IV. |
| 8 | Nell's "That's them. That's Mira and Gran." is gone. |

Fix 6 was not applied, so "You weren't lost" stands. The word count is still 3,914.

**What has not been tested.** No reader has seen the text with these changes. The score of 60 belongs to the text before them. All
seven are wording, and none changes who does what. Fixes 5 and 7 pull in opposite directions on how early the turn
shows: one puts Mira's name nearer the front, and the other takes a clue away.

### The promotion

- Tier, status, retrieval role, and the three local events were changed by `scripts/promote_story.js`. The text of the story is
  byte-identical to the version with the fixes.
- **Still provisional:** the four character profiles are `speculative` and the Cut Note entry is `draft`. Approving the story does
  not approve them. They need their own claim review.
- **Tier wording only:** `atlas/Solace_Hospice.md:86`, `data/lexicon/terms.yaml`, `stories/README.md`, and the planning and
  governance documents now call this story primary.
- **No shared event** was added to `data/timeline/events.yaml`. All three events stay local to the story.
- **One test had to change.** `scripts/tests/test_map_depth.js` checks that a map plate cannot cite a draft, and it used this
  story as its example of one. There is no other draft short story, so the test now writes its own. The rule it
  checks is the same.
- Section 10 of the review agent now warns against reading the quiet stone as a test of ownership.

### Left alone

Primary story-0004 has a continuity note that its Halix scenes follow an "offstage mention in draft story-0003"
(`the_light_inheritance/manuscript.md:136`), and its outline says the same in two places (`outline.md:103, 168-169`). None of
that is true any more: this story is not a draft and does not mention Halix. The manuscript is locked, so I have not
edited it. The note could read: "Sets Halix Exchange on page."
