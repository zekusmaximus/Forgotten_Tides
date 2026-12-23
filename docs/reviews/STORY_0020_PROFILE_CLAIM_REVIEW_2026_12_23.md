# Claim review: Toma Vey, Ansa Ruddock, and Heavonly

**December 23, 2026. The author approved all three choices, and they are applied.**
Section 7 is the record. Sections 1 to 6 are the review as it stood before the decision,
so "current" text and line numbers there mean the earlier files.

| Choice | Entry | Status at review | Recommendation |
|--------|-------|--------|----------------|
| A | `char-0025` Toma Vey | speculative | Approve with the edits in section 2 |
| B | `char-0032` Ansa Ruddock | speculative | Approve with the edits in section 3 |
| C | `loc-0014` Heavonly | speculative | Approve the rewritten profile in section 4, without the memory density. This also puts Heavonly on the public map |

None should be approved as it stands. Each choice is independent of the others. A and B
need small corrections. C needs a rewrite, and it reverses one map decision, so it
deserves the closer look.

## 1. Scope and method

Reviewed at `main` commit `fa12177`. The source story is primary canon, so
[the source-first policy](../governance/source_first_approvals.md) now allows a separate
review of what each linked entry claims. The story and all three entries were read in
full. Every claim was checked against the locked prose first, then the story's locked
frontmatter, then the map decisions and the novel's notes.

| Key | Source |
|-----|--------|
| S | [The Inventory of Absence](../../stories/short_story/the_inventory_of_absence/manuscript.md) |
| PT | [Toma Vey](../../characters/Toma_Vey.md) |
| PA | [Ansa Ruddock](../../characters/Ansa_Ruddock.md) |
| PH | [Heavonly](../../atlas/Heavonly.md) |
| CB | [Cartographic brief](../../design/map/CARTOGRAPHIC_BRIEF.md) |
| N | [Novel notes](../../stories/novel/NOVEL_FORGOTTEN_TIDES/notes.md) |

**Approve** means the locked text supports the claim. **Reword** means part of it is
wrong, too broad, or out of date. **Cut** means nothing supports it.

**A limit on this review.** PT, PA, and the last revision of S were written in the same
working session as this review. That makes agreement between them weak evidence. Each
claim was therefore tested against a cited line, and the errors below are in text that an
earlier pass had accepted.

## 2. Choice A: Toma Vey

The facts hold. The edits remove one claim that the ending makes false, one motive the
prose does not give, and one prerequisite the locked story does not list.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Name and tags (PT:5-11) | S:140, 142, 355; S tags | Approve. |
| Short summary (PT:12) | S:239, 583-618, 661-663 | Approve. |
| "Proud that he has never been the last name on a bad count" (PT:13) | S:173-174, 397-398 | Reword. The record is supported. "Proud" is not. |
| "He has never been the last name" as a present fact (PT:13, 60-61) | S:434, 457, 717-718 | Reword to the past. At the close, his is the last name on a count of zero. |
| Rest of the long summary (PT:13) | S:152-178, 411-434, 618-652, 726-741 | Approve. |
| Freight auditor, "not a pilot, Archivist, or Consortium official" (PT:39) | S:313, 355, 475-477; S continuity notes | Reword. The notes say he is not a pilot. The prose states his limits better: he can make a delay, and categories come from upstairs. |
| Arrived and registered at twelve; aunt's bakery; dead four years (PT:40) | S:320-324, 330, 336 | Approve. |
| The filing fails and leaves his name on an empty record (PT:41) | S:428-434, 457, 717-718 | Approve. |
| Supplies the twelfth number; loses one answer and keeps the memory around it; it does not come back (PT:42) | S:646-652, 730-741; S event 005 | Approve. |
| Sender, contents, and purpose unknown to him (PT:43) | S:207-208, 275-276, 469 | Approve. |
| Cannot answer, and does not connect Bay Twelve (PT:45) | S:680, 739-744 | Approve. Reword the instruction as a record of what he does. |
| Being told the number gives a fact, not the memory (PT:46) | S:695-705; S event 005 | Approve. Cite the parallel: Ruddock gets her number back as a sum. |
| Meals suspended, file mostly gone, door will not admit him (PT:47) | S:438, 717-724, 740-741 | Approve. "Personnel file" becomes "record." Add that the local desk had not opened. |
| The count works because custody answers, and "everyone who holds it pays" (PT:48) | S:391-398, 506-531, 552-553, 602, 695 | Reword. Four people are shown paying: the youngest handler, the lead handler, Ruddock, and Toma. |
| Opening and story paragraphs (PT:58-66) | S:144, 171-172, 278-280, 290-305, 377-411, 475-477, 609 | Approve, with the tense fix above. |
| Post-story status (PT:70-73) | S:569-570, 615-618, 657, 717-744 | Approve. |
| "Speaks for the people who move cargo and are blamed for it" (PT:77-78) | None | **Cut.** This is a reading, and a broad one. Keep the narrower point about the night he does not pass the problem on (S:536), labelled as a reading. |

### Proposed text

Replace the long summary. The short one stays.

```yaml
summary_200: "Toma Vey is a freight auditor in Heavonly's lower-deck intake. In the nineteen years before story-0020 he was never the last name on a bad count. Then seventeen sealed containers reach Bay Twelve on a manifest that says there is no cargo. He files them as his own property to hold the count, which only gives compliance its receipt. He keeps the wheels chocked overnight until a custody captain counts them aloud, and he supplies the one number she cannot find. It costs him the answer he gave his aunt when he was twelve."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Toma is a lower-deck freight auditor at Heavonly, working intake in Bay Twelve. He is not a pilot, and no anchor is burned in story-0020.
    - He can delay freight. He cannot create a category for it; categories come from the upper levels.
    - He came to Heavonly at twelve and was registered then. His aunt, who ran a bakery there, has been dead four years at story-0020.
    - He files Lot HN-0-7741 as his own property to hold the count, and the filing fails. It leaves his name on a record of zero items.
    - He supplies the twelfth number in custody's count and loses the answer it came from, his age when he was registered. He keeps the rest of that memory. The answer does not come back.
    - He does not know the lot's sender, contents, or purpose.
  watchlist:
    - At the close of story-0020 he knows that he cannot answer the question. He tries eleven and thirteen. He can still read the name of Bay Twelve, and he does not connect the two.
    - Someone could tell him the number. That would give him a fact, not the memory. Ansa Ruddock gets her own lost number back as a sum, and reads it as if it were someone else's.
    - At the close of story-0020 his meal allocation is suspended, most of his record is gone, and his residence door has not admitted him. The local desk had not opened, so what follows is open.
    - Do not turn the spoken count into a general defense against erasure. In story-0020 it takes someone with custody to answer for the number, and four people who hold it are shown losing something.
    - His present age, and his life outside the bay apart from his aunt, are not established.
    - Leave the lot's origin and purpose open.
```

Replace the body:

```markdown
# Toma Vey

Toma Vey is a freight auditor in Bay Twelve, the intake bay between Heavonly's freight
hall and its east lifts. The work is ordinary: count physical cargo, reconcile
manifests, and delay what does not match. Over nineteen years he had never been the last
name on a bad count, and he had arranged his working life to keep it that way.

In *The Inventory of Absence*, he receives seventeen sealed containers that the manifest
calls no cargo. He tries to give the count to the system, to compliance, to his own name,
and to an Archivist who never comes. What works is refusing to let the wheels move until
the person taking the lot says how many there are.

## Post-Story Status

The lot is in restricted custody, and the count is in a custody captain's log. Toma's
filing left him the owner of an empty record, and most of his own record has gone with
it. His residence door asked for his age at registration, the only thing it had left on
file. He could not answer, and he went back to Bay Twelve.

## Reading

Toma is good at passing trouble along, and the story turns on the night he does not.
That is a reading of one story, not a rule about lower-deck workers.
```

Remove `fact-0002`, the Archivist Orders, from `references` and keep it in `cross_refs`.
An Archivist is sent for and never appears, so nothing depends on the Orders. The locked
story already lists only the Consortium as a prerequisite.

**What approval would leave open:** his age, his standing with compliance, what the local
desk does, and whether the door ever opens.

## 3. Choice B: Ansa Ruddock

The profile takes her side too completely, places her on decks the story does not name,
and states a feeling the story only implies.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Name, food supervisor (PA:5, 8, 10) | S:443-448 | Approve. |
| Works on the "lower decks" (PA:9, 12, 34) | S:542-548 | **Cut.** The one place the prose gives her is her cold stores, on Level Seven. It does not say whether Seven counts as a lower deck. |
| Short summary (PA:11) | S:448-460, 555-563 | Approve. |
| "Right on both counts" (PA:12); objections "were correct" (PA:39) | For: S:383-387, 528-531, 687-689. Against: S:467-473 | Reword. The lost food and the harm to the crew are real. She also calls the lot "a row of nothing," and that is the error the story is about. |
| Lets the delivery spoil and joins; loses the number (PA:12) | S:546-563, 611-612, 691-695 | Approve. |
| Gives up 1,116 breakfasts and tells Level Seven herself (PA:35) | S:448, 611, 687-706 | Approve. |
| Works the number out from the crates without remembering it (PA:36) | S:697-705 | Approve. Toma and the lead handler count the crates, and she does the sum. |
| "She has not forgiven Toma" (PA:38) | S:559, 706 | Reword to what she does. She says she hates him, and later leaves without speaking to him. |
| Do not write her as an obstacle who learned better (PA:39) | S:546-559 | Approve. She changes sides because of where the lot is going, not because she is argued out of anything. |
| Level Seven's reaction is open (PA:40) | S:705-706 | Approve. |
| Cold packs that last until first bell (PA:49) | S:448-449, 688 | Reword. That is one night's load, not a rule. |
| Known to Toma for six years, mostly as a signature (PA:50) | S:446 | Approve. |
| "Has the better argument for most of the night" (PA:52-53) | None | **Cut.** This is a verdict. |
| First to say aloud that the count is hurting people (PA:53-54) | S:526-532 | Approve. Toma had reached it a minute earlier and not said it. |
| Changes sides over geography (PA:54-55) | S:540-559 | Approve. |

### Proposed text

Replace the tags and the long summary. The short summary stays.

```yaml
tags:
  - heavonly
  - food-supervisor
  - logistics
summary_200: "Ansa Ruddock is a Heavonly food supervisor whose cold stores are on Level Seven. In story-0020 her train, carrying 1,116 breakfasts for that level, is stuck behind Toma Vey's blocked bay. She tells him he is holding food back for a row of nothing, and later that the counting is costing his crew. When she learns that restricted disposal stages on the other side of the wall from her cold stores, she lets the delivery spoil and joins the count. It costs her the number of people she has failed to feed."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Ansa is a food supervisor at Heavonly. Her cold stores are on Level Seven, beside the unnumbered room where restricted disposal stages.
    - She gives up one delivery of 1,116 breakfasts in story-0020, and goes up to tell Level Seven herself.
    - The number was lost to her after the count. She worked it out again from the crates, but she does not remember it.
  watchlist:
    - She tells Toma that she hates him, joins the count anyway, and leaves without speaking to him. No reconciliation is shown.
    - The harms she names are real. The food is lost, and holding numbers all night is hurting the crew. She is wrong that the row is nothing.
    - Do not write her as an obstacle who learned better. She changes sides because of where the lot is going.
    - What Level Seven made of the missing breakfast is open. So is whether the lot ended up behind her wall.
```

Replace the body:

```markdown
# Ansa Ruddock

Ansa Ruddock supervises food at Heavonly and keeps cold stores on Level Seven. Toma Vey
had known her for six years, mostly as a signature.

In *The Inventory of Absence*, her train is one of three held behind his bay, and her
cold packs are good until first bell. She wants one thing, which is for him to get out of
the way. She is the first to say aloud that keeping the count is hurting the people who
keep it. She changes sides over geography: the unnumbered room where the lot is going
shares a wall with her cold stores.

## Post-Story Status

One delivery is spoiled. She has gone up to tell Level Seven so in person.
```

Add `char-0025`, Toma, to `references.characters`. Everything established about her
answers his blockade, so she depends on him. He does not depend on her in the same way,
and his `references` stay as they are.

**What approval would leave open:** which decks she works, whether she answers for other
levels, her history, and what she and Toma say to each other next.

## 4. Choice C: Heavonly

Most of this profile predates story-0020 and rests on the novel draft. The story supports
a narrower and more useful place.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Name; political hub; lower decks (PH:5, 8, 11) | S:142, 165-169 | Approve. |
| `location_type: station` (PH:6) | S:142, 167-172, 275, 540-544; no line says "station" | Approve as the author's classification. Decks, levels, lifts, and an incoming corridor fit a station better than any other value the schema allows. |
| "Gateway," "gateway to three galaxies" (PH:9, 12, 13, 48) | None in S. The novel's own notes call the number undecided (N:264) | **Cut.** `mechanics/CORRIDOR_MECHANICS.md` §6.3 also says inter-galactic travel is never attempted lightly (N:265). What S shows is freight arriving by corridor (S:275). |
| `memory_density: 0.82`; "high-memory-density" (PH:10, 12, 13, 39) | None in S. The number started in this profile. The map documents and the provisional register repeat it from here | **Cut.** The unsourced 0.56 was removed when [Halix Exchange was approved](STORY_0004_REVIEW_2026_10_28.md). The same rule applies. |
| "Developed in the Forgotten Tides novel draft" (PH:13) | Repository history | **Cut.** It is not a fact about the place. |
| Upper levels "dense with institutional memory," "polished and heavy," remembered "for generations," with rooms that "carry institutional gravity" (PH:13, 53-55) | None in S. N:117 lists this as developed for the novel | **Cut.** S never leaves the lower decks. It gives the upper levels a name for the place, a voice, an upper concourse, and gray uniforms (S:167-168, 234-235, 352, 568). |
| Wealthy traders and passenger corridors (PH:13, 50) | S:165-167 | Reword to the people S names: pilgrims, senators, and frightened families. |
| "Consortium officials" (PH:49) | S:160-163, 206-208 | Reword. S shows Consortium tags and tape. Nobody in it is called a Consortium official. |
| The lower decks as the place's throat (PH:13) | S:168-169 | Approve, in the story's own terms. |
| Handlers, auditors, recyclers, food vendors (PH:55-57) | S:142-144, 490, 716 | Approve. |
| Maintenance crews and gray-market brokers (PH:56) | S:160-161 mentions maintenance; no broker appears | **Cut.** The brokers come from the novel (N:136). |
| Quarantined routes and "memory-market residue" (PH:60-61) | None | **Cut.** |
| Anomalous manifests and quiet irregularities (PH:60-61) | S:150-163, 278-280 | Approve, as one lot rather than a pattern. |
| "Lower-deck workers can observe evidence of large systems"; "flagship conspiracy" (PH:70-71) | None | **Cut.** This is planning for the novel and belongs in its notes. |
| Bay Twelve, the Level Seven room, and custody unexplained (PH:72-74) | S:171-173, 540-548, 567-570 | Approve. Add what else S shows, including the west lifts (S:449). |
| `region: Helios Drift inner sleeve` (PH:38) | None in S. Approved map decisions CB:49 (D4), CB:83 (Q16), CB:152 (T11) | Approve as working canon, in its own section and labelled. |

### Proposed text

Replace the tags and both summaries:

```yaml
tags:
  - political-hub
  - lower-decks
  - freight
summary_50: Station that its upper levels call a political hub and its lower decks call a throat, where whatever arrives is counted before it moves on.
summary_200: "Heavonly is a station of stacked decks and levels. Its upper levels call it a political hub, and its lower decks call it a throat: things enter, are squeezed into countable shapes, and leave useful. Pilgrims, senators, frightened families, and freight all come through. In story-0020 a sealed lot reaches Bay Twelve on a manifest that says there is no cargo. Freight auditor Toma Vey blocks the bay until a captain from restricted custody counts the lot aloud. Lower freight can delay a lot like this one, but the categories it must fit come from the upper levels."
```

Replace the `coordinates` block, which removes the density:

```yaml
coordinates:
  region: Helios Drift inner sleeve
```

Replace the body:

```markdown
# Heavonly

The upper levels call Heavonly a political hub. The lower decks call it a throat: things
enter, are squeezed into countable shapes, and leave useful. Pilgrims, senators,
diplomatic gifts, counterfeit reliquary filings, and frightened families all come through.

## What Story-0020 Shows

- **Intake.** Freight arrives by corridor. Bay Twelve is an intake bay between the freight
  hall and the east lifts, and everything going up that side has to cross it. The west
  lifts are a separate way up.
- **Who decides.** A lower-deck auditor can stop a lot. The categories it can be filed
  under come from upstairs, and so do the compliance calls. A Consortium compliance tag
  behind Heavonly's own routing stamp is legal and common.
- **Levels.** People live on Level Four. The cold stores are on Level Seven, with an
  unnumbered room behind them where restricted disposal stages. There is also an upper
  concourse.
- **Lower-deck work.** Handlers, freight auditors, and recyclers work to bells. Breakfast
  stalls open with the morning shift.
- **Records.** When Toma arrived at twelve, a registry clerk and his residence door both
  asked his age. The door still checks him against what is on file.
- **Restricted custody.** Its officers wear upper-deck gray and log what they say. Which
  body it answers to is not stated.

## Placement (Working Canon)

The author's map places Heavonly in the inner sleeve of the Helios Drift, at the Drift's
inner edge, where it meets the Mnemosyne Lattice Core. This rests on the map decisions in
`design/map/CARTOGRAPHIC_BRIEF.md` (Q16 and T11), not on the story. Distance and exact
position are cartographic. No memory density is established.

## Left Open

- Whether Heavonly connects to other galaxies, and to how many
- What the upper levels are like, who governs them, and how many people live here
- Where the sealed lot is now, and whether anyone has gone to look
```

Set the links to:

```yaml
cross_refs:
  characters:
    - char-0025
    - char-0032
  locations:
    - loc-0005
    - loc-0008
  factions:
    - fact-0002
    - fact-0003
  mechanics:
    - mech-0001
  stories:
    - story-0020
references:
  characters: []
  locations:
    - loc-0005
    - loc-0008
  factions: []
  mechanics:
    - mech-0001
  stories:
    - story-0020
```

- **Added:** the Mnemosyne Lattice Core and the Helios Drift. The placement is stated in
  terms of both, and Solace Hospice links its two regions the same way.
- **Removed from `references` only:** Toma, the Archivist Orders, and the Consortium. All
  three appear in the story, and none is a precondition for the station to exist.

### What approval does to the map

This is the part of C that goes beyond the profile.

- **It reverses D4 in part.** D4 says Heavonly appears "in the author build only" (CB:49).
  The public build includes every primary-canon location with a placement (CB:52, D7), so
  approval gives Heavonly a public pin the next time that build is made. No deployment is
  proposed here.
- **It makes the placement binding.** T11 becomes working canon when the entity is
  approved (CB:34-35).
- **The rest of D4 stands.** No other galaxy is drawn. The proposed text does not mention
  one as a fact, so the novel can still choose its number.
- **Removing the density keeps the public chart otherwise unchanged.** The pin and its
  panel are the only additions. With 0.82 in the profile, approval would also change the
  public density at that point, from 0.858 to 0.820, on a number with no source.
- **The author's private chart changes slightly.** It uses the 0.82 now. Without it, the
  same point reads 0.858 from the regions around it.

**If you do not want a public pin yet**, choose the text without the status. The section 4
rewrite can be applied while Heavonly stays `speculative`. That removes the false claims
now and changes nothing on the public map. In that case the placement section is headed
"Placement (Map Decision)" and adds: "It binds canon only when this profile is approved."

**If you want to keep 0.82**, it has to rest on your decision, because no text supports
it. Say so and it can be recorded that way.

**What approval would leave open:** everything in the profile's last section, and the
novel's account of the upper levels.

## 5. Dependencies and test run

`npm run report:impact -- --id <id> --include-mentions` was run for all three entries, and
names and IDs were searched by hand across the repository.

- **Toma and Ansa:** they are linked only from story-0020, Heavonly, and each other.
- **Heavonly:** its dependents are Toma, Ansa, and story-0020. No other primary story
  mentions it. The novel and the map do.
- **Governing files:** no proposed claim contradicts `mechanics/`, `lore/`, or the faction
  files.

The proposed text was applied to scratch copies of the repository, not to this branch.

| Copy | Result |
|------|--------|
| A, B, and C approved | `lint`, `check`, and the map data tests pass, with 0 hard failures and 0 soft warnings. The browser map test fails as written, because three of its tests use Heavonly as their example of a speculative place. With the line edits below, all 17 pass |
| A and B approved, C left alone | `lint` and `check` pass. Two approved characters may link to a speculative place |
| C text only | `lint` passes, and the public map data does not change |

If C is approved, these files need line edits in the same change:

| File | Edit |
|------|------|
| `scripts/tests/test_map_browser.js:101-102, 134, 480` | Use a site that is still speculative, such as the Narthex of Low Mercy (`loc-0012`), as the example |
| `design/map/CARTOGRAPHIC_BRIEF.md:49` (D4) | Drop "in the author build only" and record why |
| `design/map/CARTOGRAPHIC_BRIEF.md:152` (T11) | Drop "speculative entity." T18 (line 159) still says it of Solace Hospice, which was approved on November 1, so the same edit is due there |
| `design/map/CARTOGRAPHIC_BRIEF.md:222` | Record that no sounding is drawn, as the Halix row does |

**Found in the novel's notes, and not proposed here:** N:109-113 lists "Gateway to three
galaxies" and "High memory density" under the heading "Established Canon." Neither is
established. Approving C would also date N:264 and N:266, which wait on Heavonly's
approval, and `stories/novel/NOVEL_FORGOTTEN_TIDES/meta.yaml:35` repeats the gateway
claim. These belong to the next novel pass (map decision Q20).

## 6. Author decisions

| Choice | If approved | If deferred |
|--------|-------------|-------------|
| A | Section 2 text; `metadata.status: canonical` | Stays speculative |
| B | Section 3 text; `metadata.status: canonical` | Stays speculative |
| C | Section 4 text without a density; `metadata.status: canonical`; public map pin | Stays speculative, and still says "gateway to three galaxies" |
| C, text only | Section 4 text; status unchanged; no public pin | Same as C |

Approval makes an entry primary canon within its stated limits. It would also update the
provisional register and the editorial plan, and rebuild the generated files.

## 7. Approval and implementation

On December 23, 2026, asked whether to apply the replacement text and mark all three
profiles canonical, including Heavonly's public map pin, the author answered:
**"Approve all three."**

| Choice | Applied |
|--------|---------|
| A | Section 2 summary, `continuity` block, body, and `references` change; `metadata.status: canonical` |
| B | Section 3 tags, summary, `continuity` block, body, and `references` change; `metadata.status: canonical` |
| C | Section 4 tags, summaries, `coordinates`, links, and body; `metadata.status: canonical` |

- The text is as proposed. IDs, names, and creation dates did not change.
- The 0.82 density was not kept. Heavonly has no `memory_density`.
- The edits listed in section 5 are applied. The cartographic brief records the change to
  D4, and T18 was corrected with T11. The browser map test now uses the Narthex of Low
  Mercy as its speculative example.
- Heavonly's placement in `design/map/cartography.yaml` did not change. It will appear the
  next time the public map is built. Nothing was deployed.
- `docs/governance/provisional_profiles.md` and `docs/EDITORIAL_REVISION_PLAN.md` now
  record the approvals.
- No manuscript, event, mechanics, lore, lexicon, or faction file changed. The novel's
  notes still list the gateway claim and wait for the next novel pass.

Approval covers the stated limits only. The open points listed at the end of each
section are still open.
