# Canon Promotion Review: Story 0018

This review scores draft story-0018, *The Navigator Who Forgot Enough*, against locked canon.

**Result: 34/70 with D = 3, and it fails a hard gate, so it is a Hold.** An independent reader scored
it 32, with D = 2, and failed it at the same gate. Wording fixes alone would leave it on Hold.

- **A stone certifies Nim's consent.** This is the device that failed story-0007 at its first review and
  was cut from it.
- **The Void takes Lira's memories down a voice line.** No mechanics document allows that, and the
  climax depends on it.
- **The rescue does not add up.** One name cannot identify seven bodies, and nobody asks whether the
  person who sent it is still alive.
- **Lira breaks a promise and the story does not notice.** She tells Nim that she will bring them back
  when words fail. Words fail, and she does not.
- **Nim is worth keeping.** They are funny, exact, and unlike anyone else in the anthology. Section 7
  proposes a revision built on them.

**Sections 1 to 9 are about the old text,** at commit `ea92a38`, and their line numbers point there. The
author then chose the rebuild. [Section 10](#10-rebuild-of-story-0018) describes it, and
[section 11](#11-rescore-of-story-0018-after-the-rebuild) scores it: **59/70, craft 4, no hard-gate failure,
Promote after fixes.** After those fixes a second reader
gave it 60, but that reader knew that 60 was the target, so [section 12](#12-second-rescore-of-story-0018-not-promoted)
does not count it. A reader in a separate session then gave the fixed text an independent **59**
([section 13](#13-third-rescore-of-story-0018-an-independent-59-not-promoted)). The author then retired the
story ([section 14](#14-story-0018-retired)), and it is now `deprecated`.

Citations such as `0018:312` give a line in that story's `manuscript.md`. Bare line numbers mean 0018.

## 1. Scope and baseline

- **Story:** story-0018, `draft` / `draft`. `metadata.status` is missing.
- **Commit:** `ea92a38`.
- **Checks:** every step of `npm run validate:ci` passed, with 0 hard failures and 0 soft warnings.
- **Compared against:** primary story-0007, which it follows, and primary story-0016.

## 2. Summary table

| ID | Title | Total | Hard gates | Craft (D) | Final recommendation | Fixes | Depends on |
|----|-------|-------|------------|-----------|----------------------|-------|------------|
| story-0018 | The Navigator Who Forgot Enough | 34 / 70 | **FAIL** (new law, criterion A at 0) | 3 | **Hold, consider sandbox or deprecate** | 1 revision, 9 fixes | primary canon only |

The band's name is harsher than my advice. The text is not on a path to canon, but its lead is.

## 3. Hard-gate failures

**A new law is depended on with no mechanics source.** There are two.

1. **The witness stone reads consent.** It warms at a right answer (500), brightens at honest reasons
   (572-582), dims at a weak one (608), recovers (626), and flares at the choice (647). From Lira's belt it
   later reports that "Consent had not ended" (776), and the last audit rests on "Consent valid" (1049).
   `docs/STYLE.md` section 12 bars such a device. `atlas/Solace_Hospice.md:64-65` and
   `characters/Lira_Voss.md:41`, both canonical, say that Solace has none.
2. **The Void takes a bystander's memories through a relationship.** "Relationship was memory under
   tension. The Void could use it." (849) Lira is inside the station and loses three memories of Nim
   (808-847). `mechanics/` has nothing like it.

Story-0007 failed this gate for the first reason alone. Line 500 here, "The witness stone warmed by a
single degree," is word for word a sentence that was cut from 0007.

## 4. Recommended order of work

Story-0018 depends only on primary canon, and no story depends on it. Nim Orra's speculative profile
depends on it entirely. It can be revised, left, or retired without holding anything else up.

## 5. Cross-story register

### Nearest story: 0007, *The Hospice Knot*

| | 0018 (draft) | 0007 (primary) | Match |
|---|---|---|---|
| **Premise** | The Canticle wants a Solace patient for what their mind can do | The Canticle wants a Solace patient for what his mind holds | Yes |
| **Opponent** | An unnamed, tired, reasonable Canticle assessor who speaks for bereaved families | The same | Yes |
| **Climactic act** | Lira leads Nim through a litany while something is permanently lost | Lira leads Maren through the same litany while something is permanently lost | I say yes. The reader says no, because one is a crossing |
| **Cost** | The patient's memory, and some of Lira's | The patient's memory | I say yes. The reader says no, because Lira pays too |
| **Final image** | Beside the patient, with a cup | Closing the ledger | No, though 0018 also closes a ledger first (1087-1096) |

I count four of five and the reader counts two. Either way it is a finding, because these lines and
moves repeat:

| Repeated | 0018 | 0007 |
|----------|------|------|
| "Name what remains." | 692, 729 | 436, 596 |
| Eyes find *afford*, then *endure* | 643 | 598 |
| Written "in her own hand," and the ink left to dry | 1087, 1096 | 612, 616 |
| "Do you choose…" asked again and again, each answered "No" | 586-602 | 424-430 |
| "Then you understand…" to open the argument | 180 | 320 |
| "There it was." | 250 | 330 |
| A palm flat on the floor | 929 | 248 |

### Contradictions

Primary canon is favored in every row, so the draft yields.

| Item | Evidence | Finding |
|------|----------|---------|
| Amnesiacs in the Void | 158-163, 796-798; `lore/COSMIC_REGIONS.md:98`, `lore/SPECIES_OVERVIEW.md:105`, `atlas/Void_Regions.md:15` | Locked lore says that they move there "freely" and "unhindered." Here Nim is torn open a few meters out. The story calls the lore wrong where it could have made it true and frightening. |
| Lira | 238-260, 1037; 0007:172, 354-368 | In 0007 she refuses to let a patient be used for evidence. Here she lets the Canticle use one, and never thinks of Maren. A change that large needs to be felt. |
| "Consent precedent" | 54; `characters/Lira_Voss.md:35` | Her canonical profile calls 0007 "a local clinical judgment, not a universal consent test." |
| Who could go | 215-223; `lore/SPECIES_OVERVIEW.md:80` | Drift Clade people are "ideal for void region exploration." Nobody says why one was not asked. |
| "Three pulls ago" | 188-189; `term-0033` | A pull is not a measure of time. |

**Name:** Nim *Orra* is one letter from Sael *Orro* (`char-0011`), the lead of draft novella story-0009.

## 6. Card

### story-0018 — The Navigator Who Forgot Enough

Current tier: draft / draft / metadata.status missing
Hard gates: FAIL (criterion A at 0; see section 3)
Craft minimum: CAPPED at Promote after fixes (D = 3); the gate and the total are lower, so Hold applies
Depends on: primary canon only (story-0007; story-0001 is listed but not used)
Depended on by: none

**What it establishes:** The Canticle asks Solace Hospice to send Nim Orra (char-0023), a patient with
advanced amnesia, on a tether into the margin of a Void Region to recover part of a name from a distress
packet. Lira Voss (char-0008) audits their consent and holds the line. Nim brings back the name and
no longer knows Lira, Solace, or their own taste for bitter tea. Lira loses several memories of Nim.

| Criterion | Score | Weight | Points | Evidence |
|-----------|-------|--------|--------|----------|
| A Metaphysical fidelity | 0 | 3 | 0 | Two undocumented laws carry the plot (section 3). How a name survives in a place with no memory is also unexplained (800-802). |
| B Bible compliance | 4 | 3 | 12 | No red line is touched, and nothing is restored. Deduction: a sensorium ring works as a listening device with "No corridor" (676), and bible section 5.2 gives it only a corridor use. |
| C Tonal fidelity | 3 | 2 | 6 | Grave throughout, but both sides trade maxims: "Facts are not free because they are last" (208). It closes on a sermon (1054-1074). |
| D Craft and structure | 3 | 2 | 6 | See below. |
| E Cross-canon coherence | 3 | 2 | 6 | The stone contradicts two canonical files, and the Void contradicts locked lore. See section 5. The reader gives this a 2 for the stone, which is fair. |
| F Repository hygiene | 2 | 1 | 2 | The witness stone has no lexicon entry. `metadata.status` is missing (109-111). `references` copies `cross_refs` exactly (13-46). Story-0001 is listed and never used (28, 45). |
| G Canon value | 2 | 1 | 2 | Nim, and the idea that lightness is not a loophole. The rest would have to be reworked before anyone could build on it. |
| **Total** | | | **34 / 70** | |

**Recommendation: Hold, consider sandbox or deprecate.** I advise revising it (section 7).

#### Why craft is a 3 and not a 4

1. **The decision is missing.** The audit ends (651), and four lines later Nim is at the hatch. Whether
   Solace will allow this is the question that the summary promises (11), and nobody is shown answering it.
2. **There is no opponent.** The assessor concedes every point (227, 379-391, 687, 1032). Nobody wants
   anything that Lira has to beat.
3. **At the climax Lira only talks.** She thinks of cutting the line (825) and does not. The memories are
   taken from her and are not something she gives.
4. **It ends four times:** the audit with the assessor (1004-1074), the replay (1076-1085), the ledger
   (1087-1094), and the garden (1098-1137). Only the garden is needed.
5. **It explains what it has just shown** (649, 849, 861-863, 982-984, 1000, 1052-1055, 1063-1074).

**The case for a 2:** the reader gives it 2, for the missing decision, a plan that does not hold together,
and a single reversal in about 4,600 words. I had missed the broken promise when I scored it. I have not
changed my number, but I think that 2 is easier to defend.

**The case for a 3:** the scenes are in a sound order, the loss is permanent, and it is shown again
afterward (990-1000, 1101-1102).

#### Tic counts

| Tic | Limit | Count |
|-----|-------|-------|
| One-line verdicts | 2 per scene | About 25 in five scenes. Every scene but the first is over |
| Closing aphorisms | 1 per story | About 14, such as "Freely was not safely." (162) |
| Negated definitions | 1 per story | About 10, such as "It was not comfort." (671) |
| Negation fragments | 1 per scene, never two in a row | Over in scenes IV and V. Two in a row at 507, 676, and 861 |

#### Ledger rows that fail

| Row | Lines | Problem |
|-----|-------|---------|
| Bodies and names | 188, 204-206, 977-980 | The skiff "vanished," yet seven bodies are back. Nobody says who fetched them. If families have come forward, their names are known. One name for seven bodies does not say which body it belongs to. |
| The survivor | 205, 579-580, 853-863 | The packet may have come from somebody alive, and Nim says so. Nobody suggests looking for them. |
| The earlier navigators | 217-219 | "Every trained navigator" sent to the margin came apart there. Nobody asks how many, or where they are now. |
| The promise | 662-669, 768-831 | "Then we bring you back." "Then I watch for what your words cannot carry." Nim says "Too many edges gone," refuses to come in, and falls silent. Lira does not bring them back. She recalls "I do not choose to be spent," which is a reason to pull. |
| How Nim knew | 343, 539-540 | Lira wonders how Nim has read the report. She put it on the path in front of them. |
| Who hears the name | 674-676, 876-878, 1078 | A technician and two novices are in the room. Only Lira, the stone, and the assessor are said to hear it. |
| Where the name is kept | 917, 946, 976-977, 1076-1081, 1137 | In the stone on Lira's belt, then in a "sealed playback" at the console. Lira still has the stone after the assessor leaves, but the name goes home. |
| "The cost followed" | 882 | Lira has been paying since 808, and Nim since 701. |
| "Granted under protest" | 1089 | There is no grant and no protest in the story. |
| "Not memory, not yet" | 1128 | "Not yet" promises that memory will come back. The story's own note says that it does not (103). |
| Length of the story | 55 | "One hospice shift." It runs from one morning until after the next dawn. |

**Contradictions found:** see section 5.

## 7. Fix list

### The revision

The present plot is 0007 again with a crossing added. What belongs to nobody else is Nim, and one
exchange that the draft walks past: "Come back one meter." "No." (770-772)

I would rebuild the story around that "No."

1. **A person, not a name.** A Canticle crewman is drifting just inside the margin, alive, past
   answering, and close enough to reach on a cable. The two navigators who went in after him came back
   without their own names, and they are patients at Solace now. The nearest Drift Clade crew is days away.
2. **A named officer.** The crewman is hers. She does not want evidence. She wants him back, and she is
   not wrong.
3. **Nim wants to go.** At Solace everybody slows down for Nim. They have heard that people like them can
   walk in the Void freely, and they would like to be good at something.
4. **Lira does not want them to go.** She gives the clinical reasons, and then the real one: she would
   miss them. She once held a door shut against the Canticle so that a patient could choose. She cannot now
   shut it against a patient who has chosen.
5. **Nim's one condition.** "I will like it there. When you call me I will say no. Bring me in anyway."
   Lira gives her word.
6. **The lore is true.** The Void does not hurt Nim. It is the first place where nothing is missing. They
   stop answering to their name, and they sound happy. They have one hand on the crewman's harness, and
   the clip is still open.
7. **The climax.** Lira calls Nim in. Nim says no, clearly and cheerfully. The officer asks for three more
   breaths, and three might be enough. Lira pulls the officer's hand off the winch and hauls. The crewman is
   lost.
8. **After.** Nim does not know Lira, or tea, or that they made her promise. The only person who could
   tell her that she kept her word is gone.
9. **The last image.** Nim is in the garden, content, dropping buttons into the white cup. Lira has the
   word ready, and does not say it.

| Design gate | Answer |
|-------------|--------|
| Want | To keep Nim, who is her friend |
| Opponent | The officer, who wants her crewman, and Nim, who wants to stay out there. Either could be right |
| Climactic act | She takes the winch and hauls in somebody who has just told her not to |
| Price | The crewman, his officer, and the Nim who asked for the promise |
| Difference | No clerk, record, or ledger. A promise kept, at the cost of a life. A funny, happy voice at the worst moment |
| Turn | The reader expects the Void to hurt Nim. It suits them, and that is the danger |

**Why it fits canon.** Locked lore says that amnesiacs move freely in the Void. It also says that they
"sometimes vanish into drift if anchors are unrecoverable" (`lore/SPECIES_OVERVIEW.md:106`), and Nim has none
that answer reliably (449-450). What Nim loses is ordinary: names and relationships
(`mechanics/ANCHOR_THEORY.md`, 3.2), in a place where "the self begins to lose its coherence"
(`atlas/Void_Regions.md:45`). Nothing takes Lira's memory. She keeps all of it, and that is her burden.
No device decides anything.

**What it does to 0007.** There, Lira honors what a patient says in the room. Here she overrules it, because
the same patient asked her to. Neither story settles who was right. By my count the overlap falls from four
points of five to one: the Canticle still wants something that only a Solace patient can do.

**What stays:** Nim, the cup, the tea, the garden, "I choose to try. I do not choose to be spent" (645),
the tether, and the "No." **What goes:** the stone, the name, the assessor, the audit litany, the replay,
and the ledger.

**What it costs:** nearly all the text would be new. The officer and the crewman need names. Nim's
speculative profile would need rewriting, and I would change the surname. Primary story-0016 also saves one
person and loses another at a failing edge, so the two scenes must not be staged alike.

This is a proposal and has not been scored. The living crewman, the promise, the officer at the winch, and the
buttons came from the independent reader. Nim's cheerful refusal, the lore being true, and Lira having to
overrule a patient are mine.

### Fixes to the current text

These would clear the gate, but they would not make the story promotable. I estimate 46 to 48. The
revision would replace nearly all of them.

| # | Line | Current | Proposed |
|---|------|---------|----------|
| F1 | 400-401 | "The witness stone at Lira's belt remained dark. There was no audit yet. Only a conversation." | "There was no audit yet, only a conversation." |
| F1 | 459 | "The witness stone sat beside it." | "Lira's consent slate sat beside it." |
| F1 | 469 | "Lira touched the witness stone. It woke to a dull gray, ready to hear." | "Lira took the slate on her knee and wrote Nim's name at the top." |
| F1 | 500, 572, 577, 608, 647 | The stone warms, brightens, brightens again, dims, and flares | Delete all five |
| F1 | 522-523 | "The stone brightened, not because the answer had come, but because the question had weight." | "Lira waited, with the stylus off the slate." |
| F1 | 550-551 | "Lira looked at the witness stone. It would keep this. It would keep the question longer than Nim might." | "Lira wrote the question down. The slate would have it longer than Nim might." |
| F1 | 582-584 | "The stone turned milk-white." and "Consent, then. Or something near enough to frighten her." | "It sounded like consent. It was near enough to frighten her." |
| F1 | 626 | "The witness stone recovered its light." | "Lira wrote down both answers, the first one and this one." |
| F1 | 774-776 | "The witness stone at Lira's belt went hot." and "Consent had not ended. Neither had danger." | "Lira did not know whether that was still a choice." |
| F1 | 877 | "The witness stone heard them." | Delete |
| F1 | 917-918 | "The name he had wanted was sealed in the witness stone now. He had not asked for it to be played back. Not yet." | "He had written the name down and turned the slate over. He had not said it aloud." |
| F1 | 946-947 | "Lira reached for the witness stone at her belt. It was no longer hot. Its surface had gone clear as old ice." | "Lira had the slate under her arm. She did not look at it." |
| F1 | 1049-1052 | "The witness stone sat clear and hard between them. Consent valid. Name recovered. Patient alive." and the next paragraph | "The slate lay between them. Consent assessed by Lira Voss. Name recovered. Patient alive." |
| F2 | 806-819, 845-849 | The Void draws three memories out of Lira | Cut the mechanism. Let her keep every memory, and change 966-970 to match |
| F3 | 188-189 | "three pulls ago" | "nine days ago" |
| F4 | 204-206 | "The families have seven bodies and no names." to "the last coherent fact they made." | "It was carrying seven people from a wreck that nobody had listed. We have the seven bodies, and forty families asking whether one of them is theirs. One of the seven lived long enough to send the packet." |
| F5 | 219 | After "the harder the field pulled." | Add: "Where are they now?" / "Two are in a Fleet ward," he said. "The third has not asked for her name yet." |
| F6 | 1128 | "It was not memory, not yet." | "It was not memory." |
| F7 | 649, 831, 861-863, 882, 982-984, 1000 | The narrator explains | Delete all six |
| F8 | 1076-1096 | The replay and the ledger | Cut the scene |
| F9 | 28, 45, 55, 109-111 | `story-0001` in both lists; "One hospice shift"; no `metadata.status` | Remove it from both; "One day and one night at the hospice"; add `status: draft` |

F2 changes what the climax costs, so it goes beyond wording. That is one more reason to choose the revision.

## 8. Author decisions

**1. Which route for 0018?**

| Option | What it costs |
|--------|---------------|
| **A. Rebuild it around Nim's "No" (recommended)** | In effect a new story under the same title and ID, with two new names, a rewritten profile, and a new score |
| B. Apply the fixes only | Less work, but it stays a draft and stays close to 0007 |
| C. Retire it | Nothing depends on it, but the anthology loses Nim |

**2. Is it literally true that amnesiacs can move freely in the Void?** The rebuild needs an answer.

- **Yes, and that is the danger (recommended).** No lore changes. The place does not hurt Nim, and it gives them no
  reason to come back.
- **No.** The draft's view. Three locked files would then need new wording and a Canon Note.

Asking for the rebuild counts as a yes to the first answer unless you say otherwise.

## 9. Method note

- I read story-0018, primary story-0007, and the files for Lira, Nim, Solace Hospice, the Void Regions, and the
  Remembrancers in full for this review, with the memory, corridor, and anchor mechanics, the Void and species lore, and the bible sections on metaphysics, technology,
  and red lines.
- I fixed my scores before the independent reader's report arrived. This card shows those scores.
- **We differ on four scores and by two points overall.** The reader gave B 5, D 2, E 2, and G 1, for 32. I gave
  B 4, D 3, E 3, and G 2, for 34. The gate failure, the band, and the recommendation are the same.
- **Correction:** the first committed version of this review gave my E score as 2 and my total as 32, and said that
  the two totals agreed. That was wrong. I had written down the reader's E score in place of my own.
- The reader found the broken promise, the report left on the path, the two places where the name is kept, the
  "protest," and the Drift Clade question. I checked each against the text.
- **Limit on independence:** the review instructions already named the stone and "three pulls ago" as problems, so
  neither of us found those two unprompted.
- The quotations and line numbers were checked against the files.

## 10. Rebuild of story-0018

On December 24, 2026, I asked the author, "Should I rebuild 0018 around Nim refusing to come back in?" The
answer was **"Yes."** That settles decision 1 as option A. For decision 2, section 8 had said that asking for
the rebuild would count as a yes to the lore being literally true unless they said otherwise. They did not.
The answer did not cover a new score or promotion, and the story is still `draft`.

### What changed

The text is new. It is 4,790 words, up from 4,603. Nim, the cup, the garden, and the "No" are kept
from the old draft.

| Beat in section 7 | Where it is now |
|-------------------|-----------------|
| 1, a person | Gil Keast, who looks after six warning lamps on a boom at Solace. He took off his own clip to ask what it was for. |
| 2, a named officer | Judith Stroud, master of the lamp tender. |
| 3, Nim wants to go | "But I can do that." |
| 4, Lira does not | She refuses for them, and Nim asks for themself. "I'd miss you." |
| 5, the condition | Section II. "So you'll have to be the card." |
| 6, the lore is true | Section III. Past the last lamp Nim speaks without stopping for a word. |
| 7, the climax | Lira breaks Stroud's little finger to get at the winch. |
| 8, after | Nim does not know Lira, or whose card that is. |
| 9, the last image | The button goes into the cup, and Nim offers Lira one. |

### Where the rebuild goes beyond the outline

- **Keast is Stroud's husband, and not a young crewman.** An older hand who sends a young one to his death is
  story-0016. Stroud says who he is only when she hears him breathing.
- **Telling things what they are for is work.** Nim steadies a cup or a boot by telling it its purpose, and
  the house finds this charming. In the Void nothing needs it, and Nim finds out how tired they have been.
- **Lira tells Nim that Keast said yes.** He did not. She does it to save him.
- **Nim pushes Keast away.** They have said no, and Lira has hauled them in anyway, so they stop believing that
  he agreed to come. They set him loose as a kindness. He is lost because Lira kept her promise and because
  she lied.
- **Nobody can know whether she hauled too soon.** There are two strips of white tape on Nim's collar. One is a
  name label and one covers the helmet catch, and Nim is picking at one of them. Stroud says it is the label.
  She has the glass, and she has every reason to say so.
- **Lira tells Stroud that the light has gone.** She can still see it.
- **Lira stops overruling Nim.** Afterward she asks them to come in from the garden, and when they say no she
  sits down beside them.
- **"I choose to try. I do not choose to be spent" is gone,** though section 7 said that it would stay. It
  belonged to a Nim who explains themself, and this one doesn't.

### Design gate

- **Want:** to keep Nim, who is her friend.
- **Opponents:** Stroud, who wants one more minute, and Nim, who wants to stay. Either could be right.
- **Climactic act:** she breaks a woman's finger and hauls in somebody who is telling her no.
- **Price:** Keast, Stroud's marriage, and the Nim who asked for the promise.
- **Turn:** the reader expects the Void to hurt Nim. It suits them, and it is the hospice that has been hard.
- **Difference from recent stories:** a promise kept, a happy voice at the worst moment, and no clerk, record,
  or ledger.

### What a cold reader changed

A separate AI reader, which had not seen this review, read the first full draft. It was not asked for a
score. These points forced a change:

- **Nobody told Nim to let go of the clip while that would still have saved Keast.** Lira now says it before the
  haul, and Nim says, "In a minute."
- **Hauling did not answer the danger.** Lira now has a reason: people who are jerked off their feet grab at
  something with both hands. It takes Nim's hand off the tape, and it also keeps the clip open.
- **Lira let Stroud hide the risk.** She now tells Nim plainly that opening the catch would kill them, and Nim
  asks for it to be covered up.
- **It was not clear why the tender could not go in,** or that there was no more cable. Both are now stated.
- **Stroud never tried to speak to her husband.** She does now, and he does not answer.
- **The cup rang when the button went in,** as if waiting had mended it. That would have been a new law and a
  comfort. It now makes "a small flat sound."
- **The end sounded like story-0016.** "I've got him," a breathing rhythm spelled out beat by beat, and a wait
  measured for the reader all repeated that story, and they are gone. So are most of the long sentences joined with "and."
- **Distances were in meters,** which no mechanics or lore file uses. They are now marks on the cable.

I also gave Stroud a shorter way of speaking, cut several lines that explained a joke or a gesture, and said
what became of the Drift Clade crew and the end lamp. No second reader has seen the result.

### New facts for the author to accept or change

- **Judith Stroud** (`char-0039`) and **Gil Keast** (`char-0040`) have `speculative` profiles.
- **Nim Orra is now Nim Wherry** (`char-0023`). The ID is the same, the file is renamed, and the profile is
  rewritten. It is still `speculative`. I changed the surname because Orra is close to Sael Orro
  (`char-0011`).
- **Solace has a lamp boom, a lock with a winch, a garden, and a linen room.** I have not added them to the
  Hospice's canonical file.
- **A patient's own Remembrancer can refuse on their behalf at Solace** and answer for it afterward.
- **Lira always asks three times.** Story-0007 shows her asking for repeated assent, but not a fixed number. The
  text calls it her own habit.
- **Things go soft beside Nim and firm up when they are told what they are for.** The first half is
  `lore/SPECIES_OVERVIEW.md`, section 4. The second applies what stories 0014 and 0016 do with recitation. In
  those stories the words are used up. Here the cost is that Nim is tired.
- **In the Void nothing needs telling.** This is the largest addition, and it is Nim's account and not the
  narrator's. `atlas/Void_Regions.md:43` says that matter, energy, and physics carry on there. No file says
  that things are steadier there than in a hospice.
- **Writing that has been in the Void keeps its ink and stops meaning anything.**
- **The edge may have moved, or it was measured wrong.** The story does not say which.

### Left alone

`atlas/Solace_Hospice.md` is canonical, and I have not added the boom, the lock, or the garden to it. Lira Voss's
canonical profile does not mention these events. If the story is promoted, both would need their own review.

### Weak points to test in a new score

- **The climax asks the reader to hold three things at once:** the clip rule, the two tapes, and the promise. Each
  is now set up and repeated, but it is still a lot.
- **It shares a shape with story-0016.** One person comes back from a failing edge, one is lost, and nobody can
  settle whether the choice was right. The voice, the stakes, and the guilt are different. A new reader should
  say whether that is enough.
- **Nim's sweetness may do too much of the work.** The story turns it into a charge against Lira, but a reader
  may only find it sweet.
- **The Holt appeal** in section I assumes a little knowledge of story-0007.
- **Section III is over 40 percent of the story.**
- **I wrote both this review and the rebuild,** so this section is not an independent opinion.

## 11. Rescore of story-0018 after the rebuild

Text scored: commit `45cdf9d`, 4,790 words. In this section `0018:n` means a line in that version. The author
asked for it on December 24, 2026: **"have a new reader rescore story 0018."** The scorer was a new AI reader,
because I wrote both the review and the rebuild.

| Criterion | Before | Rescore | Points | Evidence for the rescore |
|-----------|--------|---------|--------|--------------------------|
| A Metaphysical fidelity | 0 | 4 | 12 | No new law. Deduction: cups and floors sag beside Nim indoors, but a clip and a suit work in the Void. "It all just goes on by itself" (0018:443) reports this and does not explain it. |
| B Bible compliance | 4 | 5 | 15 | No locked character or place appears, and nothing that was lost returns. |
| C Tonal fidelity | 3 | 4 | 8 | The humor holds under pressure. Deduction: sections II and IV have no physical sign of coherence or decay, and the jokes come thickly before the launch. |
| D Craft and structure | 3 | 4 | 8 | See below. |
| E Cross-canon coherence | 3 | 4 | 8 | No hard contradiction. Deduction: two tensions, with 0007 and with the atlas. See below. |
| F Repository hygiene | 2 | 4 | 4 | Deduction: the summary and one profile each make a claim that the prose does not support. |
| G Canon value | 2 | 4 | 4 | Deduction: the lamp boom, the lock room, and the telling of things appear in no other file. |
| **Total** | **34** | **59 / 70** | | |

Hard gates: PASS. Things softening beside Nim is `lore/SPECIES_OVERVIEW.md:94-95`. Telling a thing its purpose has
primary precedent in story-0022, where a recited rail "remembers it is for holding" (0022:371).
Craft minimum: MET (D = 4)
Recommendation: **Promote after fixes.** The total is one point below the Promote band. Every required fix is
wording or metadata.

**Why D is 4.** Every section costs something that cannot be undone, and the ending is not soft. **Why not 5.** The
climactic act is blurred by a sentence about habit in the same tense (0018:547-550), and Lira never tries the one
authority that Nim obeys, the card. **Why not 3.** The explaining is confined to single lines.

**What the reader understood unaided.** The crisis came through on a first reading: who holds the lever, the clip,
and the tape, why Lira hauls, and why Nim pushes Keast away. There was one stumble. "She went for the little finger"
(0018:548) read as the act itself, and then the act happened again at 0018:552. The reader took the ending to mean
that Lira will not restart the work that wore Nim out, and that this time she is the one who is asked. That is the
intended ending.

**My own scores,** fixed before I opened the report, were the same on every criterion. That is weak support. I wrote
the text, both scorers are AI readers, and I missed the blurred act, the card, and the two claims under F.

### The two tensions under E

- **"She asked three times, always" (0018:311).** In primary 0007 the deciding question is asked once (0007:458).
  X1 removes the conflict.
- **The atlas calls the Void an "absolute risk for all but amnesiacs"** (`atlas/Void_Regions.md:14`). Nim moves
  freely there, as it says, and still loses Lira, the card, and the promise. `lore/SPECIES_OVERVIEW.md:106` says that
  amnesiacs "sometimes vanish into drift," so the two can stand together.

### The weak points from section 10

- **The climax asks for three things at once.** The reader followed it, apart from the stumble above.
- **The shape it shares with 0016.** Three of the five points match: premise, climactic act, and cost. The threshold
  for a finding is four. The opponent and the last image differ.
- **Nim's sweetness.** The story leans on it a little in section II, where the reader called the spelling question
  the sweetest beat. Otherwise the feeling is earned, because the charm turns out to be exhausting work.
- **The Holt appeal and the length of section III.** The reader skimmed nothing and raised neither.

### Other echoes

None of these needs a change, but the next story should stay away from them.

- Three and a wait: 0016:185-187 and 0018:311-312.
- "The dock clamps are asking what they're for" (0022:713), and Nim's "What's this for?"
- Watching something until it is too small to see: 0004:566, in *The Light Inheritance*, and
  0018:653.
- The plain, dry narration is close to 0010, 0014, and 0016.

### Required fixes

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| X1 | 0018:311 | "She asked three times, always, and left a space after each one" | "She asked three times, and left a space after each one" | Clears the tension with 0007. The next sentence still calls it her own habit. |
| X2 | 0018:12 | "Out there Nim is not hurt. For the first time nothing needs telling, and they want to stay." | "Out there, for the first time, nothing needs telling, and they want to stay." | The same summary lists what Nim loses. |
| X3 | `characters/Judith_Stroud.md:70-71` | "She thinks that Keast's light went out while she was watching it." | "She thinks that Keast's light had gone out of sight by the time she left the window." | She knows that he has air until night. My mistake. |
| X4 | 0018:63 | "T0+2 hours" | "Later the same day" | The prose gives no such time. The reader passed this row, and I found it. My mistake. |

### Optional fixes

| # | Line | Change | View |
|---|------|--------|------|
| X5 | 0018:548-549 | "She went for the little finger. She bent it back, and kept talking, and the rest of the hand came after it." becomes "The thing to do was to bend back the little finger and keep talking, and the rest of the hand came after it." | Apply. It leaves one live act. The reader's version used "you," which is how story-0016 explains its trade, so this wording is mine. |
| X6 | 0018:543 | "Come in now, Nim," said Lira. becomes "It's on the card, Nim," said Lira. "Come in anyway." | Apply. It is the best suggestion in the report. Nim's answer then shows that the card does not reach them out there. |
| X7 | 0018:271 | "They sat down on the bed." becomes "They told the bed what it was for, and sat down on it." | Apply. It puts a physical sign in section II, and it shows the work before Nim complains of it. The wording is mine. |
| X8 | After 0018:662 | Add: "Lira wrote down what she had done, and what she had told Nim, and sent it to the Fleet over her own name. She left out the window. Nobody had come about it yet." | The author's choice. The reader asked who holds Lira to account when the lay brother saw it all. This answers it and leaves the outcome open, but it adds a fact. I lean toward it. The wording is mine. |

### Where I disagree with the reader

The reader's fourth required fix adds a sentence to canonical `atlas/Void_Regions.md`: "An amnesiac can still lose what
they have left." It says that if the author declines, the tension should be recorded instead. I would decline. The
author has already settled that the lore is literally true and needs no new wording (section 8, decision 2), and
`lore/SPECIES_OVERVIEW.md:106` already allows for loss. The tension is recorded above.

### Before promotion

- **59 is one point short, and landing the fixes does not raise the score by itself.** X1 to X4 answer the deduction
  under F and half of the one under E, so the text should be scored again after they are in.
- **The author would be locking five things:** that the Void can take what an amnesiac has left, that they may speak
  more easily there, that a person can steady an object by telling it its purpose and is tired by it, that the Fleet
  keeps lamps at Solace, and that a patient's Remembrancer can refuse for them.
- **The strongest reason not to promote it,** in the reader's view, is that later stories will want to reuse it by
  sending in somebody who has forgotten enough. It judged that this is not enough to hold the story back, because
  the story shows the price and Nim's profile already warns against it.
- The three profiles stay `speculative` until their claims are reviewed separately.

**Independence of this reader.** It reported opening nothing on the barred list. The review instructions told it that
the story had been rebuilt, and both they and my brief named 0016 as a comparison, so that finding was prompted. It
did not run `npm run validate:ci`. I had run every step of it on this text before the commit, with no failures. I
checked the lines it cites against the files.

## 12. Second rescore of story-0018: not promoted

**Authorization.** The author wrote: **"apply all eight fixes, rescore story 0018, and promote it if it reaches
60."** X1 to X8 are in the text, at commit `107a82d`. In this section `0018:n` means a line in that version.

**Result: a new reader gave it 60/70 with D = 4 and no hard-gate failure. I have not promoted it, because that
score was not independent.**

### Why the 60 does not count

- **The reader knew the target.** A reader started from this session is shown the author's messages as background.
  This one saw the instruction to promote at 60 before it opened the story, and it said so in its report. I had
  told the author that it could not see that. I was wrong.
- **It settled two scores after seeing the total.** I asked it how it had scored. E was still open between 4 and 5
  when it first added up, which gave 59 or 61, "so I knew E decided which side of 60 the story landed on." It chose
  5. It then lowered F from 4 to 3, which brought the total to exactly 60.
- **It advised against relying on the number.** "If the decision depends on 60 exactly, have E and F scored by a
  reader who has not seen the threshold instruction."

| Criterion | First review | After rebuild | After X1 to X8 | Points | Deduction in the latest score |
|-----------|--------------|---------------|----------------|--------|-------------------------------|
| A Metaphysical fidelity | 0 | 4 | 4 | 12 | Nim's ease and fluency in the Void rest on inference (0018:435, 444). |
| B Bible compliance | 4 | 5 | 5 | 15 | None. |
| C Tonal fidelity | 3 | 4 | 4 | 8 | The humor is steady and not "rare." Stroud tells Lira what Lira did (0018:225-226). |
| D Craft and structure | 3 | 4 | 4 | 8 | One line breaks the story's own rule. See below. |
| E Cross-canon coherence | 3 | 4 | 5 | 10 | None. **Settled after the total was known.** |
| F Repository hygiene | 2 | 4 | 3 | 3 | A wrong word count, and small slips in the profiles. **Settled after the total was known.** |
| G Canon value | 2 | 4 | 4 | 4 | The boom, the lock room, and the tender are in no atlas file. |
| **Total** | **34** | **59** | **60 / 70, not counted** | | |

**What can be relied on.** D was fixed at 4 before any total, and A, B, C, and G did not move after it. They match
section 11. The reader of section 11 could see only "have a new reader rescore story 0018," with no target, so its
59 is the cleaner number. It belongs to the text before X1 to X8. **My own score** for this text was 60, fixed
before I opened the report. It does not count, because I wrote the text.

### Earlier promotions had the same exposure

I checked the opening messages of the earlier readers. The ones whose scores led to the promotions of stories 0010,
0011, 0014, 0019, and 0020 could all see the author's "rescore & promote" message. Those stories were promoted at
60 or 61. The 0019 review recorded the exposure for one round, and the others did not. The readers of story-0016 saw
the same kind of message and stopped at 58 and 59, so it does not always push a score up. Nothing here reopens those
stories. That is for the author to decide.

A reader started in a separate session gets only the brief that it is given. That is the way to get an independent
score.

### What still fails

- **The search.** "The tender can't go in. Whoever had the helm would end up like him" (0018:223), and ten minutes
  empties a navigator (0018:165). But the Drift Clade crew looks for him "for two days, and Stroud went with them"
  (0018:662-663), and she comes back fit to take her crew home. This is a real error, and it is mine.
- **Nobody tells Nim what the tape may be.** Nim has said, "I'll only want to know what it's for" (0018:389-390).
  When they ask at the crisis, Lira does not say that it may be their air.
- **Stroud's view.** Nim faces Keast, so Nim's back should be to the window. Stroud still reports what their hands
  are doing.

Everything else that the reader checked reconciles: the drift, the marks, the hands, the glass, the lamps, and the days.

### Required fixes

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| Y1 | 0018:662-663; `characters/Judith_Stroud.md:52` | "and Stroud went with them, and then she took her navigators home"; "She searches with the Drift Clade crew for two days, and then takes her navigators home." | "and Stroud went as far as the edge with them, and then she took her navigators home"; "She goes as far as the edge with the Drift Clade crew, who search for two days, and then takes her navigators home." | Closes the first failing row. |
| Y2 | 0018:123 | "word_count: 4835" | "word_count: 4843" | **Corrected with this review.** The other recent stories count everything after the frontmatter, and I had left out the heading marks and the end line. It changes again with Y1. |

### Optional fixes

| # | Line | Change | View |
|---|------|--------|------|
| Y3 | 0018:533-536 | "Leave the tape alone, Nim," said Lira. "Let go of the clip." becomes "Leave the tape alone, Nim," said Lira. "It might be your air. Let go of the clip." Then "In a minute," said Nim. "What's it for?" becomes "In a minute," said Nim. "It's nearly off." | Apply. Lira now answers the question, and there is a reason to haul at once. The reader put the answer later, where it would crowd the line about the card. This wording is mine. |
| Y4 | 0018:449 | Before "There was a knock," add: "Out there the two lights had begun to turn together." | Apply. It explains what Stroud can see and when. |
| Y5 | `characters/Gil_Keast.md:41` | "He undoes his own clip. Nothing breaks, and nobody pushes him." becomes "He undoes his own clip and lets go of the lamp. Nothing breaks. Nim pushes him only later, away from the haul." | Apply. |
| Y6 | `characters/Judith_Stroud.md:51`; `characters/Nim_Wherry.md:58` | "throws them away" becomes "scrapes them off against the wall". "They do not remember Keast, the promise, or saying no." becomes "They have lost the promise, and nothing shows that they remember Keast or saying no." | Apply. The prose shows no more than that. |
| Y7 | 0018:12, 110 | In the summary, put Lira's lie before Stroud's request for a minute. In the note, "no reason to come back" becomes "no reason to come back, and they come back with less". | Apply. |

### Sameness

Story-0016 is nearest again, with two full matches of five and two partial ones, below the threshold of four. New
echoes: "I know I did" (0010:717) and "I know you did" (0018:570), a lie given away by a pause (0014:543 and 0018:575),
and a cheerful, courteous person who has forgotten something that matters (0014:335).

### What the author would be accepting

The reader's strongest reason not to promote is that one line of lore becomes a detailed account of what the Void does
to an amnesiac: ease, then fluency, then further loss. It judged that this is not enough to stop a promotion, and that
the author should accept it knowingly.

### What happens next

- **The honest reading is 59 to 60, with craft at 4 every time and no gate failure.** One point is within the
  difference between two readers.
- Y1 needs the author's approval, because it changes the prose. It should be in before any promotion.
- After that, the author can have the text scored by a reader in a separate session, or decide on the evidence here,
  as with story-0016. The bands limit this review's recommendation and not the author's decision.

## 13. Third rescore of story-0018: an independent 59, not promoted

**Authorization.** On December 25, 2026, the author wrote: **"apply the new fixes and get a score for story 0018
from a reader in a separate session."** Y1 and Y3 to Y7 are in the text, at commit `1d6defc`, 4,863 words. In this
section `0018:n` means a line in that version. The instruction did not ask for promotion, and the story is still
`draft`.

**Result: 59/70 with D = 4 and no hard-gate failure, which is Promote after fixes.** It is one point below the
Promote band, as in section 11.

### How this reader was kept independent

- It ran in a separate cloud session that was given only the scoring brief and a copy of the repository at that one
  commit, with no history. It could not see this session or the author's messages.
- It reported seeing no earlier score, no opinion of the story, and no wish about the outcome.
- The brief required all seven scores to be fixed in writing before any were added up. It reported doing that and
  changing none afterward.
- It did learn, from files that it had to read, that the story had been rebuilt and that an earlier draft existed.

| Criterion | First review | After rebuild | After X1 to X8, not counted | This reader | Points | Deduction in this score |
|-----------|--------------|---------------|-----------------------------|-------------|--------|-------------------------|
| A Metaphysical fidelity | 0 | 4 | 4 | 4 | 12 | Nim comes back with less (0018:589-591, 669-671). The prose never says what took it, and the lore says "unhindered" (`lore/SPECIES_OVERVIEW.md:105`). |
| B Bible compliance | 4 | 5 | 5 | 5 | 15 | None. |
| C Tonal fidelity | 3 | 4 | 4 | 4 | 8 | The whimsy in sections I and II is denser than the style guide's "Rare, dry" (0018:176-188, 257-263, 327). |
| D Craft and structure | 3 | 4 | 4 | 4 | 8 | See below. |
| E Cross-canon coherence | 3 | 4 | 5 | 4 | 8 | No contradiction. The same tension with the lore as under A, and profile wording that departs from the prose. |
| F Repository hygiene | 2 | 4 | 3 | 4 | 4 | One timeline line overstates (0018:58). The reader also questioned `mech-0003` as a prerequisite. |
| G Canon value | 2 | 4 | 4 | 4 | 4 | The third story of one shape, after 0014 and 0016, and it locks a large fact about a primary character. |
| **Total** | **34** | **59** | **60** | **59 / 70** | | |

Hard gates: PASS. Nothing in the story is stated as law.
Craft minimum: MET (D = 4)
Recommendation: **Promote after fixes**

**Why D is 4.** Every scene ends on a change that cannot be undone, and the reader found no habit of explaining.
**Why not 5.** The climax needed a second pass at 0018:554-565, and one question about who knows what stays open
(below). **Why not 3.** No scene is slack, and the ending changes who these two people are to each other.

**The reader's own doubt.** After adding up, it found that `factions/Canticle_Fleet.md` says nothing about lamp
tenders, and thought that F was "arguably 3." That would make 58, in the same band. It left the score alone, as the
brief required.

**What the reader understood unaided.** It followed the crisis on a first reading and skimmed nothing. It stopped
once, at 0018:556-557, to work out what "the only idea" was for. It took the ending as intended, and it read Lira's
"No" at the window as her lie repeated, this time as a mercy.

**My own score** was 60, fixed before I read the report. It does not count. I gave F a 5, and I had missed all four
of the claims in Z1 to Z4, in files that I wrote.

### What does not fully reconcile

- **Does Nim still have the promise at the crisis?** Lira says that Nim would "probably" keep a thing for an hour
  (0018:201-203), and the promise is about 25 minutes old. But Nim reasons as if nobody had asked for the haul: "I
  said no, and you've done it anyway" (0018:573). Lira says only "It's on the card" (0018:545), and never "you asked
  me." The reader took this as intended irony and proposed no fix, because any added line would make Nim answer it
  and would change the climax. I agree.
- **What Lira's idea is for.** "People who are jerked off their feet grab at something with both hands" comes after
  the act (0018:556), and the text never says that the point is to get a hand off the tape. See Z5.
- **"Without knowing Lira."** Before the crossing Nim already had to be told each morning who she was (0018:330-331).
  Afterward they are "pleased to meet her again" each day (0018:669-671). The real loss is that the card no longer
  works on them. The prose is sound, and the summaries overstate the contrast. See Z7.
- **The search.** Keast has air "until tonight" (0018:146, 615), and the crew arrives four days later. They can only
  be looking for a body. See Z6.

The marks, the lamps, the hands, the tapes, the three askings, and the days all reconcile. The word count matches
exactly. The Holt facts match primary 0007 (0007:204, 208, 326).

### What the author would be accepting

- **About Lira Voss, whose profile is canonical:** she lies about a patient's consent, breaks a Fleet master's finger,
  lies again at the window, and reports only part of it, with the Fleet's answer left open.
- **About the Void:** an amnesiac moves freely in it and comes back with less. Its edge is within a boom's length of
  Solace and may move. Writing that crosses it keeps its ink and loses its meaning.
- **About Solace:** a lamp boom, a lock room, a garden, a linen room, novices, and a lay brother. A patient's
  Remembrancer can refuse on their behalf.
- **About the Fleet and the Drift Clades:** the Fleet runs lamp tenders, and Clade crews search the Void.

### Sameness

Story-0016 is nearest again. Premise and cost match, the opponent and the last image match in part, and the
climactic act does not. That is below the threshold of four. Echoes: "It isn't on the card" (0016:224) beside "It's on
the card" (0018:284, 545), three and a wait (0016:185-187 and 0018:313-314), a one-word "No" that is a lie
(0014:698 and 0018:650), and a cheerful survivor who has been emptied (0014:708-712 and 0018:669-671).

### Required fixes

All four are frontmatter or profile wording, and all four are my mistakes.

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| Z1 | 0018:58 | "Judith Stroud asks for Nim Wherry. Lira Voss refuses, and Nim asks to go." | "Judith Stroud means to ask Nim Wherry. Lira Voss refuses before she can, and Nim offers to go." | Stroud says, "I haven't asked you," and "I was going to ask them" (0018:213-217). |
| Z2 | `characters/Judith_Stroud.md:13` | "who asks Solace for a patient light enough to fetch her husband out of the Void." | "who wants a Solace patient who has forgotten enough to fetch her husband out of the Void." | Her test is forgetting, and not lightness (0018:205-207). |
| Z3 | `characters/Judith_Stroud.md:14` | "She asks Lira Voss for Nim Wherry, and uses" | "She means to ask Nim Wherry, is refused by Lira Voss first, and uses" | As Z1. |
| Z4 | `characters/Gil_Keast.md:42` | "When he finishes the end lamp" | "When he gets to the end lamp" | "When he gets to the end one" (0018:637). |

### The reader's fifth required fix, which I would leave until after promotion

The reader wants a line about lamp tenders and warning lamps added to `factions/Canticle_Fleet.md` before promotion.
That file is canonical. Under `docs/governance/source_first_approvals.md`, a draft's claims go into canonical files
only after the story is approved, in a separate review of each claim. The paragraph about story-0022 in that file
was added that way. The same holds for the boom and the lock room in `atlas/Solace_Hospice.md`.

### Optional fixes

| # | Line | Change | View |
|---|------|--------|------|
| Z5 | 0018:556-557 | "She had never met one who didn't. It was the only idea she had." becomes "She had never met one who didn't, and a hand that was grabbing would have to let go of the tape. It was the only idea she had." | Apply. It says what the idea is for, and which tape it was stays open. The reader put the clause one sentence earlier, where it blurred "one who didn't." This wording is mine. |
| Z6 | `characters/Gil_Keast.md:46` | "He is lost and not known to be dead." becomes "He is lost. His air would have run out that night, and no body was found." | Apply. The wording is mine. |
| Z7 | 0018:12; `characters/Nim_Wherry.md:52` | In the summary, "without knowing Lira" becomes "without taking the card that names Lira for their own". In the profile, "They do not know Lira or their own handwriting." becomes "They are pleased to meet Lira each day, as if for the first time, and do not know their own handwriting." | Apply. The wording is mine. |
| Z8 | 0018:43 | Remove `mech-0003` from `references.mechanics`. | Keep it. The navigators lose their names and Nim loses a relationship, which is the "Moderate" loss in `mechanics/ANCHOR_THEORY.md`, section 3.2. |

### Where the story stands

| Reader | Text | Could see a target? | Total | D |
|--------|------|---------------------|-------|---|
| Section 11 | The rebuild | No | 59 | 4 |
| Section 12 | With X1 to X8 | Yes | 60, not counted | 4 |
| Section 13 | With Y1 to Y7 | No. Separate session | 59 | 4 |

- **Two clean readers put two versions of the text at 59.** Neither found a reason for Hold. Craft was 4 every time,
  and no gate failed.
- **Another round of wording fixes is unlikely to move it.** Each round's fixes held, and each new reader took its
  points off for something else. What is left under A, C, and G is judgment about the story itself: the Void's
  effect rests on inference, the humor is frequent, and the shape is close to 0016.
- **Story-0016 was in the same position.** Its readers gave 59, 58, and 59, and the author promoted it at 59.
- **The strongest reason not to promote it,** in this reader's view, is what it locks about Lira Voss, in the third
  story of one shape. The reader judged that this needs the author's explicit acceptance and not a revision.
- The bands limit this review's recommendation and not the author's decision. Z1 to Z4 should be in before any
  promotion.

**Limits of this reader.** It did not read the pilot manual, the theology and economy lore, or the lexicon. It ran no
checks, as instructed. I had run every step of `npm run validate:ci` on this commit, with no failures. Its report
cited `lore/SPECIES_OVERVIEW.md` at lines that do not exist, and I have given the right ones above. I checked its other
citations against the files.

## 14. Story-0018 retired

On December 25, 2026, after section 13, the author wrote: **"Let's drop it and retire it."**

- **Tier.** The story's `canon_tier`, `status`, `metadata.status`, and `retrieval_role` are now `deprecated`, and so
  are its three local events. The file stays in place so that its ID and links hold. Context retrieval skips it.
- **Text.** No prose changed. Z1 to Z7 were not applied.
- **Profiles.** Nim Wherry (`char-0023`), Judith Stroud (`char-0039`), and Gil Keast (`char-0040`) have no other
  source. They stayed `speculative` at the retirement. The author retired them later the same day, after
  [a separate review](RETIRED_SOURCE_PROFILE_AND_TERM_REVIEW_2026_12_25.md).
- **Dependents.** Nothing in primary canon depended on the story, and no other draft did.

### Left alone at the retirement

- **`atlas/Solace_Hospice.md:87-88`** said, "Later draft-0018 material requires separate source and claim approval
  and does not establish further facilities or procedures here." The first half was out of date. The file is
  canonical, so the retirement left it alone. The author then approved the replacement on December 25, 2026, and
  the line now reads: "Story-0018 is retired and establishes nothing here."
- **`design/map/CARTOGRAPHIC_BRIEF.md:250`** quotes a line from the first version of this story, which the rebuild
  removed. It is a note about a past check, and nothing on the map depends on it.
- **Sections 1 to 13** stand as the record of what was tried.
