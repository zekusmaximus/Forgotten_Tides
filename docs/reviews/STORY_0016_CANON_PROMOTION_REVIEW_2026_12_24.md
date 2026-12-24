# Canon Promotion Review: Story 0016

This review scores draft story-0016, *The Lie That Learned the Hallway*, against the canon that
story-0014 settled today.

**Result: 42/70 with D = 3, which is Hold.** An independent reader scored craft at 2, which would
make it 40. Both are Hold, and wording fixes alone cannot reach 60.

- **Locked story-0014 already does most of it:** the board that swallows its warnings, the truth
  that shakes the floor until Mael's voice steadies it, and the call from a worried mother.
- **The sacrifice and the rescue are not connected.** Nessa gives up a memory to correct a map.
  The hard choice at the door comes later, takes one line, and a stranger pays for it.
- **The people behind the door cannot be counted.** Two clerks disappear, and nobody is left
  holding the door.
- **One thing here belongs to no other story:** a tapping behind a second door, and no way to know
  whether anyone is there. Section 7 proposes a revision built on that.

No manuscript, profile, or canon file was changed. Citations such as `0016:312` give a line in that
story's `manuscript.md`.

**Update, later the same day:** the author approved the rebuild, and it is recorded in section 10.
The scores and line numbers in sections 1 to 9 belong to the text at commit `6ed6c9d`.
A new reader then scored the rebuilt text at **59/70, Promote after fixes** (section 11).
After the fixes, another new reader scored it at **58/70, Promote after fixes** (section 12). After a second
round of fixes, a third new reader scored it at **59/70, Promote after fixes** (section 13). The author then
approved the last nine fixes and **promotion at 59**. It is now `primary_canon` (section 14).

## 1. Scope and baseline

- **Story:** story-0016, `draft` / `draft` / metadata.status `draft`.
- **Commit:** `6ed6c9d`.
- **Checks:** every step of `npm run validate:ci` passed, with 0 hard failures and 0 soft
  warnings.
- **Compared against:** primary stories 0010, 0011, 0014, 0017, and 0022.

## 2. Summary table

| ID | Title | Total | Hard gates | Craft (D) | Final recommendation | Fixes | Depends on |
|----|-------|-------|------------|-----------|----------------------|-------|------------|
| story-0016 | The Lie That Learned the Hallway | 42 / 70 | PASS | 3 | **Hold** | 1 revision, 12 fixes | primary canon only |

## 3. Hard-gate failures

None. One point was close enough to check. The witness says that a duplicated door can answer in a
human voice: "Of course they are. That is what duplicates do." (0016:752) No mechanics document says
so. It is one character's opinion and nothing in the story confirms it, so I count it under
criterion A. Decision 2 in section 8 asks about it.

## 4. Recommended order of work

Story-0016 now depends only on primary canon, and no story depends on it. It can be revised, left,
or retired without holding anything else up.

## 5. Cross-story register

### Nearest stories

| | 0016 (draft) | 0017 (primary) | 0014 (primary) |
|---|---|---|---|
| **Premise** | A clean map hides a damaged hall | A clean chart hides a burned anchor | A calming sentence hides failing walls |
| **Opponent** | An unseen director, and the board | An unnamed supervisor | Hedda Brannic |
| **Climactic act** | Corrects the map, with an Archivist witness | Corrects the ledger, with an Archivist witness | Tells the truth, then lets his mother take the blame |
| **Cost** | A childhood memory, and perhaps her post | His standing | His mother's name |
| **Final image** | At the route table, with the corrected map | In the annex, with the corrected ledger | Two people in a queue, going through his words |

- **Against 0017: three matches of five, and part of a fourth** (both opponents are official voices
  that threaten the clerk's post). Both openings distrust a clean display (0016:135, 0017:169), and
  both endings add one more sentence at the bottom of the record (0016:938-950, 0017:870-872).
- **Against 0014: one of five by the table, but three whole scenes repeat.** See the register.
- **It follows the shape that `docs/STYLE.md` section 16 asks writers to avoid:** a clerk finds a
  discrepancy, makes an accurate entry, pays with one memory, and ends beside the record.

### Contradiction and sameness register

Primary canon is favored in every row, so the draft yields.

| Item | Evidence | Finding |
|------|----------|---------|
| The rule she pays for | 0016:632-633, 699-700; 0014:284-285 | Nessa's order that live clerks override the board is treated as new. Mael has already broadcast it: "If a route sign contradicts a live clerk, trust the live clerk." |
| Warnings fading on a board | 0016:161, 612; 0014:300-310 | The same event with the same cause. |
| The truth shakes the floor, and his voice steadies it | 0016:675-702; 0014:567-646 | This is 0014's climax, smaller and with no visible cost. Mael's profile warns against that. |
| A mother calls | 0016:890-936; 0014:344-398 | In both, a mother on a private channel asks a plain question, her child gives a partial answer, and she says, "That is not what I asked." (0016:919, 0014:378, and also primary 0019:305) |
| The sentence on the far wall | 0016:216-218; 0014:721-722 | It appears here as a new event. It is already there at the end of 0014. |
| Five saved, the sixth lost | 0016:735-809; 0014:321-322, 671-673 | The same numbers. In both, the lost person's name is kept from the reader (0016:802, 0014:336). |
| What the station has lost | 0014:671-672, 702-704; `atlas/Heliodrome.md`, "After the Rescue" | The east market, forty rooms, and everyone moved off Deck Three. The draft mentions none of it. |
| The map lesson | 0016:542-545; primary 0011:274-275, 487 | A mother teaches that a map is a promise. Story-0011 owns it. |
| Mael | 0016:470-474; `characters/Mael_Ivar.md` | He agrees that "we" lied "without flinching." In canon he has just let his mother take the blame for his lie. The line may stand, but the scene should know it. |

## 6. Card

### story-0016 — The Lie That Learned the Hallway

Current tier: draft / draft / metadata.status draft
Hard gates: PASS
Craft minimum: CAPPED at Promote after fixes (D = 3); the total is lower, so Hold applies
Depends on: primary canon only (story-0014; story-0001 is listed but not used, see F12)
Depended on by: none

**What it establishes:** Nessa Iral (char-0020), a junior cartographer on the Heliodrome, finds that
the route board has dropped a damaged hall on Deck Six because residents repeat Mael Ivar's
reassurance. She seals a childhood memory in a stone to force the hall back onto the map. Five
residents and four workers get out, and one person does not. Public trust in the Authority falls.

| Criterion | Score | Weight | Points | Evidence |
|-----------|-------|--------|--------|----------|
| A Metaphysical fidelity | 3 | 3 | 9 | The memory is spent on the page and stays spent (558-566, 905-909). How it works is not explained: a memory of one hallway must "teach the map what a true hallway costs" (451-452). Duplicates that answer have no source (752). |
| B Bible compliance | 4 | 3 | 12 | The dementia is not cured, and all three `bible_refs` resolve. Deduction: a broadcast stops the floor dipping, and no cost is shown (687-702), against bible section 7.7. |
| C Tonal fidelity | 3 | 2 | 6 | Grave throughout, but people trade maxims under pressure: "Ugly does not travel well" and "That is why it might survive" (485-487). |
| D Craft and structure | 3 | 2 | 6 | See below. |
| E Cross-canon coherence | 2 | 2 | 4 | Nothing flatly contradicts canon, but the draft presents settled facts as new and leaves out the station's losses. See section 5. |
| F Repository hygiene | 3 | 1 | 3 | The summaries and events never say that someone is lost (12, 55, 88). `references` repeats `cross_refs` exactly (13-42). |
| G Canon value | 2 | 1 | 2 | Story-0014 already locks the strongest device. |
| **Total** | | | **42 / 70** | |

**Recommendation: Hold.** Even with full marks for A, B, E, and F, the other three scores would leave
it at 59.

#### Why craft is a 3 and not a 4

1. **The sacrifice does not reach the climax.** The story says so itself: "Enough for the map. Not
   enough for rescue." (768) The map brings a crew that a call to maintenance would have brought.
2. **The hard choice is barely felt.** Nessa makes it in one line, from another deck, about someone
   she has never met (784). Nothing comes back to her for it.
3. **Scene III is slack.** Mael supplies the solution (444), the witness explains it (451-452), and
   nobody opposes her. The director never appears.
4. **The ending is soft.** Nessa is back at the route table, rewording a maxim (938-950). Whether she
   loses her key is never settled (831).
5. **It explains what it has just shown** (249, 319-321, 671, 815, 888, 935-936).

**The case for a 2:** the reader gave it 60 to 40. The climax rests on a headcount that does not add
up, on top of the faults above.

**The case for a 3:** the scenes are in a sound order, the losses are permanent, and the rescue heard
over audio (708-809) is tense.

#### Tic counts

| Tic | Limit | Count |
|-----|-------|-------|
| One-line verdicts | 2 per scene | 21 in six scenes. Scenes II, IV, V, and VI are over |
| Closing aphorisms | 1 per story | About 14, such as "Truth was not kinder than lies. It only failed differently." (888) |
| Negation fragments | 1 per scene, never two in a row | Over in scenes II, IV, and V. Two in a row at 648 and at 823-825 |

#### Ledger rows that fail

| Row | Lines | Problem |
|-----|-------|---------|
| People behind the door | 195, 312, 375, 610, 649, 809 | Six residents are missing, and four workers and two clerks go in after them. That is up to twelve. Then it is six people. Nine come out and one is lost. The two clerks are never mentioned again. |
| The door | 349-355, 414, 593-594 | The witness can hold it only for minutes, then walks back to the office with Nessa. Nobody is left holding it. |
| Where Nessa is | 550, 593 | She grips the route table while she is still on Deck Six. |
| The clock | 140, 167, 209, 269, 307, 596, 853 | Third watch, a clerk on night duty, a dawn queue, and "all morning" do not fit story-0014, where first watch is dawn. The same "night clerk" is still at work that night. |
| Which day | 172, 209-218 | It is at least one dawn after Mael's first bulletin. The first such dawn is 0014's last scene, and this queue does not match that one. |
| The stone | 860, 868 | It is sealed in a pouch, and then Nessa says: "The route table still needs it." |

**Checked and sound:** the director is "her" (837), which fits Hedda Brannic. Deck Six was already
losing its orientation in 0014 (0014:184), and a soft wall beside a mural of mirrors is there too
(0014:188).

**Contradictions found:** none that cannot be reconciled. See section 5.

## 7. Fix list

### The revision

The present plot belongs to 0014 and 0017. The door does not. I would rebuild the story around it,
with a different person at the center.

1. **The door.** A maintenance cutter has been working on a folded door on Deck Six since first
   watch. From the other side come three taps, a pause, and two taps. It is her crew's signal. Four
   of them went in to look at rooms for the people brought up from Deck Three, and one is her work
   partner of many years.
2. **The map.** Nessa Iral comes down in person. The hall is not on the board because she took it
   off. Last night's count of the hall came back empty, so she drew the west loop clean to keep people
   out of it. The people from Deck Three said the loop over to one another all evening, and nobody
   said this hall. That is why it is going.
3. **What Nessa wants.** The first door frame also carries the west loop, and those people are asleep
   along it. She wants the frame held, the reachable people brought out, and the rest sealed.
4. **Three come out.** The tapping goes on behind the second frame. The witness points out that the
   station keeps what it hears (0014:259-260), and the cutter has been tapping back all morning.
   Nessa tells her to hold.
5. **The cut.** The cutter has the frame on her shoulder. She gives it to the youngest of the crew
   and cuts toward the tapping. She gets her partner out. The frame folds on the one she gave it to.
   The last thing they hear from him is "Tell my sister I was not lost."
6. **The partner.** He knows his name, his deck, and her. He does not know the signal.
7. **The sister.** The cutter takes her the message, and tells her who handed him the frame.
8. **The last image.** The hall is sealed, and everyone is accounted for. The two of them walk past it
   on the next shift. Three taps, a pause, two taps. Her partner does not turn his head.

The reader never learns whether he lost the signal in there or never sent it. Both fit canon: people
come out of such places with something missing, as the key-cutter does (0014:677-678), and the walls
keep what they hear. The story should not choose. The title then covers Nessa's map, the count that
says everyone is accounted for, and the tapping.

| Design gate | Answer |
|-------------|--------|
| Want | Her partner back |
| Opponent | Nessa Iral, who took the hall off the map and needs the frame held. She is probably right |
| Climactic act | She puts the frame on someone else's shoulder and cuts |
| Price | The crew member who takes the frame, and his sister |
| Difference | A manual worker, not a clerk. A choice about whom to save, not about what to say. An ending with no record, desk, or queue |
| Turn | The reader believes the tapping proves that someone is there |

**What stays:** the taps, the folded door, "hold the first frame or cut toward the voice," the
message to the sister, Nessa, the witness, and the west loop. **What goes:** the duel with the board,
the call to Mael, the memory stone, the mother's call, and the ugly map.

**What it costs:** nearly all the text would be new. The cutter, her partner, and the crew member
need names and profiles, and Nessa's speculative profile would need rewriting. Primary story-0012
also has knocking behind a wall (0012:263-284). There it leads to a living person, so the scenes
should not be staged alike.

This is a proposal and has not been scored. The new protagonist, with Nessa as her opponent, came from
the independent reader. The canon-safe ending and the link to Deck Three are mine.

### Fixes to the current text

These would make a cleaner draft, but not a promotable one. The revision would replace most of them.

| # | Line | Current | Proposed |
|---|------|---------|----------|
| F1 | 312 | "Four workers. Two residential clerks. They were checking the unaccounted rooms." | "Four workers. They were looking for the six who never got to their rooms." |
| F1 | 375 | "Six people are behind an uncertain door on Deck Six." | "Ten people are behind an uncertain door on Deck Six." |
| F1 | 377 | "The restricted report says two workers." | "The restricted report says six." |
| F1 | 610 | "Six people inside." | "Ten people inside." |
| F1 | 649 | "a jagged break and six small resident marks behind it" | "a jagged break, with six small resident marks behind it and four for the workers" |
| F2 | 550 | "gripped the edge of the route table" | "gripped the rail under the mural" |
| F3 | 351-353 | "For minutes." and "How many?" | "For a while." and "How long?" |
| F3 | 593 | "They returned to the route office by the unsafe way." | "Two live clerks came through from the west loop and took over the door, and the list of what it was made of. Nessa and the witness returned to the route office by the unsafe way." |
| F4 | 542-545 | "She remembered being told that maps were promises" to "because we keep correcting them." | "She remembered asking what you did if a door had gone, and her mother saying, you stand where it was and shout, and somebody who lives there will come." |
| F5 | 919 | "That is not what I asked." | "I said safe." |
| F6 | 209-210 | "The concourse below had formed its dawn line around the water station." | "The concourse below had formed its dawn line around the water office. It was twice as long as it used to be. The east market was gone, and the people from Deck Three were still living out of one bag each." |
| F6 | 216 | "Mael's shorter sentence had appeared without anyone authorizing it." | "the station still had Mael's sentence up, in the short form it had made for itself." |
| F7 | 700 | "They added one more line now: live clerk over board. Live clerk over board." | "They added a line that Mael had given them in his first bulletin: trust the live clerk." |
| F8 | 659, 831 | "The director will revoke your key." and "Director wants your key." | "Brannic will revoke your key." and "Brannic wants your key." |
| F9 | 140, 167, 269, 307 | "at third watch"; "the Authority clerk on night detail"; "People passed here all morning."; "after first watch" | "in the night"; "the Authority clerk on the desk"; "People have been passing here since first watch."; "at first watch" |
| F9 | 596, 626, 651, 706, 853 | "the night clerk" | "the desk clerk" |
| F10 | 860 | "sealed the memory stone in a gray pouch" | "held out a gray pouch for the memory stone" |
| F11 | 357, 621, 671, 815, 823-827, 888 | "That was also an answer."; "Not metaphor. Weight."; "That was the first cost."; "Trust did not break like glass. It lost density."; "Not collapse." to "Work."; "Truth was not kinder than lies. It only failed differently." | Delete all six |
| F12 | 88 | "The corrective route saves stranded residents but erodes public trust in Heliodrome Authority signs." | "The corrective route brings out five residents and four workers. One resident is lost behind the duplicated door, and public trust in Heliodrome Authority signs falls." |
| F12 | 12, 55 | The summary and the chronology leave out the loss | Add it to both |
| F12 | 26, 41 | `story-0001` in both lists | Remove it. The prose never mentions the rescue or the ship |

## 8. Author decisions

**1. Which route for 0016?**

| Option | What it costs |
|--------|---------------|
| **A. Rebuild it around the door (recommended)** | In effect a new story under the same title and ID. Needs new names, new profiles, and a new score. |
| B. Apply the fixes only | Little work, but it stays a draft. |
| C. Retire it | Nothing depends on it, and 0014 stands without a sequel. The rescue is lost. |

I recommend A because many of the anthology's recent protagonists are clerks, auditors, or
officials deciding whether to say something. This would be a worker deciding whom to save.

**2. May the station give back a sound?** In canon the walls keep what they hear and show it as
lettering. A tapping that might be the wall's own goes one step further.

- **Yes, as a possibility the story never confirms (recommended).** It locks no new rule.
- **No.** The partner must then clearly be the one tapping, and the ending needs another last image.

**3. May Nessa be the opponent?** Her profile is speculative, so either answer is open. She would no
longer spend her childhood route, and the profile calls that her first major act.

## 9. Method note

- I read story-0016, both linked character profiles, and primary stories 0014 and 0017 in full for
  this review, and story-0022 apart from its frontmatter. I read the memory mechanics, the
  Heliodrome's file, both linked factions, and the bible sections on its timeline, metaphysics,
  setting, and red lines. For stories 0010, 0011, 0012, and 0019 I reread only the passages compared
  here.
- I fixed my scores before opening the independent reader's report and did not change them.
- The reader had not seen my notes, the earlier reviews, or Nessa's profile. We differ on craft, 3
  against 2, and agree on Hold. The reader also found that the live-clerk rule had already been
  broadcast, the repeated five and one, and the pouch. I checked each against the text.
- Every quotation was checked against the file.

## 10. Rebuild of story-0016

On December 24, 2026, the author answered section 8 with: **"rebuild 0016 around the door, with the
cutter as lead and Nessa as her opponent."** That settles decisions 1 and 3. For decision 2, the
author had been told that asking for the rebuild would count as a yes to a tapping that might be the
station's own and is never confirmed, unless they said otherwise. They did not. The answer did not
cover a new score or promotion, and the story is still `draft`.

### What changed

The text is new. It is 4,344 words, down from 4,701. The door, the taps, the folded frames, the
message to the sister, Nessa Iral, the witness, and the west loop are kept from the old draft.

| Beat in section 7 | Where it is now |
|-------------------|-----------------|
| 1, the door | Section I. The cutter is Agda Pike, and her partner is Wim Tolliver. |
| 2, the map | "It isn't on the card." Iral drew new route cards without the hall, and the residents recited them. |
| 3, what Nessa wants | She asks Pike to hold the frame for one more watch, and then to let it close. |
| 4, three come out | The clerk and one of the others say that they heard no tapping. The third cannot answer. |
| 5, the cut | Pike gives the frame to Rafe Danby, who is nineteen, after refusing to let him have it that morning. |
| 6, the partner | "Was what me, Agda?" |
| 7, the sister | This became the frame of the whole story. See below. |
| 8, the last image | Tolliver does not turn his head. It is no longer the last image. |

### Where the rebuild goes beyond the outline

- **Pike tells the whole story aloud to Danby's sister.** It is her second visit. The day before, she
  brought the cuff and said that it was quick. This gives the story a voice that no other story has,
  and it puts the person who paid in the room.
- **Danby holds the frame with his sister's front door.** He does not know what a door frame is made
  of, so Pike tells him to describe one that he does know. It holds better than it did for her, and it
  wears away as he says it, until he has only the color.
- **Pike is the reason he looks round.** She shouts "I've got him!" and he opens his eyes. Nobody else
  knows this.
- **She pays too.** Two days later she cannot recognize a door frame, and she reads the description to
  the sister from a job docket.
- **The tapping starts again after the residents recite Danby's name.** Three explanations are on the
  page: he is in there, the wall is repeating what it heard, or it is something that the residents have
  made by saying him. The evidence points in different directions on purpose.
- **It ends before the decision.** Pike has her cutting set outside, and a hundred and thirty-nine
  people are asleep along the corner that she would have to cut. The sister, who has heard the signal
  for weeks, has tapped three on the table and stopped. Two more would mean *cut*.

### Design gate

- **Want:** her partner back.
- **Opponent:** Nessa Iral, who needs the frame held because a hundred and forty people are asleep
  along it. The corner does come down when the frame goes.
- **Climactic act:** she puts the frame on somebody who will not refuse, and cuts.
- **Price paid by others:** Danby, his sister, an old man's wrist, and part of what Tolliver knew.
- **Turn:** the reader believes that the tapping proves somebody is there.
- **Difference from recent stories:** a manual worker, a spoken confession to the person she has
  harmed, and an ending with no record, desk, or queue.

### What a cold reader changed

A separate AI reader, which had not seen this review, read the first full draft. It was not asked for
a score. Six of its points forced a change:

- **Nobody asked the residents to say the hall.** Iral now asks them at once. None of them has ever
  been down it, and it goes on folding.
- **Danby stood idle for two watches while Pike cut with one hand.** He now offers to hold the frame,
  and she refuses and tells him why it is dangerous. That makes the later scene worse for her.
- **The two other workers could have held it.** They are now plainly unable to.
- **It was not clear how the frame took him and not Iral.** Pike keeps one foot outside the sill and
  tells him that anybody under it must. When he takes the frame, both his feet are inside, she sees it,
  and she does not tell him again.
- **The evidence about the tapping was loose.** Pike says that Tolliver would never tap over a lit
  flame. Then he does, and she explains it away.
- **Three things repeated story-0010:** an exchange ending "I know I did" (0010:537), two fitters and a
  boy in danger at a wall (0010:601), and an ending inside a silent count (0010:770). The first two are
  gone. The third is less alike now, because the sister's knuckles and the signal are plain, but both
  stories still end on a wait.

### New facts for the author to accept or change

- **Agda Pike** (`char-0036`), **Wim Tolliver** (`char-0037`), and **Rafe Danby** (`char-0038`) have
  `speculative` profiles.
- **Nessa Iral** (`char-0020`) has a new profile, still `speculative`. The loss of her childhood route is
  gone, and so is the title of liaison between the Authority and the Archivists.
- **Where the elders are.** Primary story-0014 leaves them on their way to the school on Deck Two. Here a
  hundred and forty of them have since been moved to the west loop on Deck Six.
- **A frame can be held up by one person saying what it is,** and what they say is used up. Story-0014
  does this with sixty people and a corridor. I read this as the same rule at a smaller scale, but I know of
  no other story on this station where one person does it alone.
- **What the elders leave out can fail.** Story-0014 shows only what their recitation holds up. This is
  the other half of it.
- **Tapping in a wall.** Story-0014 has the walls keep words. The Archivist here says "It's generally
  words," so the text admits that a sound would be new, and nothing confirms it.

### Left alone

`characters/Mael_Ivar.md:58` says that draft story-0016 adds later scenes for him. He is no longer in
it, so that line is out of date. The profile is canonical, and I have not edited it.

### Weak points to test in a new score

- **The last lines ask a lot.** A reader who has lost track of what two taps mean will miss the ending.
- **One long voice.** There is no scene break inside the telling, and the sister never speaks on the page.
  A reader who tires of Pike has nowhere to go.
- **The paragraph of explanations** near the end is the one place where the story stops to reason.
- **Length of the second section.** It is about a third of the story and carries nearly all of the setup.
- **Pike is hard on herself in a way that may ask for sympathy.** A new reader should say whether she
  seems to be confessing or being let off.
- **I wrote both this review and the rebuild,** so this section is not an independent opinion.

## 11. Rescore of story-0016 after the rebuild

Text scored: commit `872a253`, 4,344 words. In this section `0016:n` means a line in that version. The
author asked for the rescore: **"have a new reader rescore story 0016."** The scorer was a new AI
reader, because I wrote both the review and the rebuild.

| Criterion | Before | Rescore | Points | Evidence for the rescore |
|-----------|--------|---------|--------|--------------------------|
| A Metaphysical fidelity | 3 | 4 | 12 | Failure runs in the canonical order: the hall is unsaid, then it cannot be found (0016:195), then it folds. Deduction: the elders' recitation stops the loop from falling (0016:439), and nobody tries that earlier. |
| B Bible compliance | 4 | 5 | 15 | Nothing is cured, a hall and a man are lost, and the right sections are cited. |
| C Tonal fidelity | 3 | 4 | 8 | The climax is restrained. Deduction: dry asides cluster in section II, and 0016:161 tells the sister something she knows. |
| D Craft and structure | 3 | 4 | 8 | See below. |
| E Cross-canon coherence | 2 | 4 | 8 | No contradiction. Deduction: in 0014 a sentence said aloud changes a corridor, and here the hall's name does nothing (0016:248-251). The time each takes can explain it (0014:447-448). |
| F Repository hygiene | 3 | 4 | 4 | Deduction: two profiles misstate the prose. |
| G Canon value | 2 | 4 | 4 | The profiles and the open question can carry later stories. Deduction: it works the same ground as 0014. |
| **Total** | **42** | **59 / 70** | | |

Hard gates: PASS. No new law. One person steadying a small thing with a memory follows
`mechanics/MEMORY_PHYSICS.md`, section 1.1, and attention as a binding force follows the bible, section 3.1.
Craft minimum: MET (D = 4)
Recommendation: **Promote after fixes.** The total is one point below the Promote band. Every fix is
wording or metadata.

**Why D is 4.** Every beat in the longest section changes the situation, and the ending is the strongest
thing in the story. **Why not 5.** Three ledger rows fail (below), and one passage near the end explains
a doubt that the scenes had already shown (0016:488-501). **Why not 3.** No scene is slack, the ending is
not soft, and the explaining is one passage and not a habit.

**What the reader understood unaided.** On a first reading: the sister taps three without knowing it,
leaves the wait as her brother did, and the story stops before *cut*. That is the intended ending. The
reader also saw something that I had not planned: she shows that anybody who lived with him carries the
signal, so the tapping proves nothing.

**My own scores,** fixed before I opened the report, were the same on every criterion. Mine are the weaker
evidence. I gave D the same 4 without finding any of the three failing rows.

### Ledger rows that fail

- **The recitation.** Iral has the elders say only the hall, which they have never seen. They do know the
  loop, and saying it is what stops the fall at the end. A reader will ask why nobody thought of it while
  Danby could still have been spared.
- **The count.** Fifty of a hundred and forty are moved in one watch, and then Iral asks for one watch to
  move the ninety slowest (0016:306).
- **The clerk.** Pike rules out everybody else who could take the frame. She does not mention the clerk,
  who has nothing the matter with her (0016:288, 353-355).

The reader calls the first two the strongest reason not to promote the story as it stands: Danby could
seem to be lost to an oversight of the author's and not of Pike's. It is not a reason for Hold, because
the fixes move no scene and change no outcome.

### The weak points from section 10

- **The last lines** were understood on a first reading.
- **One long voice.** It holds throughout. The cost is that the sister almost disappears as a listener
  between 0016:206 and 0016:428.
- **The paragraph of explanations** cost the story its 5 under D. See V9.
- **The second section** was skimmed only where Pike explains what the frame carries (0016:252-255).
- **Pike's confession** reads as one. The reader found that the story does not excuse her.

### Nearest stories

No primary story matches four of the five points.

- **0014** is nearest in setting, and in the official who asks for one more watch.
- **0022** is nearest in the act at the center. Hael names his memories aloud to hold a structure until he
  is lost (0022:755-815). That also makes it a primary precedent for one person holding something alone,
  which section 10 lists as a new fact on this station.
- **0012** has knocks from behind a cabinet, and later a wall cut open.
- **0010** ends inside a silent count.

### Required fixes

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| V1 | 0016:255 | After "with all of them lying on it." | Add: "She had them saying the loop by then, which they did know, and the floor was better for it, I could feel that through my boots. But it was the post that was going, and nobody says a post." | Closes the first failing row. The reader's version had the floor firm up under everybody, which raises a new question: why hold the frame at all? This wording is mine. |
| V2 | 0016:438-439 | "and there was screaming, and then a few of them started saying it over, and it held." | "and there was screaming, and they'd all stopped saying it, and then a few of them started up again, and it held." | Goes with V1. The wording is mine. |
| V3 | 0016:306, 355; `characters/Nessa_Iral.md:44` | "ninety" | "fifty" | Closes the second row. The first ninety are the ones who can walk. |
| V4 | 0016:353 | "The floor men were no good to anybody." | "The floor men were no good to anybody. The clerk would have asked me why." | Closes the third row, and it leads into "the one who wouldn't say no". |
| V5 | `characters/Nessa_Iral.md:45` | "She asks Pike not to put Rafe Danby under the frame. When Pike does it anyway, she takes hold of his sleeve" | "When Rafe Danby is under the frame, she asks Pike not to cut. When she sees that Pike will, she takes hold of his sleeve" | He is already under it when she says "Please don't" (0016:384). My mistake. |
| V6 | `characters/Agda_Pike.md:43` | "Nessa Iral asks her not to give the frame to Danby. She chooses him because he is the one who will not say no, and she knows that when she does it." | "She chooses Danby because he is the one who will not say no, and she knows that when she does it. Nessa Iral asks her not to go on, and she cuts." | The same mistake. |
| V7 | `characters/Nessa_Iral.md:44` | "She says that there is not enough time to save the man behind the second door as well." | "She agrees with Pike that there is not enough time to save the man behind the second door as well." | Pike says it, and Iral answers that she knows (0016:308-310). |

### Optional fixes

| # | Line | Change | View |
|---|------|--------|------|
| V8 | 0016:399 | "when you say a thing over. It gets used." becomes "when you say a thing over with a weight on it. It gets used." | Apply. The elders recite every evening and do not lose the words. |
| V9 | 0016:500-501 | Cut "The one who could settle any of it is Tolliver, and he would if he could. He doesn't know there's anything to settle." | Apply. The scene by the wall has shown it. |
| V10 | 0016:346 | Cut "She didn't say it to be hard." | Apply. It echoes 0014:484, and the next sentence says it better. |
| V11 | 0016:161 | "You know they brought all of Deck Three up" becomes "They brought all of Deck Three up" | Apply. |
| V12 | 0016:421 | "She was pulling him the whole time, I'll say that for her." becomes "She pulled him, I'll say that for her." | Apply. As it stands, she could be pulling him out while he is still holding the frame. This one is mine. |
| V13 | 0016:257-258 | "in the gray robe, with a decent pair of boots on underneath" becomes "in the gray robe, with a dull little stone in one hand and a decent pair of boots on underneath" | Apply. Primary 0014 says that this is the same witness, stone included (0014:143, 180), so 0016 should match it. The wording is mine. |
| V14 | `characters/Agda_Pike.md:61`; `characters/Nessa_Iral.md:62` | "she would know his tapping anywhere" becomes "she was sure that she would know his tapping anywhere". "she has been drawing them every day" becomes "she has hardly been to bed" | Apply. The story turns on the first, and does not say the second. |

### Before promotion

- **59 is one point short, and landing the fixes does not raise the score by itself.** V1 to V4 answer the
  main deductions under A and D, so the text should be scored again after they are in.
- **The author would be locking four things:** that a wall may give back a tap (never confirmed), that one
  person can hold a frame by describing it, that a tap crosses a fold and a voice does not, and that some of
  the elders now sleep on Deck Six.
- The four profiles stay `speculative` until their claims are reviewed separately.
- `characters/Mael_Ivar.md:58` is still out of date (section 10).

**Independence of this reader.** It reported opening none of the barred files and no git history. It could
see from two other files that the story had been rebuilt, but no score or opinion of it. It read seven
primary stories in full, and searched or read only the endings of the rest, so its search for repeated
images is weaker there. It did not run `npm run validate:ci`. I had run every step of it on this text
before the commit, with no failures. I checked the lines it cites against the files.

## 12. Second rescore of story-0016: not promoted

**Authorization.** On December 24, 2026, the author wrote: **"apply the fixes, rescore story 0016, and
promote it if it reaches Promote."** Promote means a total of at least 60, D of at least 4, and no
hard-gate failure.

**Result: 58/70 with D = 4, which is Promote after fixes.** The condition was not met, so the story is
still `draft` and nothing was promoted.

**Text scored:** commit `fb4a973`, 4,372 words, with V1 to V14 applied. In this section `0016:n` means a
line in that version. The scorer was another new AI reader that had not seen this review.

| Criterion | First review | After rebuild | After V1 to V14 | Points | Deduction in the latest score |
|-----------|--------------|---------------|-----------------|--------|-------------------------------|
| A Metaphysical fidelity | 3 | 4 | 4 | 12 | Pike states a physical rule that has no source: a tap gets through a fold and a voice does not (0016:323-324). |
| B Bible compliance | 4 | 5 | 5 | 15 | None. |
| C Tonal fidelity | 3 | 4 | 4 | 8 | More jokes than the style guide's "rare" (0016:214, 216-217, 341). |
| D Craft and structure | 3 | 4 | 4 | 8 | Two obvious questions go unanswered just where the ambiguity depends on them (0016:457, 489-491). |
| E Cross-canon coherence | 2 | 4 | 4 | 8 | Two tensions with primary stories that can be reconciled. See below. |
| F Repository hygiene | 3 | 4 | 3 | 3 | The `setting` is wrong (0016:40), and `characters/Mael_Ivar.md:58` is out of date. |
| G Canon value | 2 | 4 | 4 | 4 | One person holding a frame is recorded only in Pike's profile. |
| **Total** | **42** | **59** | **58 / 70** | | |

Hard gates: PASS. The reader ran `npm run validate:ci` in a separate copy, and it passed.
Craft minimum: MET (D = 4)
Recommendation: **Promote after fixes**

**How to read 58 after 59.** The two readers agree on every criterion except F. The new points under F were
in the earlier text too, and the first reader did not raise them. The three rows that failed in section 11
no longer do: the count and the clerk now reconcile, and the reader did not ask why nobody recited the
loop. What is left is new.

**My own score** was 60, fixed before I opened the report. It does not count toward the condition, because
I wrote the text. I had again missed the main gap.

### What still fails

- **The ambiguity is not balanced.** If Tolliver never tapped, why has he lost the signal? Pike gives a
  reason only for the version in which he did. A careful reader will therefore solve what the story means
  to leave open. The reader calls this the strongest reason not to promote it.
- **She never asks him what he did in there.** She works beside him for two days and only guesses.
- **The elders could be moved again.** About ninety of them went up the stairs two days earlier, and now
  "There isn't anywhere else to put them" (0016:507).
- **The Archivist only advises.** In primary story-0022, "Every Archivist knew how to recite a room"
  (0022:362-363).

The people, days, watches, ages, objects, and positions all reconcile.

### Required fixes

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| W1 | 0016:457 | "Was what me, Agda?" | Add a new paragraph after it: I asked him what he'd been doing in there, then. "Waiting for you," he said. | She now asks, and the answer is true whether he tapped or not. |
| W2 | 0016:490 | "like it was to the clerk. Then it was the wall," | "like it was to the clerk, and he came out short because people do. Then it was the wall," | Gives the other version a reason of its own. One of the floor men came out short without tapping (0016:287-289). |
| W3 | 0016:323-324 | "and we'd got nothing. You can't get a voice through a fold. You can get a tap through anything, that's what it's for." | "and we'd got nothing back but that. That's what it's for, it's for when you can't hear each other." | Removes the rule that has no source. The author then has one thing fewer to lock. The wording is mine. |
| W4 | 0016:40 | "at the door of a flat on an unnamed residential deck" | "inside a flat on an unnamed residential deck" | She asks to come in, and the sister is at a table. |
| W5 | `characters/Mael_Ivar.md:58` | "Draft story-0016 adds later scenes for him, and this profile does not cover them. His exact age," | "He does not appear in story-0016. His exact age," | **This profile is canonical, so it needs the author's approval.** The approval table in `docs/governance/provisional_profiles.md:86` repeats the idea and would change with it. |
| W6 | 0016:12; `characters/Agda_Pike.md:11` | "the youngest of the crew"; "her youngest hand's shoulder" | "the newest of the crew"; "her newest hand's shoulder" | No other age in the crew is given. |

### Optional fixes

| # | Line | Change | View |
|---|------|--------|------|
| W7 | 0016:507 | "There isn't anywhere else to put them." becomes "There isn't anywhere else to put them. You could sit them on the stairs while I did it, and if the corner went, that's where they'd be living." | Apply. It answers the question, and it says what cutting would cost. The reader's version said only that there was no room upstairs. The wording is mine. |
| W8 | 0016:261 | Before "They said it would have to be a person," add: "They'd tried saying the hall themselves, and they'd never been down it either." | Apply. It uses the reason that the story has already given for the elders. The wording is mine. |
| W9 | 0016:238-239 | "who'd ever heard of it" becomes "who knew it was there" | Apply. The elders say the whole station over "deck by deck" (0014:228-229), so "never heard of it" claims too much. The wording is mine. |
| W10 | `characters/Rafe_Danby.md:12` | "after Pike has walked past it twice" becomes "after Pike has walked straight past it" | Apply. The prose does not say twice. |

The reader also thought "she was sure that she would know his tapping anywhere" in Pike's profile slightly
strong. I would keep it. She laughs and says "That's him!" (0016:344).

### Nearest stories

Story-0014 is nearest again, with two partial matches of five, below the threshold of four. The reader
repeated two echoes from section 11: story-0010 ends inside a counted silence, and story-0012 has knocks
and a wall cut open. It added two from story-0022: a voice that breaks somebody's attention, so that a step
gives way (0022:447-451), and "Stones don't attend" (0022:755), beside "A jack doesn't know what it's got"
(0016:261-262).

### What happens next

- Two readers have now put this text within two points of the line, at 58 and 59, with craft at 4 both
  times. Neither found a reason for Hold.
- W1 to W3 answer the deductions under D and A, and W4 and W5 answer the one under F. As before, landing the
  fixes does not raise the score by itself.
- The author can apply them and have the text scored again, or leave the story as a draft. The craft minimum
  and the bands limit this review's recommendation and not the author's decision (section 6 of the
  contract).

## 13. Third rescore of story-0016: not promoted

**Authorization.** On December 24, 2026, the author wrote: **"apply these ten fixes, including Mael Ivar's
profile line, rescore, and promote at 60 or more"**.

**Result: 59/70 with D = 4, which is Promote after fixes.** The condition was not met, so the story is still
`draft` and nothing was promoted.

**Text scored:** commit `35d09ff`, 4,425 words, with W1 to W10 applied. In this section `0016:n` means a line
in that version. A line was also added to Wim Tolliver's profile to record W1.

| Criterion | After rebuild | After V1 to V14 | After W1 to W10 | Points | Deduction in the latest score |
|-----------|---------------|-----------------|-----------------|--------|-------------------------------|
| A Metaphysical fidelity | 4 | 4 | 4 | 12 | A frame stays up only while its holder keeps their mind on it (0016:274), yet Pike cuts, argues, and laughs out loud under it (0016:344) with no effect. One look costs Rafe everything. |
| B Bible compliance | 5 | 5 | 5 | 15 | None. |
| C Tonal fidelity | 4 | 4 | 4 | 8 | "You'll have heard about" and "You know how it is" (0016:232, 401) explain things that the listener knows. Jokes cluster at 0016:214-217. |
| D Craft and structure | 4 | 4 | 4 | 8 | Two explaining paragraphs sit close together before Pike gets under the frame (0016:232-238, 250-255). |
| E Cross-canon coherence | 4 | 4 | 4 | 8 | In story-0014, whatever is around the reciters "stays where it is" (0014:231-232). Here a hall beside them folds, and the story does not say why. |
| F Repository hygiene | 4 | 3 | 4 | 4 | Pike's profile says "two watches". The story's own times give one. |
| G Canon value | 4 | 4 | 4 | 4 | One untrained person holding a structure by describing something is recorded only in this story's files. |
| **Total** | **59** | **58** | **59 / 70** | | |

Hard gates: PASS. The reader ran `npm run validate:ci` in a separate copy, and it passed.
Craft minimum: MET (D = 4)
Recommendation: **Promote after fixes**

**Independence.** The reader had not seen this review. It could tell from its instructions that ten fixes had
been applied and that promotion followed at 60, and it said so. It fixed D before adding up, then rechecked C
and E when the total came to 59, and kept both.

**My own score** was 60, fixed before I opened the report. It does not count, because I wrote the text.

### What the last round did

The ambiguity now holds. The reader found evidence on both sides of the tapping and says that the text settles
nothing. Its strongest reason not to promote is that canon would then hold a question that no later story may
answer, and it says that this is not enough to stop promotion. One gap from section 12 is only partly closed:
Pike now asks Tolliver, gets an answer that settles nothing, and drops it (X9). The rows below are new.

### What still fails

- **The watches.** Pike has been under the frame "since second watch" (0016:382-383), and it is third watch
  when she gets through the first door (0016:284). That is one watch, and she twice says two (0016:379, 463).
  Story-0014 counts sixth to seventh as "one more watch" (0014:471-473).
- **Nobody asks why Nessa cannot hold the hall.** She knocked at all sixteen doors the day before (0016:224).
  The trouble is then said to be that none of the elders had ever been down it (0016:246-248).
- **Attention.** See criterion A.

### Required fixes

| # | Line | Current | Proposed | Reason |
|---|------|---------|----------|--------|
| X1 | 0016:379, 462-463; `characters/Agda_Pike.md:12, 41` | "I'd had it for two watches"; "for two watches, saying it over"; the profile's "for two watches", twice | "I'd had it for a whole watch"; "for a whole watch, saying it over"; "for a whole watch", twice | Matches the story's own times. |
| X2 | 0016:248 | "They said it beautifully, and it went on folding." | Add: "She said it with them, door by door, and she'd only been down it the once." | She tries, and once is not enough. |
| X3 | 0016:284-285 | "it was third watch before I was through." | Add: "I never stopped saying it. Whatever else I tell you I said that morning, I was saying that underneath." | Explains how she could talk and laugh. It also makes "Is that him?" the moment when Rafe stops. |
| X4 | 0016:232-235 | "But you'll have heard about the old ones off Three. They sit up of an evening" | "But the old ones off Three sit up of an evening". After "put them on the loop.", add: "It never did a thing for their own walls. Their bedrooms went soft behind them, down on Three, the whole time they were holding up the market." | Shows the limit that story-0014 gives: "They are holding everybody's walls but their own" (0014:236). |

X4 is my wording. The reader's version also said "It doesn't do it for anything they leave out." That would lock
a rule about recitation, and story-0014 states only the fact.

### Records and optional wording

| # | Line | Change | View |
|---|------|--------|------|
| X5 | 0016:117 (continuity note) | "then it cannot be found, and then it folds" becomes "then Pike walks straight past it, and when it is found it has folded" | Apply. Nobody sees it in that order. |
| X6 | `characters/Nessa_Iral.md:40` | "She is young, and she holds no senior post." becomes "She is young." | Apply. The story never gives her rank. |
| X7 | `characters/Agda_Pike.md:61` | "and she was sure that she would know his tapping anywhere" becomes "and she says that he never let a wrong signal go by" | Apply. Two readers have now called the line too strong, and I was wrong to keep it in section 12. |
| X8 | 0016:413 | "had that frame in his head, all of it, and" becomes "had that whole corner standing on one word, and" | Apply. He had only "blue" left (0016:403-404). |
| X9 | 0016:459 | After "Waiting for you," he said. add: I didn't ask him again. | Apply. The question she drops becomes hers. |
| X10 | 0016:401 | "You know how it is when you say a thing over with a weight on it. It gets used." | Leave. The reader would trim it to one flat rule. She is talking to someone, and it sounds like it. |

### Nearest stories

Story-0014 is nearest by setting and story-0022 by mechanism. In story-0022 Hael also spends spoken memories to
hold a structure until he is lost, and his name is then said to the room (0022:775-803, 949-951). Neither
reaches the threshold of four matches of five.

### What three scores show

- Three new readers have scored three versions at 59, 58, and 59. They agree on every criterion except F. All
  three give craft a 4, all three find no hard-gate failure and no contradiction, and none recommends Hold.
- Each round closed most of the last list, and the next reader found a different set of small faults. A fourth
  score is as likely to turn on one new slip as on the quality of the story.
- Scoring again and again until one reader reaches 60 would make the bar mean less. If the story is scored a
  fourth time, that result should stand.

### The author's options

1. **Apply X1 to X9 and promote without another score.** Section 6 of the review contract describes 50 to 59
   as "Ready once the listed fixes land", provided that the fixes are only hygiene or wording. These are. The
   contract asks for a new score only when D is 3, and here it is 4. The record would say 59 and not 60. No
   earlier promotion with a recorded score was below 60, so this would be the first.
2. **Apply X1 to X9 and score once more**, on the condition of 60, and accept the result either way.
3. **Leave the story as a draft.**

I should have set out the first option after the first rescore. I recommend it now. I also wrote the
story, so that is worth less than the readers' agreement.

## 14. Promotion of story-0016 at 59/70

**Authorization.** Section 13 set out three options. On December 24, 2026, the author chose the first:
**"Apply & promote at 59"**. That replaces the earlier condition of 60.

**Basis.** Section 6 of the review contract describes 50 to 59 as "Ready once the listed fixes land", if they
are only hygiene or wording. X1 to X9 are, and all nine are in. Craft is 4, which meets the minimum, and the
hard gates pass.

**What the score covers.** The 59/70 belongs to the text at commit `35d09ff`. The promoted text has X1 to X9
in it and has not been scored. No higher score is claimed. This is the first promotion with a recorded score
below 60.

### What changed after the last score

| # | Where | Applied |
|---|-------|---------|
| X1 | Two places in the prose, two in `characters/Agda_Pike.md` | One watch under the frame, not two |
| X2 | After "it went on folding." | Nessa says the hall with the elders, and she had only been down it once |
| X3 | After "it was third watch before I was through." | Pike went on saying the frame under everything else she said |
| X4 | The paragraph about the elders | "It never did a thing for their own walls.", and the sentence after it. "You'll have heard about" is gone. |
| X5 | Continuity note on section 8.3 of the bible | The order now matches what the story shows |
| X6 | `characters/Nessa_Iral.md` | Her rank is no longer claimed |
| X7 | `characters/Agda_Pike.md` | "she says that he never let a wrong signal go by" |
| X8 | The shout | "had that whole corner standing on one word" |
| X9 | After "Waiting for you," he said. | "I didn't ask him again." |

X10 was left alone, as section 13 advised. One clause was added to Nessa's profile so that it records X2.

### What the promotion changed

- **Prose:** nothing. The text is identical to commit `8a40e9f`, 4,488 words. SHA-256 of everything after the
  frontmatter:

```text
5918c902c329575fdd3485d1a50905c25de9a882eba614a0cf92d417d8507e2d
```

- **Manuscript frontmatter:** the tier and status fields, `retrieval_role`, and the tier of its four events.
  The original formatting was kept after confirming that its parsed values match the promotion tool's output,
  apart from the modification time.
- **Events:** the four stay local. None was added to `data/timeline/events.yaml`.
- **Lists:** `stories/README.md`, `docs/STORY_OPPORTUNITIES.md`, `docs/EDITORIAL_REVISION_PLAN.md`, and
  `docs/governance/provisional_profiles.md` now treat the story as primary canon.
- **Review contract:** its notes on stories 0014 and 0016 now call both primary.

### What this locks

- About a hundred and forty elders from Deck Three were moved to the west loop on Deck Six.
- The east hall on Deck Six is gone, and Rafe Danby with it. Its corner is sealed.
- Wim Tolliver no longer knows the signal that he invented.
- One untrained person can hold a frame by saying what a door is, and what they say is used up.
- It does **not** lock what is tapping. The story leaves three explanations open, and a later story that
  settles it needs the author's decision.

### What it did not change

- `char-0020` Nessa Iral, `char-0036` Agda Pike, `char-0037` Wim Tolliver, and `char-0038` Rafe Danby stay
  `speculative`. Each needs separate approval.
- `atlas/Heliodrome.md` does not record the lost hall on Deck Six. It records story-0014's losses, which the
  author approved separately.
- The Heliodrome plate shows primary canon only (`design/map/CARTOGRAPHIC_BRIEF.md`, Q29). That entry still
  calls the deck details of stories 0014 and 0016 drafts. Both are now eligible to be drawn, and whether to
  draw them is the author's choice.

### Weak rows left in the text

- **The tapping while she cuts.** Pike says that the tapping kept quiet when she had the flame on, and then it
  taps over the flame. She notices and explains it as fear. It is evidence and not an error, but it leans
  toward a person.
- **The stairs.** X3 explains how she could talk under the frame. It does not explain how she could cut the
  first door left-handed at the same time, except that it took her a whole watch.
- **Two explaining paragraphs** still sit close together before she gets under the frame. This was the
  latest reader's reason that craft is not a 5.
