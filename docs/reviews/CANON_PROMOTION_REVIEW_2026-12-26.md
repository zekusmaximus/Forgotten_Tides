# The Doctrine of Empty Stars

*Pass 5 · Canon promotion review · 26 December 2026 · Spoilers throughout*

**Recommend promotion of this draft as one novella.** The most damning piece of evidence against Sael is how carefully she waits for Ilet to get both hands back on the wall. She knows the danger. She makes it a little safer. Then she says the name again anyway (S10:590–609). The final page makes her admit what she used to get home.

**Subsequent decision** · [The author approved the reviewed text](STORY_0009_STATUS_PROPOSAL_2026_12_26.md). The findings below describe the candidate before promotion.

## 1. Scope and baseline

One work, `story-0009`, in three acts and twelve source scenes. The private assembly contains **29,346 words**. Nothing was promoted. The editorial judgment and simulated reactions come from the same session that prepared the text. Independent reader testimony remains outstanding.

| Record | Exact revision |
|---|---|
| Current main used for the review | `cf6a67947ba97fbd679982c9a30d9284a4ea53be` |
| Frozen candidate on that base, Git tree before this report | `086fb06f56fa47be5df73c2170dfeddaf3c49131` |
| Assembled Markdown including source comments, SHA-256 | `1ae9fb84c52999062c06fb7a30d43188c8da99b015a151baa7bf644ec59c78c4` |

Clean install and full CI passed on main before preparation. Full CI passed again on the candidate. The older working checkout at `c5f3ddf` also passed with its own regenerated indexes. The story and profile files are identical in both checks. Tree identifiers refer to staged file content in isolated validation, with no branch commit. The report and decision proposal sit outside the scored tree.

All S references give scene and file line, including frontmatter. S3:660 means line 660 of `stories/novella/NOVELLA_THE_DOCTRINE_OF_EMPTY_STARS/scenes/SCENE_THE_DOCTRINE_EMPTY_STARS_003.md`. M refers to `manuscript.md` in that work. Short-story references use the named work's manuscript.

## 2. Summary

| ID | Title | Total | Gates | Craft | Recommendation | Required fixes | Dependencies |
|---|---|---|---|---|---|---|---|
| story-0009 | The Doctrine of Empty Stars | **61/70** | Pass | 4/5 | **Promote** | 0 | Primary canon and facts established here |

The earlier draft scored 39/70 with craft at 2. The decisive improvement is visible before the flight. Sael takes her hand off the cradle. The route breaks while the green bar stays put (S9:464–475). The reader can now tell what will go wrong if they lose the course even with a full reserve. See the [original assessment](STORY_0009_CANON_PROMOTION_REVIEW_2026_12_25.md) and [revision plan](STORY_0009_REVISION_PLAN_2026_12_25.md) for the history.

## 3. Hard-gate failures

**None.** The case against promotion was strongest on the crossing. These were the four tests.

- **New law.** One reserve stone can pay for one pull. The line responds to Sael's attention while the reserve stays level. The drive draws down only on Ives's order. Losing the archive buys time to keep a tread under Rin, with no transfer into the drive (S9:173–174, 464–480, S10:373, S11:403–423, 615–673, S12:183). This is attention, memory density and ordinary expenditure under `mechanics/CORRIDOR_MECHANICS.md` §§1–3 and `data/lexicon/terms.yaml` terms 0013, 0014, 0030 and 0033. No universal rule about fear finding a way home follows from this particular memory.
- **Bible.** Sael imagines taking the plate, then gives Ives a direction. She never flies. Ives refuses a supplied name and still has the rail on the other side. Remaining knowledge cannot replace a lost anchor (S11:325–383, S9:298–321, S12:145–159). The locked cast, Heliodrome crisis and perimeter mystery stay untouched. See M:132–137 and `bible/ARCHIVISTS_WAKE_STORY_BIBLE.md` §§3, 5, 7–8.
- **Dependency.** No other story or shared event must be accepted first. No external rescue or other unapproved outcome is assumed (M:18–125, S7:318–345, S12:422–454).
- **Build.** `npm run validate:ci` passed with the regenerated artifacts in the validation index. The three new speculative map entries have no placement. This is the expected warning under the playbook's location rule.

## 4. Recommended promotion order

1. Decide the parent and **all twelve scenes together**. Its three local summaries and the 33 scene events stay with the text. The earlier Tern Gate events are learned on day four. Their historical dates are unknown.
2. Once the source is decided, review the twelve provisional profiles claim by claim. Unsupported measurements, unknown identities and conjectured outcomes cannot inherit approval from the story. The separate status proposal describes the exact scope.

## 5. Cross-story contradiction register

No surviving contradiction found. Two apparent cross-story conflicts warranted a check.

| Sources | Apparent conflict | Finding |
|---|---|---|
| `atlas/Black_Horizon.md:49–53` and S6:276–297, S12:481–486 | The Fleet requires full reserves for dispatch. Pell goes in short. | Command closed the search at the near edge. Ives took the ship in himself and signs for it. Keep the dispatch rule. |
| *The Mercy Doctrine* VI–VII, lines 720–809, 861–886 and S7:421–433, 512–523, S8:261–278 | A consent slate in Nara's rite might lead a reader to assume it has adjudicated this case. | Here the operator has to correct her own pronoun. Sael almost assigns the refusal to Lio even after recording it. Neither local procedure establishes an infallible test. |

One local discrepancy is worth preserving as testimony. Sael tells Veyr there were weapons “beside the chalk ring” (S4:295). We saw the grips beyond the tear in the side passage (S3:593–596). I read that as an interested account of proximity. Veyr asks why she refused Tovan, and Sael admits she wanted to hear the rest (S4:305–322). For blocking, use the witnessed action.

The reference to this novella in *The Mercy Doctrine* line 102 explicitly disclaims dependence. The incoming graph contains twelve speculative profiles and the drafting brief. No other story points to this one. Tern Gate, Vesper and Pell introduce no position in the approved geography of `lore/COSMIC_REGIONS.md` §§6–7.

## 6. Per-story card

### story-0009 — The Doctrine of Empty Stars

**Current tier** · draft / draft / metadata.status absent (M:7–9, 175–179)\
**Hard gates** · PASS\
**Craft minimum** · MET, D = 4, assessed before weighting\
**Depends on** · Primary canon only outside this work\
**Depended on by** · No other story

**What it establishes**\
At the Narthex of Low Mercy a sealed account preserves an unidentified adult's refusal. Veyr admits the Synod withheld relief to hold a route. Sael loses her office, then uses that same relation to guide Pell. Four people escape with the case and place limits on the first record.

| Criterion | Score | Weight | Points | Evidence |
|---|---|---|---|---|
| A · Metaphysical fidelity | 4 | 3 | 12 | Drive, course and seal are separately observable (S9:464–475, S11:615–673, S12:124–183, 229–244). The earlier path is less fully demonstrated. We hear a turn and a claim that it held “A little. Enough.” Its actual performance remains testimony (S7:371–398, S8:175–203). |
| B · Bible compliance | 5 | 3 | 15 | Meaning fails while pressure holds (S2:147–158). The false chapel tempts Sael with a prohibited sacrifice she never makes. The loss is signed as preflight (S11:325–383, S12:486, M:136–137). |
| C · Tonal fidelity | 4 | 2 | 8 | The sound of water measures a deliberate betrayal (S3:660–676). Ilet brings water without taking Rin's hands (S9:501–505). Veyr's polished maxim about truths sharing a line sounds composed for quotation just after a painful admission (S4:322–335). |
| D · Craft and structure | 4 | 2 | 8 | The first release creates a deadline. The second naming incurs a fresh liability. The indicator going dark at the panel changes what happens next (S3:551–559, 660–680, S10:590–609, S12:497–505). Two local excesses below. No slack scene or soft ending. |
| E · Cross-canon coherence | 5 | 2 | 10 | Ives owns the unauthorized entry. Silence on the cut note cannot prove a free offering (S5:336–343, S6:285–297, term 0037). Profiles preserve the distinct outcomes for name and account (`characters/Sael_Orro.md:46–49`). |
| F · Repository hygiene | 4 | 1 | 4 | Order, count, local events, bible reference and all 18 linked IDs check out (M:18–125, 136–181). The separate context search fails on the literal ID and a parent prompt pack alone does not deliver the prose. See retrieval test below. |
| G · Canon value | 4 | 1 | 4 | The hold gives a future commander a choice with a paper trail (S12:348–360, 481–505). The Synod trainee, the challenged rite and the weighted ledger still put substantial pressure on familiar material in *The Mercy Doctrine* VI–VII. |

**Total** · **61/70**\
**Recommendation** · **Promote**\
**Required fixes before promotion** · None\
**Ledger rows that fail** · None\
**Nearest existing story** · story-0012, *The Mercy Doctrine*. Two matches of five on a deliberately broad reading.\
**Contradictions found** · None\
**Author decisions needed** · Whether to approve the complete source bundle, whether to await outside readers and how to handle subsequent profile review.

### Craft judgment before weighting

The book asks whether Sael will give up the pleasure of hearing Veyr say “Good” (S1:164–168). It then makes a more difficult offer. She can have his help at the door, while he remains willing to erase the imprint. The important exchange at the hatch is the moment she shifts her knee to make room for a man who would still do that (S11:510–540). An unrepentant villain would cost her less.

The middle earns its length through incompatible kinds of proof. In S5 the reused breath can locate an edit. Ives wants it to stand for a missing passenger. “I said a breath” (S6:395) stops him. When Sael makes the larger error of giving Lio an answer, Veyr lets it stand. The teacher's silence finally tests the student more sharply than his questions do. Cutting either interview would erase that reversal.

Two sentences drew my pencil. “A door was an agreement” begins a list after Tovan has already distinguished meaning from pressure (S2:147–158). On the climb, the explanation of weight and direction delays the wonderful physical fact of the bed coming along with the case (S11:186–189). These are isolated slowdowns. Both scenes force choices that the next scene cannot supply.

The last scene has two endings available to it. The tempting one is the signed page. Aven still has to switch off the automatic burst. Only then can Rin stop offering the pen and use it to keep the book open. Ives finally speaks the word his crew could never agree they had heard (S3:415–429, S12:491–518). That is the ending I would keep.

### Evidence ledger by scene

| Day · scene | What changes and what survives the scene |
|---|---|
| 0 · S1 | The dust moves before Sael does. Strain in the handwriting can have an innocent explanation. The missing slip prevents certification. Writing three letters makes the page bow (64, 254–262, 336–366). |
| 1 · S2 | The three outside need a way back. The repair holds for bodies and leaks memory. The answering flash traces the west seam. The damaged outer threshold and the later point of entry are separate (147–173, 304–320, 348–361, 391–399). |
| 2 · S3 | Nine seated include two undecided. Seven offerings are in the ring, one heavy case outside. Three crew enter, two armed. The earlier reach precedes the ultimatum. Tovan guards the two guns beyond the tear. The sleeve breaks the reporting promise while everyone is obeying the weapons rule (133–147, 349, 456–460, 551–596, 660–682). |
| 2 · S4 | All seven releases are complete before Sael reports. Ilet relocates the three in silence before the crew takes the first cell. The guns go under seal, the board stays separate. Veyr improves a handle and leaves Sael to lift the weight (104–130, 207–227, 287–322, 353–356, 499–533). |
| 3 · S5 | One corrected dark later, the same click, shoulder and knock expose the join under ten. Her shallow check cannot establish who did it, what was cut or whether anyone consented to extraction. She marks a hold (91–110, 285–343, 383–406). |
| 4 · S6 | Two dimmings of custody. Ives gives a manifest when asked where he was. Vesper is missing. Two Fleet pilots, an archivist, six crew and an unnumbered civilian load belong to that report. Pell has three people. The slate records the empty authorization above Sael's acceptance (100, 252–297, 395, 611–659). |
| 4 · S7 | The adult sees a hull plate, survives the failed mouth and later holds a cup in a cell. The passage between memories is missing. Sael almost hears her teacher in the voices and catches the projection. She corrects “I” to the adult. Lio persists under name and doctrine (248, 298–345, 392–398, 428–433, 521–523, 572–592). |
| 4 · S8 | The elder confirms route use and withholds its result. The adult refused. Sael separately refuses the disposition. Office is withdrawn now, release ordered for later. The past tense is immediate (175–203, 261–278, 461–465, 554–574). |
| 9 · S9 | Five dimmings under watch fit inside seven in custody. Aven supplies the two delayed answers. Rin gives part of a name and cannot give a return. The brass rail persists when Ives loses his first ship's name. Aven records it before flight (118, 188–249, 298–321, 425, 464–480). |
| 9 · S10 | Naming draws hands from the wall. Ilet's foot goes through. Recitation helps her get it back. The leather stays. Sael checks where Ilet's hands are before repeating the name to close the line (429–473, 525–552, 590–609). |
| 9 · S11 | Four and a case is the projection. The invitations to board exceed the safe margin. Ilet leads the parallel passage. Tovan takes the rear strap on the service stair. Both paths meet at the waxed seam. The case dents, Rin catches a runner with the right hand and keys the board with the left. Veyr stays (116–126, 157–175, 229–248, 403–461, 492–508, 574, 615–649). |
| 9 · S12 | Seal precedes disengagement. The earlier loss goes to the Loss Ledger. Rin supplies the pen left-handed. Sael can take her hand away and still knows the name. The record has one captain's signature. Four people observe the pause (124–193, 229–244, 399, 422–518). |

No dated birth or age fixes an absolute clock. Earlier training and the evacuation precede local day zero. Four plates and four checks do not establish a pilot's complete knot inventory. Ives loses one named anchor before the burn, reports no further loss and gives no starting total. Sael's four responses change without a self-burn. Aven's delayed answers establish no regrowth. The check after clearance is immediate triage. Archivist verification, imprint scan and flight clearance remain unshown (`manuals/PILOT_MANUAL.md` §§2.3, 3.2).

### Style and neighboring stories

The house-style screen found zero short narrative fragments beginning Not, Never or Nothing, zero adjacent Not pairs, zero “It/That/This was not” definitions and zero “the way a” constructions. Of 2,251 paragraphs, 647 have eight words or fewer and do not start with quotation marks. These include the liturgy, checks and entries. Of three short demonstrative openings flagged as possible verdicts, two describe size or sight and one takes the floor away (“There was nowhere to stand,” S11). I count no closing aphorism, no unnamed stock gesture and one sustained institutional personification, the Narthex. The speaker exchange most at risk is S4:330–335.

Six full repetitions of the burden response carry six different pressures. It is a reliable answer in S1:194, a physical hitch in S2:192–195, a voluntary exposure in S6:646, an opening for the donor phrase in S7:185, an altered answer in S7:466 and a rule challenged by another rule in S9:640. “Second captivity” returns from a lesson (S1:307) as a live objection Sael must answer at the stair (S11:209). No repeated signature sentence surfaced in the other manuscripts. The closest verbal echo is “Both things can be true” in *Receipt for a Voice* line 183.

| Dimension | Nara in *The Mercy Doctrine* | Sael here | Match |
|---|---|---|---|
| Premise | A Synod worker encounters a refusal during release work (III–IV). | A Synod worker discovers a covered refusal (S5–7). | Yes |
| Opponent | A sincere elder can allow partial release (V–VI). | A sincere teacher accepts the evidence and orders release anyway (S8). | Yes, by role |
| Climax | Nara copies injuries so the warning can leave (720–765). | Sael deliberately calls the turns using the retained fear (S10:603–609, S11:668–673). | No |
| Cost | Nara assumes ongoing retention herself (880–890). | Sael loses her office, accepts imprint and implicates herself in use. Emergency custody ends (S8:463, S12:229–244, 444–450). | No |
| Final image | A solitary palm, wrist and breathing on the return craft (925–932). | A pen in the binding, a dark indicator and four people listening to a pump (S12:504–518). | No |

Three primary comparisons set the standard. In *The Archivist's Wake* I–II the missing double-hitch precedes the pilot's lie. Here the rail survives and the pilot admits the loss. In *Spend What You Can Afford* II and IV, Hael's leg goes through the stair and Ilka orders the unauthorized expenditure logged (450, 682). The sandal and the signature are close cousins. In *Receipt for a Voice* lines 425–467 and 524 the paid experience stays gone even when the repaired corner holds. The most persuasive equivalent here is Sael taking her hand away twice and observing that the stars stay put (S12:187–193). All three are comparisons. No event from them is required to make this plot work.

## 7. Fix list by story

**story-0009 · No required revision.** Before the freeze I removed the duplicated onset of raveling in S7 and moved Aven's tuning confirmation after the ring and baseline check in S11. All other Pass 5 changes concern records, references and review material. No prose changed after scoring.

A future line edit could trim the two passages identified under craft. I would keep the cup, the sleeve, the trapped sandal and the failed start of the signature even under a tighter word budget. Each one places a limit on what a character can claim afterward.

## 8. Author decisions

1. **Accept this source bundle or hold for unbriefed readers.** Acceptance locks the four survivors' use of the account. A further read tests whether readers see that use without assistance. My editorial recommendation is to accept the text. I would use the reader copy before treating comprehension as settled.
2. **Keep the unanswered questions open or commission later evidence.** The second course spends latitude on the adult, Lio, the missing ship, the beneficiary and the station. There is no need to settle any of them to approve this ending.
3. **Consider profiles after the source decision.** The Narthex's numeric density, for instance, has no measurement in the prose. Approving all profiles together would lock more than this read supports. See the [subsequent author decision](STORY_0009_STATUS_PROPOSAL_2026_12_26.md).

## 9. Method and verification

I read the entire assembled novella, compared the two subsequent prose changes with their surroundings, verified the final assembly against each source and wrote a single card. No second candidate was scored. This was a same-session reassessment using the promotion rubric. I knew the previous diagnosis and the intended revisions. The four perspectives below are editorial simulations. No outside reader has supplied words, a score or consent to publication.

- **Assembly.** The one-work plan selected kind `novella` and work `NOVELLA_THE_DOCTRINE_OF_EMPTY_STARS`. Each of the twelve ordered IDs, paths and bodies matched the compiler output after title, source comments and outer whitespace were removed. The parent has no second copy. The draft stays out of default canon assembly.
- **Retrieval.** In `scripts/lib/work_resolver.js`, `orderedWorkScenes(resolveWork('story-0009'))` returned all twelve files in order. Reading each path returned the full scene body. The graph and explicit prompt pack identify the draft parent at weight 65. Natural-language context search found the title, but a bare ID query produced zero primary IDs. For an actual read use the work resolver or the private manifest. A parent summary cannot stand in for a scene.
- **Records.** The candidate map has 199 entities, 986 edges and zero orphaned targets. All twelve story-origin profiles remain speculative, including five new characters and three new locations. The other six references are primary. No name collision outside this work or repository text leak in the scene bodies surfaced. Local procedures and exclusions are documented in the continuity brief under “Scope of the draft records.”
- **Work reports.** Zero findings for knowledge, payoff, scene failure and stakes drift. Continuity and timeline each have zero hard and soft issues. The POV report assigns 28 decisions to Sael across 12 scenes. The S5 splice, S7 refusal and S9 course are separately introduced. S10 reinforces that course.
- **Warnings.** The 61 recall warnings are repeated reminders over a two-scene window. The check looks at reveals and ignores reinforcement (`scripts/checks/reader_model_linter.js:60–77`). For example the physical hand test in S9:464–475 recurs at S10:590–609 and S11:668–673. The three moral totals are Sael 60, Veyr 23 and Ives 21 against a cumulative threshold of 10. The sleeve, the order over explicit refusal and the unauthorized entry all have consequences. I kept the weights. The outline lacks a dedicated schema. The repo-wide glossary advisories and the unrelated citation warning on deprecated story-0005 remain nonblocking.

## Appendix · Four simulated reads

These are constructed first-person readings of the revised scenes. Each entry starts with the line or action that first changed that reading. The third stop falls **at the sound of the bolt**, before anyone checks the drive. It matters what a reader can already infer then.

### A newcomer tracking the doors

- **After S3 · “Move those first. Please.” (589)** I had the weapons in the wrong place. I thought they'd already been taken away. Now I can draw the two black grips past the tear, Tovan between them and the recess, and Sael with a clear path to call into the chapel. I'd have waited for the first person to let go too. I wouldn't have grabbed Tovan's sleeve.
- **After S8 · “The adult said no. Lio reached for the cup.” (272)** I needed that correction. For a second I took Sael's word for it. The person with the wristband refused. The elder admits they let the fear go on for a path. I can't tell if anyone actually got through it.
- **At the bolt · “The door came back.” (S11:668)** I thought their job was over once they found the bend. Then she opened her fingers. Ives has to steer the whole way and she has to feel that child in danger again. The ship is running down its one stone. I want someone to check the corner of the case before I believe it's intact.
- **Last page · “She struck out the S.” (S12:450)** I don't know Nara. I thought Sael was signing for a new job. She can put the case down. Getting the captain to write that he ordered it seems like the only protection anybody else can see.

My sketch runs from the nave up the service stair, past the false chapel and the falling books to the waxed tear and Pell's lock. Ilet took a parallel way. I would have lost her if the sandal hadn't stayed behind.

### A series reader checking the bill

- **After S3 · “If any of you reaches for a weapon” (577)** I went back to see if she'd already broken that rule. The officer moved earlier. The captain makes them move the guns farther away. The promise she actually breaks is to tell the elder after one release. She has nine people to protect and a question she wants answered.
- **After S8 · “The likeness went.” (S7:398)** Good. I nearly put Veyr at the slot myself. He's admitting a practice when he says they stopped easing the fear. I can't put him at that door or put a ship on that path. I have one adult refusing release. I still don't know how they got the memory.
- **At the bolt · “The bend went first.” (S9:466)** That experiment sold me. A broken course with the same amount of stock. Now the key's turned, the bar's running down and the pilot is repeating the bearing. He'd already lost the ship name. My objection would be to anyone clearing him to fly again on the strength of that last exchange.
- **Last page · “They can overrule me.” (S12:360)** Nara takes a burden home. Here the captain gives command a reason to come after him. I'd like to know how long an annex takes. They could meet that condition this afternoon and still be barred from testing the route.

### A reader who still defends part of Veyr's case

- **After S3 · “She gave Tovan the first reason.” (567)** That's when I stopped trusting her account of the delay. She is telling the truth about the people with their hands on the cloth. She also wants another conversation with a man who might justify what she wrote. By the second cloth she's making Tovan share that choice.
- **After S8 · “He had let the child's name stand.” (274)** This is where I lose him as a teacher. I could imagine a rescue worth a few more minutes of terror, though he won't tell her who benefited. I can't excuse letting a clerk spend a child's authority she hasn't got. I still think he's right to ask which Fleet office will be the last to use the record.
- **At the bolt · “The next time she told him before he asked.” (S11:673)** Now she's good at it. That's what bothers me. They burned their own stone and kept the seal. The adult's terror is still doing work for strangers. He warned her exactly what preserving it could mean.
- **Last page · “Before further use” (S12:439)** That one word, *further*, leaves Veyr in the room for me. She's done more than promise to carry a warning. She's preserved the means of doing this again. I'll grant them the silence they actually take. I don't grant them forgiveness.

### A reader impatient with ritual

- **After S3 · “This is the outer threshold” (S2:262)** First skim. I knew the words, so my eye went straight to the flash. I came back for the three cups. The breach is much longer and I read it faster. I'd put money on her reporting as soon as the water came out. Instead she keeps hold of his sleeve until it's too late.
- **After S8 · “I asked what went through.” (191)** Finally someone asked my question. He confirms the fear kept a way open, then refuses to give her the answer. I can live with the blank. I wanted out of the room during the run of yeses. I sat up again when she had to say what her job used to be.
- **At the bolt · “Ship's stores only.” (S11:628)** I can follow this. One try, one damaged case, one pilot who can't remember his first ship's name. Sael gives him the turn by using the fear she saved. I thought the bolt meant we'd arrived somewhere safe. All I really know is that things fall again.
- **Last page · “Give them the page.” (S12:502)** I wanted to cut the book off there. Then the light went out. I'd keep that and the pump. I still get an echo of Nara when the paper bows, but the person who can prevent the message going out actually does it.

### What would change the recommendation

The disagreement worth keeping is whether saving the account prolongs the wrong. The most useful real-reader test is recall a day later. Ask who said no, with the book shut. Sael gives the wrong answer once in the strongest possible form (S8:261). If that attribution sticks, reopen Pass 2. If readers think the archive paid for the ship, reopen Pass 1. Confusion about the interval or the two paths belongs to Pass 3. A reading that gives the captain a permanent veto or Sael a lifelong pledge belongs to Pass 4. Test any change against the complete ending before rescoring.
