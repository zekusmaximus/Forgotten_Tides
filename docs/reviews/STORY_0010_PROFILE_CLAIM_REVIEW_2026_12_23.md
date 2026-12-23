# Claim review: Sera Dask and Emmet Garrow

**December 23, 2026. The author approved both choices, and they are applied.** Section 6 is
the record. Sections 1 to 5 are the review as it stood before the decision, so quoted
profile text and line numbers there mean the earlier files.

| Choice | Entry | Status at review | Recommendation |
|--------|-------|--------|----------------|
| A | `char-0014` Sera Dask | speculative | Approve with the text in section 2 |
| B | `char-0033` Emmet Garrow | speculative | Approve with the text in section 3 |

Neither should be approved as it stands. Most claims hold, and the rest need small
corrections. The most serious one is in A, where the profile contradicts the locked story's
own event note. The choices are independent.

## 1. Scope and method

Reviewed at `main` commit `1825b36`. The source story is primary canon, so
[the source-first policy](../governance/source_first_approvals.md) now allows a separate
review of what each linked profile claims. The story and both profiles were read in full.
Every claim was checked against the locked prose first, then the story's locked
frontmatter, then the Core and Consortium files.

| Key | Source |
|-----|--------|
| S | [The Error That Remembered Itself](../../stories/short_story/the_error_that_remembered_itself/manuscript.md) |
| PS | [Sera Dask](../../characters/Sera_Dask.md) |
| PG | [Emmet Garrow](../../characters/Emmet_Garrow.md) |

**Approve** means the locked text supports the claim. **Reword** means part of it is
wrong, too broad, or out of order. **Cut** means nothing supports it. **Add** means the
story establishes something that the profile leaves out and later work could get wrong.

**A limit on this review.** I wrote both profiles and the last revision of S in the same
working session, so agreement between them is weak evidence. The two readers who scored the
story also checked the profiles. The first asked for three wording changes, and the second
found every claim supported. The errors below got past all of that.

## 2. Choice A: Sera Dask

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Name, tags, junior auditor in the Core (PS:5-10) | S:172, 178, 294-299 | Approve. |
| Breaks her word "so that a drift report will have an author" (PS:11) | S:628-629, 695-701 | Reword. It states a motive the prose does not. She names him in answer to the lead's question about how long. |
| Long summary, order of events (PS:12) | S:485-496, 575-577, 594-596 | Reword. Her name drops out of the entry after she has worked out who wrote the report and promised silence. The summary puts it first. |
| Says so "when a worker's fingers go into the wall" (PS:12) | S:681, 695-701 | Reword. What she says then is "Stop." She names him afterward, when the lead asks how long. |
| Forty-third tier, three years, under Garrow (PS:37) | S:180, 255, 277-280 | Approve. |
| "No special power over memory" (PS:38) | S continuity notes | Reword to what story-0010 shows. A flat denial is wider than the text. |
| No traversal, zero-anchoring, burn, or restoration (PS:39) | S continuity notes | Approve. |
| Promises, and names him the same morning (PS:40) | S:575-577, 700-701 | Approve. |
| Suspended; name gone from the entry; memories intact (PS:41) | S:510, 594-596; S continuity notes | Approve. |
| Waited a count of ten to give Garrow time to speak (PS:43) | S:670-679 | Approve, and complete it. She had also just had the same thought as Garrow, that the fingers might come out unnoticed. |
| Naming him "stops the seal" (PS:44) | S:681-689; S event 006 | **Reword. This contradicts the locked event note.** Her warning stops the sealing. His readings get the tier cleared. |
| His standing at risk; faster drift; cause unknown (PS:44) | S:721-723, 734-738, 750-752 | Approve. |
| Garrow is not speaking to her (PS:45) | S:765-766 | Approve. |
| "Her ledger entry failed" (PS:46) | S:469-471, 546, 594-596, 618-622 | Reword. The wording survived and it brought a crew. What failed was its ability to say who had seen the seam. |
| "She still admires what records are for" (PS:47) | S:176-178, 358-360, 436-439 | Reword. That is true when the story opens. By the end the prose does not say. |
| Review and desk are open (PS:48) | S:568-570, 705 | Approve. |
| Opening paragraph; the captures return "as her own mistake" (PS:57-60) | S:277-281, 324-325 | Reword the last phrase. They are kept as "evidence of her possible error." |
| Does not set out to expose anybody (PS:62-63) | S:339-341, 421 | Approve. |
| "The systems that knew her name no longer hold it" (PS:67-68) | S:299, 428-429, 583-585, 705 | **Reword. One system does.** The file against her has her name, and it is the last one known to. |
| On watch until fourth bell (PS:68-69) | S:739-747 | Approve. Fourth bell is when the engineers are expected. |
| The file's theory that her recall "stabilized" the fault | S:327-328, 519-524 | **Add.** Read alone, it could be taken as a power. Garrow had seen the seam for six nights before she opened the report. |

### Proposed text

Replace both summaries:

```yaml
summary_50: Junior Consortium auditor who promises to protect the author of an unsigned drift report, then names him in front of a maintenance crew.
summary_200: "Sera Dask is a junior auditor in the Mnemosyne Lattice Core. In story-0010 she receives an unsigned report of drift in an inner node and wants to find whoever else has seen it. She enters the seam in the maintenance ledger under her own name and loses her role. The same day she works out that the report came from Emmet Garrow, the senior auditor who trained her, and the next morning she promises not to say so. Her name then drops out of the entry, and he brings an order to seal the seam. When a worker's fingers go into the wall she stops the work, and when the crew lead asks how long the seam has been moving, she names him."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Sera is a junior auditor of the Mnemosyne Lattice Consortium, on the forty-third tier of a building in the Core. She has worked under Emmet Garrow there for three years, and he trained her.
    - Story-0010 gives her no special power over memory. She performs no corridor traversal, zero-anchoring, anchor burn, or anchor restoration in it.
    - She wrote the ledger entry on the tier nineteen seam and signed it as first observer. Her name went out of it the next morning.
    - She promises Garrow that she will not say the report was his, and names him to the crew the same morning.
    - At the close of story-0010 she is suspended, and her memories are intact.
  watchlist:
    - She counted ten while a worker's fingers were in the wall, to give Garrow time to speak. She had also just thought, as he had, that they might come out again unnoticed. Do not tidy this away.
    - Naming Garrow is not a clean win. Her warning stops the sealing, and the readings he then gives get the tier cleared. It puts his standing at risk. The drift spreads faster afterward, and nobody knows whether that is why.
    - Her ledger entry kept its wording and brought a crew. With her name gone, it could not tell them who had seen the seam. Do not turn the ledger into a general way around erasure.
    - Her personnel file suggests that her own recall may have stabilized the fault. The dates rule that out, because Garrow had seen it for six nights before she opened the report. Do not read it as a power.
    - When story-0010 opens she admires the Consortium's records, and she loves the maintenance archive. What she thinks of the Consortium by the end is not said.
    - At the close Garrow is not speaking to her. No reconciliation is shown.
    - What the review finds, whether she gets her desk back, and where she served her apprenticeship are open.
```

Replace the body:

```markdown
# Sera Dask

Sera Dask is a junior auditor who was taught to look at a doubtful thing, look away, count
down from ten, look again, and write down only what was there both times. In *The Error
That Remembered Itself*, an unsigned report of drift in a Core node disappears from her
queue and comes back in her personnel record as evidence against her.

She does not set out to expose anybody. She wants to find the other person who has seen
the seam, and ask them to stand there with her. It turns out to be the man who trained
her, and he asks her not to tell.

## Post-Story Status

Her role is suspended and her chair is gone. The office door and the registry have
forgotten her, and neither the ledger nor the crew's reader will keep her name. The last
record known to hold it is the file against her. She is on watch at the seam beside Emmet
Garrow until the node engineers come, and they are expected at fourth bell.
```

**What approval would leave open:** the review, her desk, her apprenticeship, what she now
thinks of the Consortium, and whether her name comes back.

## 3. Choice B: Emmet Garrow

The profile leaves out the worst thing he does after he is named, and it passes judgment
on him where the prose does not.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Name, tags, senior auditor (PG:5-10) | S:249, 255, 700-703 | Approve. |
| Short summary (PG:11) | S:526-528, 563, 641-645 | Approve. |
| Six nights, by hand, then files without his name (PG:12) | S:206-207, 519-528 | Approve. |
| Believes "the Core" stands on certainty, and that telling "would bring it down" (PG:12) | S:561-563 | Reword. He says "this place," and that he would not use the stairs. |
| Captures, order, silence, readings (PG:12) | S:539-541, 563, 670-677, 700-723 | Approve. |
| Over sixty desks; thirty years on the stair (PG:37) | S:233, 279, 741-743 | Approve. |
| Took the first reading; filed six captures (PG:38) | S:519-528, 700-701 | Approve. Add the seventh night, which was after he filed. |
| The east stair (PG:39) | S:549-557 | Approve as his own account. Nobody else confirms it. |
| Put the captures in Sera's record because nothing else kept them (PG:40) | S:539-541 | Approve. |
| Tells the crew it is old and does not move, knowing better (PG:41) | S:519-524, 644-659 | Approve. Add what he told Sera: that no report had reached her, and that Core nodes do not drift (S:265, 286). |
| "Once named, he gives a full and accurate account" (PG:42) | S:693, 705, 717-723 | **Reword. It skips a step.** His first response is to tell the crew that she is under review. The readings come after, and they agree with the captures (S:202-207). |
| "He may be right" (PG:44) | S:549-553, 734-738 | Approve, with "by his account." |
| Doctrine "explains the silence but does not excuse it" (PG:45) | S:670-677 | **Cut.** This is a verdict. Sera thinks she knows why he kept quiet, and he never says. |
| The story withholds his name (PG:46) | S:255, 700 | Approve. |
| "Spite and care are both possible" (PG:47) | S:758-766 | Reword. The prose offers care as a possibility and names no other. |
| Badge; outcome open (PG:48) | S:750-752 | Approve. |
| "Mild, exact, and admired, and nobody on the tier uses his name" (PG:58) | S:255, 261, 277 | Reword. The voice is mild. The admiration is Sera's, and so is the report about his name. |
| Rest of the body (PG:58-64) | S:279-281, 520-524, 532-533, 568-570 | Approve. "Carry the blame" becomes "under review," which is what he offers. |
| Post-story status (PG:68-69) | S:723-726, 745-766 | Approve. |
| The order carries his name | S:563, 661, 703, 726 | **Add.** It comes from the assurance office, and he signed it. |
| What he knows about the rest of the Core | None in S. `atlas/Mnemosyne_Lattice_Core.md:48` describes wider concealment | **Add** a guard. He is not shown to know of any other node. |

### Proposed text

Replace the long summary. The short one stays.

```yaml
summary_200: "Emmet Garrow is the senior auditor of a sixty-desk Consortium office in the Mnemosyne Lattice Core. In story-0010 he finds an inner node seam lying wrong and goes back every night, putting it right by hand until, on the sixth, it will not go. He files six captures without his name, and when nothing else will keep them he puts them in Sera Dask's personnel record. He believes that the place stands because everyone in it is certain that it does. He brings a crew an order to seal the seam, and says nothing when he sees a worker's fingers in the wall. When Sera names him he first tells the crew that she is under review, and then he gives his readings."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Garrow is a senior auditor of the Mnemosyne Lattice Consortium, over the sixty desks where Sera Dask works. He has used the service stair for thirty years.
    - He took the first reading at the tier nineteen seam and one every night after it, seven in all by the close of story-0010. He filed the first six without his name.
    - By his own account, he was an apprentice when a landing on the east stair let go with two people on it, a month after a mistaken notice called that stair unsafe. He held the tape when it was measured.
    - He put the captures in Sera's personnel record without telling her, after they had gone out of everywhere else he put them.
    - He tells Sera that no report reached her and that Core nodes do not drift. He tells the crew that the seam is an old fault and does not move. He knows better each time.
    - The order to seal the seam comes from the assurance office and has his name at the bottom.
    - Once named, he first tells the crew that Sera is under review. Then he gives seven nights of readings, and the first six agree with the captures.
  watchlist:
    - He may be right. By his account the east stair failed after people stopped trusting it, and the drift speeds up once the crew is told and the tier is cleared. Story-0010 does not settle whether telling caused either one.
    - He saw the worker's fingers in the wall and kept quiet. Sera thinks she knows why. He never says.
    - The story withholds his name until Sera says it. In three years she had not heard anyone on the tier use it.
    - At the close he does not give the reader Sera's name, and he is not speaking to her. The story allows that he is being careful with her name, and does not settle it.
    - He is not shown to know of drift in any other node. What he hides in story-0010 is this seam.
    - His badge chimes near the end. What the Consortium does to him is open.
```

Replace the body:

```markdown
# Emmet Garrow

Emmet Garrow runs a Consortium audit office of sixty desks in the Mnemosyne Lattice Core.
His voice is mild, and Sera Dask has admired him for three years. He taught her, and the
rest of the office, to write down only what is there both times they look.

In *The Error That Remembered Itself*, he finds a seam in an inner node's housing that is
wrong when he looks at it and right when he looks again. He keeps going back. He wants it
looked after without anybody having to say why, and he is prepared to leave Sera under
review for a month to get that.

## Post-Story Status

He has given his readings under his own name. He is on watch at the seam beside Sera until
the node engineers come, and he is not speaking to her. His badge has chimed once, and he
did not look at it.
```

**What approval would leave open:** his age and career, how the order came to be written,
what the Consortium does to him, and whether he was right about the stair.

## 4. Dependencies and test run

`npm run report:impact -- --id <id> --include-mentions` was run for both entries, and names
and IDs were searched by hand across the repository.

- **Dependents:** each other and story-0010. No other story, map, lore, or lexicon file
  mentions either of them.
- **Links:** no change is proposed. Each profile lists the other under `references`. That is
  right for both: he trained her and wrote the report, and what the profile says he did to
  her record depends on her.
- **Governing files:** no proposed claim contradicts `mechanics/`, `lore/`, the Core's
  profile, or the Consortium's. Garrow's belief stays labelled as his own, as the story's
  locked notes require.
- **The map:** characters are not on it, so nothing changes there.

For the test, the proposed text was applied to scratch copies of the repository.

| Copy | Result |
|------|--------|
| A and B approved | `lint` and `check` pass, with 0 hard failures and 0 soft warnings |
| A approved, B left alone | Same |
| B approved, A left alone | Same |
| Text only, both still speculative | Same |

## 5. Author decisions

| Choice | If approved | If deferred |
|--------|-------------|-------------|
| A | Section 2 text; `metadata.status: canonical` | Stays speculative, and still says that naming Garrow stops the sealing |
| B | Section 3 text; `metadata.status: canonical` | Stays speculative |
| Text only | Section 2 and 3 text; status unchanged | Same as above |

Approval makes a profile primary canon within its stated limits. It would also update the
provisional register and the editorial plan, and rebuild the generated files.

## 6. Approval and implementation

On December 23, 2026, asked whether to apply the corrected text and mark both profiles
canonical, the author answered: **"Approve both."**

| Choice | Applied |
|--------|---------|
| A | Section 2 summaries, `continuity` block, and body; `metadata.status: canonical` |
| B | Section 3 long summary, `continuity` block, and body; `metadata.status: canonical` |

- The text is as proposed. IDs, names, tags, links, and creation dates did not change.
- `docs/governance/provisional_profiles.md` and `docs/EDITORIAL_REVISION_PLAN.md` now
  record the approvals.
- No manuscript, event, mechanics, lore, lexicon, atlas, faction, or map file changed.

Approval covers the stated limits only. The open points listed at the end of sections 2 and
3 are still open.
