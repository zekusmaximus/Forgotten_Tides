# Repository Review, 2026-12-27

A top-down review of the fiction, the canon records, the unfinished long works, the instructions, and the tooling, at commit `977916a` on `main`. No manuscript, canon document, tier, status, instruction, or script was changed. Everything below that asks for a change is a proposal.

**How to read the evidence.** A quotation is followed by its source in parentheses. `0016:405` means line 405 of that story's `manuscript.md`. `0009 S8:491` means line 491 of the novella's scene 8 file. Other files are given by path. Each finding is marked **confirmed** (the cited text or a command proves it) or **judgment** (one reader's view). Ratings use a ten-point scale: 8 and above is competitive at professional markets as it stands, 7 is ready after a light revision, 6 needs a revision that can be named, and 5 or below is not competitive.

## 1. Verdict

**The inventory is correct, with one exception.** `CANONICAL_INDEX.md` lists seventeen short stories (67,407 words below the frontmatter) and one novella (29,346 words in twelve scenes) at `primary_canon`, and four retired stories. *Forgotten Tides* is a plan with 956 words of prose. *First Corridor* is not a plan or a fragment: it is eleven words of test text that the index files under Active Drafts (section 5).

**The universe is in better condition than its documents say.** Six works are at professional standard: *The Lie That Learned the Hallway*, *The Tuner of Last Lights*, *The Public Weight of a Private Lie*, *The Inventory of Absence*, *The Error That Remembered Itself*, and the novella. All six were rebuilt or revised on or after December 22, under the design gate and the tic limits added that day. They share a plain, dry voice, their leads are wrong on the page, and someone other than the lead pays.

**Most of the rest is a different and weaker book.** *Spend What You Can Afford* is the exception: it dates from October and belongs with the strong work. The other ten stories share some or all of four habits: a lyrical, aphoristic voice; a functionary who is right from the first page; a price taken from a short list of childhood memories; and an ending on a written record. The weakest are *The Archivist's Wake*, which is a treatment at 1,350 words, *The Halix Aftermarket*, which repeats *The Light Inheritance* down to the release of the stone, *The Hospice Knot*, and *The Reliquarist's Doubt*.

**The largest risk to a collection is that split.** An editor reading in ID order meets the older manner in eight of the first eleven stories, and by the fourth has learned that a clerk will find a discrepancy, pay one memory, and write it down. The strong works are spread too thinly to change that impression unless the order and the contents change (section 4).

**The promotion scores do not measure quality.** The twelve recorded final scores run from 59 to 65 of 70. Their rank correlation with the ratings in this review is −0.68: the story scored highest by the rubric is one I rate lowest, and the reverse (section 6). Scores climb in rounds until they cross 60 and then stop.

**Ready to submit now, unchanged:** story-0016 (under a better title), 0003, 0014, 0020, 0010, and the novella. **Ready after a named light revision:** 0022, 0012, 0019, 0004, 0011, 0013, 0017. **Not competitive as they stand:** 0001, 0007, 0008, 0015, and 0021 outside a collection.

**The five changes to make first, in order:**

1. Rewrite the instruction lines that still teach the older voice and forbid comedy, and replace the drafting agent's exemplar table with the six strong works, before another draft is written.
2. Stop promoting on the 70-point total. Keep its compliance criteria as pass or fail, and replace the craft score with one blind, ranked read against the existing canon.
3. Make the small named repairs to the four stories a collection cannot do without: 0022, 0008, 0013, and 0021.
4. Rebuild 0001 at three to four thousand words, and cut or rebuild 0015. Hold 0007 and 0012 out of a book that contains the novella unless they are revised.
5. Write down in `mechanics/` the one unrecorded rule that two stories depend on (reciting a thing under load uses it up), settle whether a spent anchor's place can be refilled, and then decide the novel: re-plan it from story-0020 or shelve it.

## 2. The Universe

### What the stories prove, and where the documents differ

The canon documents describe a universe of pilots, corridors, and anchor burn. The fiction has moved on from that. Three of eighteen works put the reader aboard a corridor run (0001, 0013, and scene 11 of the novella), two more show one at a remove (a log replay in 0017:351-385, a counter display in 0021:452-468), and an eddy appears once (0001:146-151). The strongest work is about rooms, counts, and records held up by shared attention. **Confirmed** by the citations below.

Rules proved on the page and stated in a mechanics or lexicon file:

- Structure fails in a fixed order. "Meaning first. Then orientation. Then the material would stop agreeing to be stood on." (0022:419) matches the bible's drift logic test and story-0010 ("In a memory problem, meaning went first, and then orientation, and the material itself last of all." 0010:401-402).
- A memory taken by force damages what it touches (0003:152-169; `data/lexicon/terms.yaml` term-0037).
- Rendering a memory to a stone removes it from the donor when it is made, not when it is burned: "She had paid when Tess made it. The drive's expenditure did not take the memory a second time." (0021:463-464).
- A drive may burn a stone or resonate with it (`mechanics/CORRIDOR_MECHANICS.md`:83). That reconciles the birch stone handed back in 0001:152 with the stone consumed in 0021:463.

Rules proved on the page and stated in no mechanics file (a search of `mechanics/`, `manuals/`, and `lore/*.md` for "used up", "gets used", and "wears" returns nothing):

- Reciting a thing under load uses it up. "You know how it is when you say a thing over with a weight on it. It gets used." (0016:405). "You keep asking them for one, and it's coming out of somewhere." (0020:528-529). Only `atlas/Heliodrome.md`:80 records it.
- Records and categories bear weight and correct themselves. A desk rewrites the word *drift* (0010:228-229); a false category tries "to become administratively true" (0020:345); a registry changes a pod's workbench at a distance (0019:854).
- Sentences read aloud become structure, and "the station liked things short" (0014:298).
- Fear holds a bearing. "Fear still points home." (0009 S7:379).

In the documents and never staged in a primary-canon work: the cosmology of stars, black holes, and dark energy (`mechanics/MEMORY_PHYSICS.md`:111-140); inter-galactic travel (`mechanics/CORRIDOR_MECHANICS.md`:167-168); high-gravity species and voidborne entities (`lore/SPECIES_OVERVIEW.md`:32-49, 110-119); memory weapons (`lore/MEMORY_ECONOMY.md`:91-100); and the Quietives, who appear in `manuals/PILOT_MANUAL.md`:296 and `characters/Rell.md`:161, have no lexicon entry, and are replaced in the one story that needs them by a "Solace consult offer" (0013:518-519).

Contradictions between records, all **confirmed**:

| Matter | Evidence |
|--------|----------|
| Rell's anchors | "Sixteen lived." (0001:114) and "My last anchor. My last truth." (0001:167), against "15 remaining anchors (from original 17)" (`bible/ARCHIVISTS_WAKE_STORY_BIBLE.md`:54). `characters/Rell.md`:85 calls the lost knot "identity withheld"; the story and `manuals/PILOT_MANUAL.md`:256 name it. |
| Anchor classes | Four in `mechanics/ANCHOR_THEORY.md`:48-52 (basic, ritual, emotional, forbidden); a different four in `manuals/PILOT_MANUAL.md`:100-103, where emotional and forbidden are one class and "Ancestral" is added. |
| Reconstruction | "anchor reconstruction therapy" (`characters/Rell.md`:123; `lore/theology/OBLIVION_HERESIES.md`:92), against the bible's list of what cannot restore an anchor (lines 132-140). |
| The motto | `lore/POLITIES_AND_FACTIONS.md`:55 gives "Spend only what you can afford. Preserve what must endure." to the Archivist Orders; story-0007 cuts it into a Remembrancer wall (0007:176). |
| Faction records | No faction or lore file mentions the novella. `factions/Obsidian_Synod.md`:71 still says the Synod's conduct "remained consistent with story-0012". |
| Heliodrome Authority | `factions/Heliodrome_Authority.md`:64 says story-0001 shows "the slow response times, the contradictory orders"; the manuscript shows delayed comms and "Dockmaster silent" (0001:157-159), and no orders or officials at all. |

### Does the cost of memory hold up as an economy?

**Yes in the strong work, and less so in the older stories. Judgment, with counts.**

The canon now has seven distinct ways to pay: anchor burn (0001, 0013, Lysa Korr in 0017, Hael in 0022); rendering to a stone (0011, 0021); theft, with the cut as its trace (0003); wear by recitation (0016, 0020); retention, where the cost is carrying something (0012, 0019, the novella); money and standing (0015, 0010); and a bill that lands on bystanders (0004, 0014, 0020, 0021, 0022). That is a real range.

It becomes an economy in story-0021, where one story's honest act is another lead's invoice. "'We could have had the filament before they corrected it,' Hol-Vren said." (0021:179), and the maintenance slate names the cause (0021:501-502). Story-0017 states the principle exactly: "Physics had already been paid." (0017:540).

In the best stories the price is structural: it is the one thing that could have done the work. Toma Vey supplies the missing number from the only memory that carries it (0020:650-652). Rafe Danby holds a frame with his sister's front door until "blue was all he'd got" (0016:407-408).

In the older stories the price is a tariff. A childhood or parental sense-memory is taken from a list in 0008 (a mother's harbor), 0011 (a mother's star lesson), 0013 (a schoolroom smell), 0021 (a grandfather's voice), Lysa Korr's addenda in 0017, and Hael's sequence in 0022. Story-0021 nearly says so: "I'm sorry this is the one you found that fits." (0021:396-397). The junior seal in 0008 costs an anchor because a rule says so, "used at the Reliquarist's own anchor cost" (0008:282), not because the audit consumes anything.

One question would change the economy and no record answers it: **can a spent anchor's place be refilled?** Sutira offers to "requisition you a new anchor. Clean. Blessed." (0001:199). Inya's harbor was "the one she had made earliest in training" (0008:294). The bible says anchors "cannot be restored" and characters "cannot have unlimited anchors" (lines 222-224). No story shows anyone gaining one. If a knot can be tied on a surviving memory, scarcity is soft, and a pilot with eleven anchors is short of training time, not of self.

### What each institution wants, and whether it gets its best case

| Institution | Wants | Best case on the page |
|-------------|-------|-----------------------|
| Mnemosyne Lattice Consortium | Certainty, at scale | Yes. Emmet Garrow's stair (0010:549-564) is the best institutional argument in canon, and the story lets it be partly right. Also 0015:707-713. |
| Obsidian Synod | An end to carried weight | Yes. Veyr Anik: "Coerced release is theft ... So is coerced witness." (0009 S4:405). Also 0012:627-629. |
| Heliodrome Authority | One more watch | Yes. Hedda Brannic: "He went over it, looking for what was wrong with it, and could not find very much." (0014:475). |
| Canticle Fleet | Routes open and ships moving | Twice yes (the traffic supervisor, 0017:512-516; Ives Mar's candor, 0009 S6:315-317). Once no: the assessor in 0007 has a form and no facts. |
| Archivist Orders | Custody of what must endure | Partly. Ilka Marsk's count against Jory Fenn is fair (0022:935-939). In 0011 the Orders are a coloured light. |
| Remembrancers of Solace | Consent at the end | Story-0003 is the best treatment because Indre Lowry's principle does the harm. Story-0007 states the order's case and gives the other side none. |
| Drift Clades | To carry only what can be put down | Never tested. In 0004, 0015, 0019, and 0021 clade custom is always the sympathetic side. **Judgment:** no story lets impermanence be the fault. |

### Gaps that look accidental

The watchlists and `docs/governance/` leave a great deal open on purpose, including the tapping in 0016, the Tellis Aru stone, what passed along the Synod's path, and the date of the breach relative to Yenu's story. None of those hurts a story. One intended gap does: the fate of Maren Holt's six pods (`characters/Maren_Holt.md`:44) leaves story-0007 without a dilemma (see its card).

Accidental, and all **confirmed**: the anchor-refill question above; "cycle", which three stories use as a unit and no record defines (`docs/STYLE.md`:95 says only that it has no fixed length); who may hold anchors, since `mechanics/ANCHOR_THEORY.md` still speaks only of pilots while a reliquarist, a clerk, and a dying citizen spend them; two empty files in `lore/theology/`; the terms Pull and Sleeve, still `draft` in the lexicon while primary-canon stories and the map's rules rest on them; and `data/timeline/events.yaml`, which holds the events of five works out of eighteen.

### Original and familiar

Compared only with work I know well. **Judgment.**

**Familiar:** the pilot who pays for passage with the self is Cordwainer Smith's "Scanners Live in Vain" and the Guild navigators of Frank Herbert's *Dune*. A population whose shared observance is physics, and a heresy that degrades it, is the calendar of Yoon Ha Lee's *Ninefox Gambit*. Things that vanish from the world as they are forgotten is Yoko Ogawa's *The Memory Police*. One keeper holding a community's pain as its warning is Lois Lowry's *The Giver*, and whether a merciful forgetting should be lifted is Kazuo Ishiguro's *The Buried Giant*; story-0012 is inside both. A person nobody can keep in mind, as Hael becomes, is Claire North's *The Sudden Appearance of Hope*. A failing station and the family inside it is Aliette de Bodard's *On a Red Station, Drifting*. Soul-stuff pledged, audited, and traded under contract is Max Gladstone's *Three Parts Dead*.

**Original, as far as I know:** the engineering of it. Nobody above puts a maintenance crew, a route card, a stick of chalk, and a breakfast delivery inside the metaphysics, or makes the rule that what holds a wall is used up by holding it. The grain of the price is new: the smell of a room and not the room, the sound of a correction and not its words. Records that act, a desk that edits its auditor, are closer to Borges's "Tlön, Uqbar, Orbis Tertius" than to anything in genre, and stories 0010 and 0020 make them funny. And the Synod as a procedural religion of release, with consent forms and an elder who grieves, is better than the cult the lore file describes.
## 3. The Works

Strongest first. Each card gives what the work does that no other does, its best passage, its most damaging problem with the repair, whether it stands alone, and an acquiring editor's call. The ratings are one reader's and are **judgment** throughout; the quotations are **confirmed**.

### story-0016, *The Lie That Learned the Hallway* (4,487 words): 9.5

A dramatic monologue. Agda Pike, a maintenance cutter, stands in a doorway telling a dead boy's sister what she left out yesterday. It is the only second-person address in canon and the only voice with no lyricism at all. She confesses three separate faults, and the ending is an open question with four worked answers, not a mood. Best passage: "By the end, blue was all he'd got. He just kept on telling it that it was blue." (0016:407-408), and the close, "That's right. That's how long he leaves it." (0016:530). Most damaging problem: the title, which names an abstraction the story never uses and belongs with the older, more mannered titles. Repair: retitle from the tap ("Here, Hands, Cut") and change nothing else. Stands alone. **Ready to submit.**

### story-0003, *The Tuner of Last Lights* (3,937 words): 9

A hospice tuner refuses a dying woman a stolen memory and learns in the morning that it was the woman's own. The lead's virtue is the instrument of harm, and the last line falls on the one person who can no longer recognise what she paid for. Best passage: "They had taken forty seconds. They had left her the rest of the afternoon." (0003:491). Problem: none that changes a decision. That the fall on the stairs was the theft rests on one clause (0003:461-462), and I would leave it. Stands alone completely; no term needs a gloss. **Ready to submit.**

### story-0014, *The Public Weight of a Private Lie* (5,347 words): 9

The Heliodrome's bulletin writer lies to his mother on a private line, the station writes the lie on a wall, and the lie holds up a market while it freezes her bedroom. The lead answers no three times when the truth was asked for (0014:255, 394, 698), the wrongness is productive, and his mother pays for it permanently by choice. Best passage: "It would have taken him about a minute." (0014:738-739). Problem, minor: the first section asks a newcomer to hold four new ideas in a hundred lines. Repair, if any: one more beat on the list lying "right way up for her" (0014:252). Stands alone. **Ready to submit.**

### story-0020, *The Inventory of Absence* (4,100 words): 9

A freight auditor keeps seventeen containers of declared nothing countable with chalk and a crew, and at the handover supplies the missing number from his own childhood. The price is a number, and the same number is the bay, the missing unit, and the memory; nothing else in canon builds its cost into its plot this tightly. It is also funny: "Chalk had the advantage of being stupid." (0020:243). Best passage: "It came out high and quick, a boy's answer, and it left him like a tooth." (0020:652). Problem, small: what the containers are is withheld entirely, and a collection reader will expect a link to the null stones that nothing supplies. No repair needed for submission. Stands alone. **Ready to submit.**

### story-0009, *The Doctrine of Empty Stars* (novella, 29,346 words): 9

A Synod release clerk hears a refusal under a memory marked voluntary, and saving the evidence means using a child's fear exactly as her order did. Both institutions are indicted with their best cases intact, the mentor's love and his sentence on her are one act, and the lead ends complicit: "Used for passage under seal. I called the turns." (0009 S12:444). Best passage: "I mark you because you succeeded. What do you propose we do with a keeper who carries the names home?" (0009 S8:491-492). Most damaging problem: an anchor or crew check, whole or in part, is run in ten of the twelve scenes (all but 4 and 5) and more than once in scenes 1, 7, 9, and 10, and by scene 9 it carries news only when a line changes. Repair: keep the runs where a line fails or changes (scene 1, scene 7 after contact, scene 8 where the office goes into the past tense, scene 9 for the first ship, scene 12) and summarise the rest. Stands alone. **Ready to submit to novella markets.**

### story-0010, *The Error That Remembered Itself* (4,684 words): 8.5

A junior auditor finds a wall that will not decide which panel is on top, and the anonymous witness is her own senior, who wants it sealed because the building stands on certainty. No anchors, no pilot, no burn. The institution's argument is partly vindicated (0010:736-740) and the lead breaks her word to make the truth usable. Best passage: the glove, "On the last two, it was on the back." (0010:687). Problem: the first twenty-five lines (0010:172-184) are the only exposition in the story, and the title is its weakest sentence. Repair: open at "She opened the queue at first bell." (0010:186). Stands alone. **Ready to submit.**

### story-0022, *Spend What You Can Afford* (6,457 words): 8.5

The only story with scale: a Synod strike on a vault, a population table, and a Navigant who lets nine hundred people go to hold three hundred thousand. Best passage: "'Stones don't attend,' he said. Not to her. To the brass. 'I do.'" (0022:755), and the name that will not land (0022:827-839). Most damaging problem: the lead never pays for the Ninth Sleeve in the story's own currency. Her hand is lost before the triage, and the nine hundred are a number said twice (0022:674-676). Repair: put one pledge slip marked Sleeve Nine in Inya's tray and have it read aloud into the Second's housing near 0022:688. Stands alone, better after 0008. **Ready after that one revision.**

### story-0012, *The Mercy Doctrine* (4,226 words): 7.5

The Synod from inside, with a price that is retention: "It was retention." (0012:886). Best passage: the board, "Door closed on the one who held it open." (0012:663). Most damaging problem: every speaker is an aphorist, and the elder gives way without a fight ("The elder could have stopped her." 0012:722). Ten short fragments begin with "Not". Repair: have the elder refuse once in section V on the ground he raises only afterwards, that "testimony can become another appetite" (0012:896), so Nara's "Mine" overrules him. Stands alone. **Ready after revision.** In a book with the novella it reads as the novella's sketch.

### story-0019, *The Miniaturist's Name* (4,376 words): 7.5

The price is permanence imposed on a people whose names are built to be put down, and the win strengthens the thief: "You people can make a knife out of a bandage." (0019:752). Best passage: the third notch, "ideal objects were too vain to work under corridor stress" (0019:186-187). Most damaging problem: once she consents, it works, in one scene, against nobody. The patent resists for three sentences (0019:702-704). Repair: put a Consortium inventor or counsel in the registration room to contest the weighing. It also shares its grievance with story-0004 (section 4). Stands alone. **Ready after revision.**

### story-0004, *The Light Inheritance* (5,419 words): 7

The only inheritance story, and the only one whose price is a communal good forgone by a sixteen-year-old; her mother is allowed "I might have been right." (0004:590). Best passage: "Your grandfather blames the floor." (0004:512). Most damaging problem: the climax stops to hedge for canon, "Whatever the name meant elsewhere, this stone had done its work." (0004:520), and Yenu recites the lexicon entry as a test (0004:338). Repair: cut the hedge to its first two sentences and halve the recitation. Stands alone. **Ready after revision.**

### story-0011, *The Quiet Census* (3,019 words): 7

A researcher gives up his first star to hide a find. Best passage: "It left like a tool lifted from a hand in the dark." (0011:478-479). Most damaging problem: nobody in the room opposes him. The institutions are three lights and an unnamed clerk, and their case is given only as appetite (0011:328-330). Repair: one exchange in which the clerk gives the Orders' real reason, so that "No" costs him an argument too. Stands alone. **Ready after revision.**

### story-0013, *The Smallest Burn* (3,330 words): 7

A burn with no emergency: the alternative was to "lose the window" (0013:295). Best passage: "The after becomes more organized." (0013:625). Most damaging problem: three aftermath scenes restate one loss, and nearly every paragraph closes on a general remark. Repair: fold section V's last eight lines into IV and delete half the closers. Stands alone, and is the best primer in the set. **Ready after revision.**

### story-0017, *The Loss Ledger* (4,464 words): 7

It argues the economy outright and lets the opposing officer land the best blow: "Do not make poetry into procedure." (0017:551). Best passage: Lysa Korr's addendum, "Do not downgrade me for being exact." (0017:676-677). Most damaging problem: a man at a table decides to file, and the consequence shown is "The ship left forty-seven minutes late." (0017:885). Repair: show one concrete harm from the suspension, the medical captain who declined (0017:827). Stands alone. **Ready after revision.**

### story-0007, *The Hospice Knot* (2,507 words): 6.5

A consent rite against a hold order. Best passage: "She never knew the second verse." (0007:496). Most damaging problem: the Fleet has no advocate and no facts. The story never says whether anyone in the six pods could be alive, so the dilemma has no weight, and about fifteen short fragments begin with "Not". Repair: give the assessor one fact Lira cannot answer, and let her sign anyway. This needs the author to open a watchlist item. Stands alone. **Not competitive as it stands.**

### story-0008, *The Reliquarist's Doubt* (2,686 words): 6.5

It finds the best mystery in canon, a memory older than its donor: "Sleeve Four had no harbors." (0008:188). Then it exits by paying a fee and explains the ending three times, ending "*That is what the lintel meant.*" (0008:336). Repair: end at "Her four knots were three." (0008:332), and strengthen the hint that Inya's own harbor is the same anomaly, so that what she burns is her only evidence. Stands alone. **Not competitive as it stands; a collection needs it before 0022.**

### story-0015, *The Halix Aftermarket* (4,344 words): 6.5

The cleanest demonstration that attention alone has weight: "becoming heavier by being wanted" (0015:492). Most damaging problem: it is story-0004 again, with the same bench, the same Consortium offer of a frame repair, the same refusal, and the same release of the stone (section 4). Two references to Yenu mean nothing to a newcomer (0015:240, 433). Repair: let the courier take the Consortium's retuning against Tess's advice, so the story answers 0004. **Not competitive as a separate submission.**

### story-0001, *The Archivist's Wake* (1,350 words): 6

The founding story is a treatment: six numbered scenes with one beat each. Best passage: "A doorway in rain. A hand in my hair." (0001:170). Most damaging problem: three crises are each resolved in about ten lines, and the knot named for the captain (0001:114) is never paid off. It also contradicts itself: "Borrowed weight breaks corridors." (0001:200) follows a borrowed stone that held one (0001:141-153). Repair: rebuild at three to four thousand words. **Not competitive at this length.**

### story-0021, *Receipt for a Voice* (2,674 words): 6 alone

Structurally the most important short: it turns four other stories into one economy. Best passage: "I will correct you if you get *him* wrong." (0021:395). Most damaging problem: six names from four stories arrive unexplained, and the last third is an audit trail in prose (0021:447-469). Repair: do not submit it separately; in a collection, place it after 0004, 0013, and 0017 and turn those lines into one scene at Tess's counter. **Not competitive alone.**
## 4. The Body of Work

### What repeats

Counts are over the eighteen primary-canon works and are **confirmed** by the lines cited or by the script described in section 10.

- **The ending on a record.** In eight works the lead's last decisive act is to write, sign, or file: 0007, 0008, 0011, 0012, 0017, 0021, 0022, and the novella. In story-0013 the lead's last outward act is to dictate a note (0013:636-653) before he audits himself and sleeps. In three more a record system has the last word: 0010, 0019, 0020. That is twelve of eighteen. The December 22 review counted eleven of twenty-one. The rebuilds of 0014 and 0016 removed two; the promotions since added others.
- **Lighter, and asleep.** "I was lighter than I'd ever been." (0001:210). "*I am lighter than I was last night.*" (0008:334). "Then he slept, lighter by the smallest burn the Fleet knew how to name." (0013:734). Story-0008 also ends "She slept." (0008:342).
- **The same release.** Neither is the story's last scene, but it is each story's last act with the stone. "A puff of pod-air sent the stone into the Drift. She watched until she could no longer pick it out." (0004:566). "Tess watched until she could no longer distinguish it from dust." (0015:886).
- **The same grievance.** Yenu's grandfather "miniaturized the third-stage flux throttle that the lattice still uses in their inner-ring couriers, although they do not call it by your name" (0004:168). Yaret's family made the throat the Consortium filed as "COMPACT DRIVE STABILITY PACKAGE, INNER-RING COURIER USE." (0019:168). Two clade families, one injury, and near-homophone parts.
- **The same sentences.** "The corridor thickened by one clean degree." is in both 0013:375 and 0017:383. "Corin did not trust clean things on a records desk." (0017:169) is the frame of "the body distrusted easy things on a corridor deck" (0013:160-161). "The loss ledger did not glow. It did not sing." (0017:740), "It did not shine. It did not sing." (0015:883), and "It did not collapse. It did not shine." (0012:920) are one sentence. "Accuracy is not mourning, but it is the part command permits." (0017:689) returns as "Accuracy was the part the Sect permitted." (0022:1003).
- **The anchor audit as set piece.** A character counts or names their knots in 0001, 0007, 0008, and 0013, and in ten of the novella's twelve scenes.
- **The price.** A childhood or parental sense-memory, as counted in section 2.
- **The unnamed official.** The opponent or superior has no name in 0004, 0007, 0011, 0012, 0013, 0015, 0017, and 0019. In the seven works rated 8.5 and above the opponent is a named person who wants something: Nessa Iral, Dorit Calvent, Hedda Brannic, Ansa Ruddock, Veyr Anik, Emmet Garrow, Jory Fenn.
- **Numbers.** "Nineteen" marks a span or a size in six stories (0003:415, 0004:164, 0010:199, 0014:253, 0016:168, 0020:173). "Eleven" appears in thirteen of the eighteen works. A stone runs forty seconds in 0003:160 and a ring is lifted "at the end of forty seconds" in 0004:376.
- **Names.** Rell, Ren, and Rin. Sael and Sera. Inya, Indre, Ilka, Ilet, and Ives. Tovan, Toma, Tor, Tave, Tari, Tess, Tolliver, and Tellis. Five non-deprecated profiles still have a surname in V (Voss, Vale, Vlin, Vey, and the given name Veyr). The novel's plan adds Vess, Ketter beside Aurel Ket, and Mirin beside Mira.

### Can the viewpoints be told apart without the names?

**Four can. Judgment, supported by counts.** Agda Pike (0016), Toma Vey (0020), Tess Vlin (0015), and Rell (0001) are identifiable from a paragraph.

The rest fall into two narrators. A script count of sentences of eight words or fewer that begin with "Not" gives zero in 0003, 0010, 0014, 0016, 0020, and 0021, one in the whole novella, and 25 in 0012, 14 in 0007 (an independent recount found 15), 14 in 0022, and 12 in 0017. The plain group also uses inverted dialogue tags ("said Hedda Brannic") 33 times in 0003, 23 in 0014, and 14 in 0010; the other group, never. Within the plain group, Indre Lowry, Sera Dask, and Mael Ivar are told by one narrator and differ by what happens to them. Within the other, Lira, Inya, Oren, Nara, Elior, Corin, and Yaret are one sensibility in seven jobs.

### Are the leads ever wrong?

**In six works, clearly.** Indre Lowry (0003), Sera Dask (0010), Mael Ivar (0014), Agda Pike (0016), Toma Vey (0020), and Sael Orro (the novella) each make a mistake the story does not rescue. Ilka Marsk (0022) and Yenu (0004) are left open. In the other ten the lead sees the right act early and pays for it. The six are the six strongest. **Confirmed** by count; that the correlation is causal is **judgment**.

### Does the novella enlarge stories 0012 and 0022, or repeat them?

**It enlarges both, and it makes 0012 its sketch. Judgment.**

Its first two scenes are story-0012's premise: a Synod junior, a kind and exact elder, a release rite, one thing that must be kept, and a record that grows heavy ("The ledger grew heavy in her palm." 0012:740; "The page bowed under the ink." 0009 S1:366). From scene 3 it does what the short cannot. The elder is implicated ("When we eased their fear the path began to go. We stopped easing it." 0009 S8:177-178). The junior loses her office. The house is probably lost. The lead uses the child's fear herself.

Against story-0022 it is the reverse angle. There the Synod attacks from outside and its agent gets two sentences. Here the doctrine does harm from inside, by kindness, and is argued at length. The two belong in one book. Story-0012 does not need to be in it.

### Publication order, and what to leave out

For a collection of about 85,700 words, I would publish fourteen stories and the novella in this order:

1. *The Tuner of Last Lights* (0003). No jargon, the strongest hook, and it teaches stones and rooms.
2. *The Inventory of Absence* (0020). Shows at once that the book can be funny.
3. *The Smallest Burn* (0013), trimmed. The primer on pilots, placed where it explains and does not set the tone.
4. *The Archivist's Wake* (0001), rebuilt. If it is not rebuilt, cut it; story-0014 carries the rescue in one sentence.
5. *The Public Weight of a Private Lie* (0014).
6. *The Lie That Learned the Hallway* (0016), retitled.
7. *The Light Inheritance* (0004).
8. *The Error That Remembered Itself* (0010).
9. *The Miniaturist's Name* (0019).
10. *The Loss Ledger* (0017).
11. *Receipt for a Voice* (0021), where its four debts have all been set up.
12. *The Quiet Census* (0011).
13. *The Reliquarist's Doubt* (0008).
14. *Spend What You Can Afford* (0022).
15. *The Doctrine of Empty Stars* (0009), last.

**Leave out** *The Halix Aftermarket* (0015), *The Hospice Knot* (0007), and *The Mercy Doctrine* (0012). Leaving out 0015 means changing about a dozen lines of 0021 (0021:276-297), which lean on it. If 0015 is rebuilt as the answer to 0004, keep it after 0004.

For magazines, send the six ready works separately and in this order of strength: 0016, 0003, 0014, 0020, 0010, then the novella to novella markets.

## 5. The Unfinished Long Works

### *First Corridor* is a tooling fixture

**Confirmed.** `stories/novella/NOVELLA_FIRST_CORRIDOR/outline.md` is three empty headings (lines 11-15). Scene one reads, in full, "Revised body with RULE-0103." Scene two reads, in full, "Second scene body referencing LOC-0401." The manuscript file lists both with Windows backslash paths, and `docs/USAGE.md` uses "First Corridor" as its worked example from line 618. `CANONICAL_INDEX.md` nevertheless lists the work and its scenes under Active Drafts, beside the novel, and not under Test / Dev / Sample Material with the two `NOVELLA_TEST` fixtures. Repair: give it the `test` tier, or delete it and point the usage examples at a fixture.

### *Forgotten Tides* (the novel)

It consists of one scene of 956 words dated 2025-12-12, a twenty-chapter outline, and development notes. Paths below are under `stories/novel/NOVEL_FORGOTTEN_TIDES/`.

**Where the plan contradicts canon. Confirmed.**

- The notes call floaters "Established Canon" (`notes.md`:55). No canon record defines them. A search finds the word only in the novel's own files, the two generated index files, one promotion review, and an archived brainstorm.
- The notes list "Gateway to three galaxies" as established for Heavonly (`notes.md`:111), and the scene says "the jumping off point for three other galaxies" (scene file, line 54). `atlas/Heavonly.md`:78 now leaves open "Whether Heavonly connects to other galaxies, and to how many", and `mechanics/CORRIDOR_MECHANICS.md`:167-168 says inter-galactic travel is "never attempted lightly".
- The scene has a passenger ship in a corridor for days with no pilot and no cost in view: "That was days ago." (scene file, line 28). `AGENT.md`:72 forbids casual travel.
- The scene sends the landcraft to "the front part of the ship" (line 50). The outline sends them to "the front" (`outline.md`:41) and later reveals that "The war is a cover" (`outline.md`:139). No war exists in any canon record.

**What canon has since spent.** The outline's central reveal is that "the heaviest thing in the universe" is "absolute *absence*" (`outline.md`:126) and "A weapon that could make anything forget it exists" (`outline.md`:127). Canon has now staged that twice: the null stones at the Tessarine Vault, and seventeen sealed containers of "NO CARGO" under a Consortium tag on Heavonly's own lower decks (0020:150, 161). A reader who has the short stories knows the secret before chapter 1. Story-0020 even has the floater: "It hung over the lot, white, smaller than a fingernail, weighing nothing." (0020:487). That one is forgotten seal tape; the novel's eats crumbs. **Judgment:** canon's version is the better one.

The climax is also spent. Gorgi renders his childhood as testimony and ends "lighter now. Hollow in places." (`outline.md`:162), then is recruited because he has little to lose. That is the ending of stories 0001, 0008, 0011, 0013, and 0021 at ninety thousand words. And canon no longer forces it: a memory can be assayed in the living donor without being taken (0021:343-358).

**Does it need a novel's length? Judgment: not as outlined.** Gorgi's first decision that costs him anything is named in chapter 16 (`outline.md`:142) and carried out in chapter 18; before that he investigates and is told things. Chapters 12, 13, and 15 are explanations delivered to him, and one supporting character's listed function is "exposition through dialogue" (`outline.md`:200). The three engines named at the top, a mystery, a survival story, and a political thriller, are three books.

What only a novel could hold is in the notes: "The Invisible Working Class" (`notes.md`:167). Canon now has that story's place, cast, and mystery in story-0020: Toma Vey, Ansa Ruddock, Bay Twelve, and a room behind the cold stores on Level Seven where the sealed lot went. A novel that begins there, with a lead who is already a person and a secret the reader shares, has a reason to be long: what a lower deck does over months about a thing it has been told is nothing.

## 6. The Instructions and the Review Process

### Do the instructions produce better fiction, or the sameness?

**Both, and they can be separated by date. Confirmed by the commit log and the counts; the conclusion is judgment.**

The December 22 additions work. The design gate asks for a want that is not "to do the right thing", a named opponent, a climactic act that is not "writing, signing, or filing", and someone else who pays (`agents/short_story_drafting_agent.md`:73-76). Eight works had their prose revised on or after that date: 0003, 0010, 0011, 0014, 0016, 0019, 0020, and the novella. (Story-0008 received three corrections that day and story-0004 a frontmatter change.) The six I rate highest are all among the eight. The fragment count fell to zero in 0010, 0014, 0016, and 0020, which the December 22 review measured at 5.4, 2.5, 2.8, and 4.2 per thousand words.

The older lines still teach the sameness, and they sit above the new ones:

- `docs/STYLE.md`:10 asks for a voice that is "Lyrical but technical"; line 11 for a mood that is "Elegiac, intimate, morally weighty"; line 51 for dialogue beats built on "anchor recitations, audits, reliquary tuning"; line 58 for scenes that alter "anchor integrity, corridor stability, or relationship gravity". Its model sentence is "The ring cooled against her scalp. She counted the knots. Fifteen answered." (line 132). That is the older kind of story in three sentences.
- Comedy is warned against five times, once absolutely: "Nothing here may be written lightly or comedically." (`bible/ARCHIVISTS_WAKE_STORY_BIBLE.md`:213), "No upbeat comic tone" (`AGENT.md`:69), "no quips, no comic register" (`agents/canon_promotion_review_agent.md`:183), and the brainstorm and outline agents. `docs/STORY_OPPORTUNITIES.md`:28 asks for "A funny narrator". Four of the six strongest works are dryly funny.
- The exemplar table names 0021, 0022, 0012, 0013, 0015, and 0001 (`agents/short_story_drafting_agent.md`:19-24). It includes none of the five strongest shorts.
- The reading order puts three pilot and corridor mechanics files, the bible, and story-0001 before any other fiction (`QUICKSTART_AGENT.md`:13-18).
- The tic limits are not applied backward. `docs/STYLE.md`:147 allows one negation fragment a scene; story-0012 has 25 in seven scenes.

**What to cut, merge, or rewrite:**

1. Rewrite `docs/STYLE.md` sections 1, 5, 6, and 14 to describe the plain voice, allow dry humour by name, and drop the coherence-check beat. Replace the model sentence with one from 0016 or 0020.
2. Replace the exemplar table with 0016, 0003, 0014, 0020, 0010, and 0022, each with what to learn and what not to copy.
3. Merge the two pre-flight checklists (`QUICKSTART_AGENT.md`:32-43 and `docs/PLAYBOOK_NEW_STORY.md` from line 338) into one.
4. Narrow the bible's tone rule to stories about the story-0001 crew, and qualify the line in `AGENT.md`. Both are canon and are the author's to change.
5. Add one line to the design gate: the price must be the thing that does the work, not an item from a list.

### Does the rubric separate strong work from weak?

**No. Confirmed by the recorded scores.**

| Work | Final recorded score | Path | Rating here |
|------|---------------------:|------|------------:|
| 0021 | 65 | 50, 65 | 6 |
| 0007 | 62 | 38, 62 | 6.5 |
| 0017 | 62 | 40, 62 | 7 |
| 0015 | 61 | 50, 61 | 6.5 |
| 0019 | 61 | 53, 59, 61 | 7.5 |
| 0020 | 61 | 47, 59, 61 | 9 |
| 0010 | 61 | 51, 61, 61 | 8.5 |
| 0014 | 61 | 42, 59, 61 | 9 |
| 0009 | 61 | 39, 61 | 9 |
| 0011 | 60 | 53, 60, 60 | 7 |
| 0003 | 60 | 41, 60 | 9 |
| 0016 | 59 | 42, 59, 58, 59 | 9.5 |

Stories 0001, 0004, 0008, 0012, 0013, and 0022 have no scored report. The scores come from `docs/reviews/`.

Three things follow. First, the whole range is seven points, and eleven of the twelve sit within two points of the threshold of 60. Second, the rank correlation between the recorded scores and my ratings is −0.68. Third, the retired story-0018 was rescored at 59, 60, and 59 after its rebuild, in the same band as everything promoted.

The cause is arithmetic and procedure, not bad faith. Craft is 10 of 70 points (`agents/canon_promotion_review_agent.md`:181-187); the other sixty reward compliance, which every candidate now has. The tone criterion deducts for a comic register. And the procedure is to revise and rescore with a new reader until the total reaches the condition, so every path stops at the first passing value. The readers knew the threshold. The novella's own record says of its assessment, "Its reader reactions were simulations." (`docs/reviews/STORY_0009_STATUS_PROPOSAL_2026_12_26.md`:9).

The process did catch real defects along the way. The revision rounds are where the rebuilds came from, and those are the best work here. The number is what failed. Repair: keep criteria A, B, E, and F as pass or fail gates. Replace C, D, and G with one question put to a reader who is not told the purpose and is given the story among four canon stories without tiers: rank the five, and say which you would cut. Promote on the author's reading of that answer.

### The weight of the review record

`docs/reviews/` holds 161,726 words in 27 files, of which 51,078 are profile and term claim reviews. The primary-canon fiction is 96,753 words. **Confirmed** by word count. The claim reviews are doing real work, since the profiles agree with their manuscripts wherever I checked, but a reviewer reads about 1.7 words of review for each word of fiction. The December 22 proposal to cap the scored card at two pages still stands.
## 7. The Tooling

A delegated audit ran every npm check and test, read the scripts, and seeded errors into a scratch copy. I then read each code line cited below, the CI job log, and the branch settings myself. Where a result comes from the audit's probe and not from my own run, the text says so. Before reporting, each item was checked against section 3 of the October 20 process review.

**The gate is green and covers less than it appears to.** `npm run lint`, `npm run check`, `npm run validate:ci`, and all fourteen test suites exit 0. What the gate reliably catches is schema shape, ID format, dangling and duplicate IDs, a primary short story that depends on a non-primary story, stale generated artifacts, and a map placement that disagrees with the atlas. The audit staged eight canon errors in one tree, including anchors that grow back overnight in a primary-canon scene and a reversed order between two stories' events, and `validate:ci` printed "CI-parity validation passed."

### Defects that could let bad canon through

| # | Defect | Evidence | Recorded before? | Repair |
|---|--------|----------|------------------|--------|
| 1 | The CI link check crashes and reports success. | `.github/workflows/ci.yml`:57 uses `lycheeverse/lychee-action@v1` with no fail input. The job log for commit `977916a` shows `INPUT_FAIL: false`, then a panic on `archive/project-history/full_plan_backup.md`, a UTF-16 file, and the job concludes success. **Confirmed** by me. | No. `CLAUDE.md` says relative links must resolve. | Set `fail: true`, and exclude `archive/` or re-encode the file. |
| 2 | `main` has no branch protection, and `CODEOWNERS` names owners that do not exist. | The GitHub API returns "Branch not protected" and an empty ruleset list. **Confirmed** by me. | No. The process review says scripts are protected by code owners. | Require the two validation checks on `main`. |
| 3 | Deleting `canon_tier` from a manuscript silently demotes it to draft. | `docs/schemas/story.schema.json`:7 does not require the field; `scripts/lib/canon_policy.js`:63 then returns `'draft'` for any path under `stories/`. Audit probe: lint and check stayed green and the index listed story-0019 as a draft. | No. | Require the field; fail when tier, status, and retrieval role disagree. |
| 4 | The tier-dependency gate and the red-line linter see short stories only. The novella is outside both, though its IDs are still checked for existence. | `scripts/lint/unresolved_refs.js`:262 and `scripts/lint/redline_citation_linter.js`:158 both select `stories/short_story/`. | Partly (3.16 is about policy, not scope). | Select by `type: story`, not by path. |
| 5 | Any entity file can be set `canonical` with no source, and the index calls it primary canon. | `scripts/lib/canon_policy.js`:59 grants `primary_canon` by directory. The source-first rule is settled; no script enforces it. | The rule, yes. The gap, no. | Fail a canonical entity that no primary manuscript references and no allowlist names. |
| 6 | The order of events across stories is never checked. | `scripts/checks/timeline_variance.js`:418 builds its lookup from one story's events, and line 427 skips any target it does not find. | Partly (3.7). | Resolve targets against the global list. |
| 7 | The canon linter is six one-line patterns. | `scripts/checks/canon_linter.js`:8 matches the singular, an anchor that regrew, and not the plural. The continuity check compares only invariants written as `Property: Value` (`scripts/checks/continuity.js`:60), which in practice means species. | `CLAUDE.md` says no script reads for sense. | Accept it, and say plainly in the playbook that the verification ledger is the only prose check. |

### Defects that could block a correct change

- **The canon linter fails correct prose.** Its pattern `Corridor.*without.*memory` (`scripts/checks/canon_linter.js`:23) runs on whole physical lines, and negations still fire. Recorded as 3.6; still open.
- **Approving Ostra-Vael will turn CI red.** `scripts/tests/test_map_render.js`:97 looks up a live speculative site and then dereferences it. Not recorded. Repair: use a fixture site.
- **`promote_story.js` cannot promote a novella or retire a story.** It searches `stories/short_story` only (line 156), and its retrieval-role table has no `deprecated` entry (lines 63-66). The novella and the four retirements were aligned by hand. Not recorded. The earlier defects 3.1 and 3.2 are fixed for short stories.
- **The first absolute date in the shared timeline will fail unrelated files.** `scripts/checks/timeline_variance.js`:281 reads the first date-like string in a file as the story's date. Audit probe: five false hard failures. Not recorded.

### Defects that could lose work

- **A primary-canon scene can be overwritten by one command.** `scripts/prompt/authoring.js`:384 replaces the scene file with no tier check, and the backup goes to a git-ignored `.backups/` directory. Audit probe on the novella's scene 1; the gate stayed green. Committed text is recoverable from git.
- **The publication build damages two works.** Story-0001 separates paragraphs with single newlines, so its sections compile to run-on paragraphs. The novella's scenes are joined by an HTML comment and a blank line (`scripts/compile_stories.js`:93 and 100), so scene breaks vanish. A scene dropped from the manuscript's list is omitted without complaint, and no publication manifest exists. This matters most if you are about to collect and submit.
- **The file `package.json` names as `main` rewrites four READMEs when run** (`migrate_frontmatter.js`:378). Move it to `archive/`.
- **`CLAUDE.md` is wrong about `docs/reports/`.** Defect 3.13 is fixed: `.gitignore` line 18 is now `/reports/`, anchored to the root. The patterns `out/` and `*_backup_*.md` still match at any depth.

**Sound, in one sentence each.** The map lint and data build agree with the atlas and the index, and retired Ebbhaven is absent. The dashboard and map servers bind to loopback and serve only allowlisted files; the dashboard does count 52 "stories" because it counts scenes, outlines, fixtures, and retired stories together. The link-map build rejects duplicate IDs. `ids_next.js` returns the maximum plus one and will not reuse a retired ID while its file remains.

## 8. The December 22 Findings

| December 22 finding | Status | Evidence |
|---------------------|--------|----------|
| Three errors in story-0008 | Fixed | 0008:186-188, 266, 300 |
| A zero for craft could still score 60 | Fixed in letter | The craft minimum is in `agents/canon_promotion_review_agent.md`:212-232. The total still does not rank (section 6). |
| Eleven of twenty-one stories end on a record | Open | Twelve of eighteen (section 4) |
| Leads are almost never wrong | Partly fixed | Wrong in six of eighteen, all revised since |
| Opponents are unnamed officials | Partly fixed | Named in seven works; unnamed in eight |
| Costs are interchangeable | Partly fixed | Structural in 0016 and 0020; a tariff in six others (section 2) |
| Story-0012's slate "heard consent" | Open | "It heard consent shaped as refusal." (0012:604) |
| Story-0017 "decades" fixes the length of a cycle | Open, and the reasoning is wrong | A code "retired decades ago" (0017:711) used seventy-two cycles ago says nothing about a cycle. An obsolete code is the tell. |
| Length of a cycle | Open | `docs/STYLE.md`:95 now says it has no fixed length |
| Who can hold anchors | Open | `mechanics/ANCHOR_THEORY.md` is unchanged |
| The map lesson used twice (0011, 0016) | Fixed | The rebuilt 0016 does not use it |
| Retire 0002, 0005, 0006 | Done | Tier `deprecated`, with 0018 |
| Story-0022 has eighteen "the way" similes | Open | Still eighteen by the same count |
| "An unremembered star" in story-0004 | Open | 0004:290 |
| Story-0013 ends on sleep and lightness, as 0008 does | Open | 0013:734; 0008:342 |
| Maxims as dialogue in 0012, 0015, 0017 | Open | None of the three has changed since its promotion |
| The motto appears in six stories | Improved | Three primary stories now (0007, 0008, 0022) |
| "That was not metaphor" in four stories | Improved | One: 0012:742 |
| Ten names in V | Improved | Five non-deprecated profiles |
| Repository language in 0010; headcount in 0016 | Fixed | No match for "faction file" or "summary line"; 0016 rebuilt |
| Empty files in `lore/theology/` | Open | Both are zero bytes |
| The glossary scan prints 976 candidates | Partly fixed | Prints 50 and omits 721 of 771 |
| An advisory prose report | Not built | No such script |
| `npm audit` advisories | Unchanged | Four: three moderate, one critical |
| Overlapping manuals; stray files | Open | The three manuals, `lexicon/LINK_MAP.md`, both `lore/notes` stubs, and the `main` field remain |
| Review effort is misplaced | Worse | 161,726 words of review |
| Story-0003 is "Competent and conventional" | Superseded | Rebuilt December 25; now among the best |
| Story-0021 is the top of the set and "The best style model available" | I disagree (judgment) | Its prose is clean and its last third is summary; it cannot be read alone |
| One reading list; design gate; ledger; craft pass | Done, and working | Section 6. The exemplar table is now out of date. |

## 9. Decisions for You

Each gives the options, my recommendation, and what it would cost.

1. **May the fiction be funny?** Options: keep the three bans; narrow the bible's rule to the story-0001 crew and qualify the others; drop them. **Recommend narrowing.** Cost: one line each in the bible, `AGENT.md`, and the rubric. The risk is banter, which `docs/STYLE.md` section 12 already forbids.
2. **What gates promotion?** Options: keep the 70-point total; raise the craft weight; pass or fail compliance gates plus one blind ranked read. **Recommend the third.** Cost: rewrite sections 5 and 6 of the review agent, and accept that past scores cannot be compared with new results.
3. **Can a spent anchor's place be refilled?** Options: never; only in training before certification; at any time at a cost. **Recommend the second**, with the "new anchor" of 0001:199 read as an issued stone. Cost: one paragraph and a Canon Note in `mechanics/ANCHOR_THEORY.md`, which could also settle who may hold anchors.
4. **What goes in the collection?** Options: all seventeen and the novella; the fifteen in section 4; the seven strongest only. **Recommend the fifteen.** Cost: about 11,000 words left out, a dozen lines changed in 0021, and named revisions to 0001, 0008, 0013, 0021, and 0022.
5. **What happens to story-0001?** Options: leave it; rebuild it at length inside the bible's six locked events; cut it from the book. **Recommend rebuilding.** Cost: one drafting and revision cycle on the founding manuscript. The bible and the profiles that quote it need checking afterward.
6. **What happens to stories 0007, 0012, and 0015?** Options: revise each to the repairs on its card; leave them in canon and out of the book; retire them. **Recommend leaving them in canon and out of the book**, and revising 0012 for separate submission. Revising 0007 requires opening the watchlist item on the six pods.
7. **The novel.** Options: continue the 2025 outline; re-plan it from story-0020's lower deck; shelve it. **Recommend re-planning.** Cost: the outline and scene are set aside, and floaters need a canon decision first.
8. ***First Corridor*.** Options: mark it `test`; delete it; leave it. **Recommend marking it `test`.** Cost: one line, and the usage examples keep working.
9. **The mechanics files.** Options: leave them; add what the fiction proves (wear by recitation, records as load, fear as bearing). **Recommend adding the first only**, with a Canon Note, because two stories depend on it. Recording more than that locks rules the stories are still finding.
10. **Repository settings.** Options: leave `main` unprotected; require the validation checks. **Recommend requiring them**, and fixing the link job the same day. Cost: a few minutes in GitHub settings and a two-line workflow change.

Still open from earlier reviews and not reargued here: the length of a cycle, the wording of story-0012's slate, the commit type for new fiction, and the novella and novel dependency policy.

## 10. Basis and Limits

**Read in full, in the order asked.** Every primary-canon manuscript below its frontmatter: story-0001, then the other sixteen short stories in ID order, then the novella's twelve scenes. Notes were written to `out/review_notes.md` after each and before the next. For story-0001 and story-0003 I saw the frontmatter summary before the body; from story-0004 on I did not. Then: the three mechanics files, the pilot manual, the bible, the four lore files and both non-empty theology files, the lexicon, the timeline, sections 4 to 7 of the cartographic brief, all seven faction files, eleven atlas files, and eight character files. Then the novel's five files and all of *First Corridor*. Then the December 22 review, the style guide, the drafting agent, the quickstart, sections 5 and 6 of the review agent, and the novella's status decision.

**Sampled.** The other forty-one character files (continuity blocks and a search for key numbers); `design/map/cartography.yaml` (searches only); the twenty-seven review files (score lines, and the opening of two); the playbook and Story Opportunities (headings, the first forty lines, one checklist); the outline, brainstorm, and revision agents (searches); the process review (section headings, section 7, and the follow-ups).

**Not opened.** The four retired manuscripts. `atlas/Tessarine_Vault.md` and seven smaller atlas files. The novella's continuity brief. `docs/governance/` except by reference. The map and dashboard source, which the delegated audit read. The profile and term claim reviews beyond their word count.

**Delegated.** One subagent audited the tooling in a separate worktree. I verified its cited lines, the CI log, and the branch settings; its probes I did not rerun. A second, fresh subagent was given 66 numbered factual claims and the file paths, without my reasoning, and asked to disprove them. It confirmed 51 and found 15 wrong in whole or part: a miscounted list of scenes that run the anchor check, two works that show a corridor run at a remove, a record ending I had missed in story-0013, two manuscripts changed on December 22 and 25 that I had called untouched, an overstated claim about story-0001, and several line numbers. Each is corrected above.

**Commands and results.**

| Command | Result |
|---------|--------|
| `npm ci` | Exit 0. Node 22.24.0 here; CI uses Node 20. |
| `npm run lint` | Exit 0. Glossary: 771 advisory warnings. Red-line: one warning, on retired story-0005. Cartography: 0 errors. |
| `npm run check` | Exit 0. Hard failures: 0. |
| `npm run validate:ci` | Exit 0 with this report staged. |
| Fourteen `test:*` suites, by the audit | All exit 0. |
| `npm audit`, by the audit | Four advisories: three moderate, one critical. |
| Word counts with `wc -w` below the closing `---` | 67,407 and 29,346. Counting the ten scene-break rules inside the bodies gives 67,417. |
| A tally script over the eighteen bodies | The fragment, dialogue-tag, number, and duplicate-sentence counts in section 4. |
| A citation checker over this report | 146 quotations and 193 line references checked. Every quotation from the repository was found at its cited line. The four not found are two published titles, one proposed title, and one line of API output. |

**Limits.** The clone is shallow, so a manuscript's last-change date before October 27 is the earliest visible, not necessarily the true one. The ratings are one reader's first reading, made before any recorded score was seen, and one reader is not a market. The rank correlation in section 6 compares twelve gate scores with twelve of those ratings and should be read as a sign, not a measurement. I read no retired story, so I make no judgment on the retirements. The comparisons in section 2 are limited to works I know well and will have missed others. The date is UTC.
