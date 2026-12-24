# Repository Review - 2026-12-22

A top-down review of the fiction, the instructions that produce it, and the tooling around it. Reviewed at commit
`c5f3ddf`. No manuscript, canon document, tier, or status was changed. Section 9 lists the instruction edits made
alongside this report.

## 1. Verdict

- **The universe is strong and the rules are followed.** Across ten promoted stories, no burned anchor comes back,
  every crossing costs something, and forgetting behaves the same way each time.
- **The best stories are publishable quality.** *Receipt for a Voice* and *Spend What You Can Afford* are the top of
  the set, with *The Mercy Doctrine* and *The Smallest Burn* close behind.
- **The main weakness is sameness, and the instructions caused part of it.** Eleven of twenty-one stories climax or
  resolve on someone writing, signing, or filing a record. Read in sequence, an editor would notice by the fourth.
- **The process checks metadata and canon claims thoroughly and story sense barely at all.** Locked canon contains
  one story, 0008, with a false clue, a wrong date, and a knot that does not exist. Every automated check passes it.
- **The promotion rubric can approve a badly built story.** A zero for craft and full marks elsewhere scores 60 of
  70, which is the Promote band.

**Update, December 22, 2026:** the author approved the three story-0008 corrections in section 6 and the craft floor in
section 8. Both are applied. The rest of this report describes the repository as reviewed.

The highest-value next steps, in order: approve the three corrections to story-0008 (done), add a craft floor
to the rubric (done), review 0011 and 0019 for promotion, and write the next story from the shapes list in
[Story Opportunities](STORY_OPPORTUNITIES.md#story-shapes-the-anthology-lacks) rather than from the settings list.

## 2. Basis and Limits

I read all twenty-one short stories in full, plus the bible, the three mechanics files, the agent briefs, the style
guide, the playbook, and the process review. `npm run lint` and `npm run check` passed with no errors before any edit.

I did not review the novel, the two novellas, the screenplay sample, the dashboard, or the atlas map, and I did not
read the `lore/` files or the pilot manual in full. I read the existing reports in `docs/reviews/` selectively.
Quality judgments are mine; the counts in section 4 can be repeated.

## 3. The Promoted Stories

### How well they follow the rules

| Rule | Result in the ten primary stories |
|------|-----------------------------------|
| Memory is physical and costly (`AGENT.md` 1, 2.3) | Met in all ten |
| Burned anchors stay burned | Met in all ten |
| Ending changes identity, stakes, or structure (`STYLE.md` 13) | Met in all ten |
| Restraint, no spectacle | Met. 0022 is the only large set piece, and it earns it |
| No new metaphysics in prose (`STYLE.md` 3) | Mostly met. 0012's consent slate is the exception (section 6) |
| Subtextual dialogue (`STYLE.md` 5) | Weakest result. In 0012, 0015, and 0017 speakers often state the theme to each other in finished maxims |
| One clean sentence per rule, then move on (`STYLE.md` 4) | Often missed. The rule is given, then restated as an aphorism |

### Quality, strongest first

| Story | What works | What to fix or avoid repeating |
|-------|------------|--------------------------------|
| 0022 *Spend What You Can Afford* | A real crisis with a plan, named triage, and permanent losses. The lintel forgetting the word "only" is the best image in the set | Eighteen "the way…" comparisons |
| 0021 *Receipt for a Voice* | The cleanest prose: full sentences, few maxims, a mother who neither permits nor offers | Little. The best style model available |
| 0012 *The Mercy Doctrine* | Gives the Synod its best argument and no villain | Fragment-heavy; the slate "heard consent" |
| 0013 *The Smallest Burn* | Deliberately small stakes, exactly rendered | Ends on sleep and lightness, as 0008 does |
| 0015 *The Halix Aftermarket* | Tess: the one viewpoint you could identify without a name | Nearly every paragraph ends on an epigram |
| 0017 *The Loss Ledger* | The hidden cost of a clean chart is the best premise in the clerk group | Argument repeated as aphorism |
| 0004 *The Light Inheritance* | The unpaid repair bill is an honest price | "An unremembered star" (line 290) sits badly with stars as memory reservoirs |
| 0007 *The Hospice Knot* | A fair ethical dispute, improved by its revision | Dense negation fragments |
| 0001 *The Archivist's Wake* | Establishes everything the rest depends on | Clipped rhythm that later drafts copied |
| 0008 *The Reliquarist's Doubt* | Good procedure and a quiet, costly choice | Three logic errors in locked canon (section 6) |

## 4. What the Corpus Shows

Counts cover manuscript bodies only. *Negation* is narrated sentences of ten words or fewer that open with "Not,"
"Nothing," or "Never," per 1,000 words. *One-liners* is the share of paragraphs that are narration of eight words or
fewer. *Record words* counts record, ledger, entry, audit, report, slate, seal, file, manifest, and log, per 1,000.

| Story | Tier | Words | Negation | One-liners | Record words |
|-------|------|------:|---------:|-----------:|-------------:|
| 0001 | primary | 1,326 | 2.3 | 12% | 1.5 |
| 0002 | none | 3,936 | 1.5 | 44% | 6.6 |
| 0003 | draft | 3,656 | 0.0 | 18% | 2.5 |
| 0004 | primary | 5,408 | 0.2 | 9% | 1.1 |
| 0005 | draft | 2,543 | 0.4 | 11% | 0.8 |
| 0006 | draft | 677 | 3.0 | 20% | 1.5 |
| 0007 | primary | 2,479 | 4.0 | 13% | 10.1 |
| 0008 | primary | 2,682 | 0.4 | 24% | 15.3 |
| 0010 | draft | 5,199 | 5.4 | 39% | 19.0 |
| 0011 | draft | 3,061 | 6.5 | 38% | 8.8 |
| 0012 | primary | 4,190 | 4.1 | 25% | 13.1 |
| 0013 | primary | 3,308 | 1.8 | 27% | 10.0 |
| 0014 | draft | 4,448 | 2.5 | 22% | 6.1 |
| 0015 | primary | 4,320 | 1.4 | 18% | 6.5 |
| 0016 | draft | 4,667 | 2.8 | 22% | 5.1 |
| 0017 | primary | 4,438 | 2.5 | 30% | 21.9 |
| 0018 | draft | 4,574 | 2.2 | 18% | 8.1 |
| 0019 | draft | 5,221 | 3.3 | 23% | 5.7 |
| 0020 | draft | 4,247 | 4.2 | 31% | 14.1 |
| 0021 | primary | 2,669 | 0.0 | 5% | 7.5 |
| 0022 | primary | 6,434 | 1.7 | 14% | 7.3 |

Low counts do not make a story good: 0003 and 0005 score well here and are weak. High counts do make different
narrators sound alike. The eleven stories first committed on July 7 (0010 to 0020) share one voice, and it is the
voice of the fragments. The two committed later, 0021 and 0022, mostly escape it.

### One plot, many settings

The repeated shape: a clerk, auditor, or archivist finds a discrepancy; a tired, reasonable, unnamed superior asks
them to leave it; they make an accurate entry; they pay with one memory or their standing; the last image is the
record, the bench, or sleep. Stories 0008, 0010, 0012, 0014, 0016, 0017, 0019, and 0020 climax on the entry.
Stories 0007, 0018, and 0022 resolve on one.

Three consequences matter for an anthology:

- **Protagonists are almost never wrong.** They see the right act early and pay for it. The suspense is only the bill.
- **Opponents cannot want anything.** An unnamed official with a mild voice is hard to fear or love.
- **Costs become interchangeable.** A childhood sensory memory is the usual price, so the tenth weighs less than the
  first. That is a poor result in a universe about weight.

[Story Opportunities](STORY_OPPORTUNITIES.md) already noted that "the gap is now personal, not institutional." The
note sat under a list of mostly institutional prompts, so drafting agents kept choosing institutions.

### Recycled lines, devices, and names

- "Spend only what you can afford" appears in six stories. Only 0022 changes what it means.
- 0011 and 0016 each render away a mother's childhood lesson that a map is a promise (0011:259, 475; 0016:543).
- 0014:661-663 and 0016:600-601 share a line about dynamic ledgers approving ships that never docked.
- "That was not metaphor," or a close variant, appears in 0010, 0012, 0016, and 0019.
- Eight of thirty-one character profiles have a V name: Kael Voss, Lira Voss, Oren Vale, Sera Venn, Tess Vlin, Toma
  Vey, Vane, and Veyr Anik. Unprofiled leads Indre Vael and Vess Cormick make ten. Lira and Kael
  share the surname Voss with no stated relation.
- "Tess" is a person in 0004, 0015, and 0021 and a place in 0003:182. "Corin" is a clerk in 0017 and a maintenance
  worker in 0005.

## 5. The Drafts

These are recommendations. Which drafts to promote is your decision.

| Draft | Assessment | Recommendation |
|-------|------------|----------------|
| 0011 *The Quiet Census* | The best draft. Real pressure, a real cost, and a discovery left alone on purpose | Review for promotion first. Give it sole claim to the map lesson |
| 0019 *The Miniaturist's Name* | The best use of the record plot, because winning is the injury. The ugly third notch is an excellent object | Review for promotion second. Cut a third of the maxims and end on the shuttle, before "Justice had mass" |
| 0020 *The Inventory of Absence* | Fresh setting and dry humor; chalk against a system is a good fight | Hold until you settle whether stories may lean on the novel. Cut "That was not victory. It was inventory" |
| 0018 *The Navigator Who Forgot Enough* | Nim is the most original character in the drafts, and the cost lands on the witness too | Revise. Replace the consent-reading stone and the "three pulls ago" duration |
| 0014 *The Public Weight of a Private Lie* | The compressed slogan is a strong mechanic; the call to the mother is the best scene | Revise before 0016, which depends on it. Find a climax other than a sealed record |
| 0016 *The Lie That Learned the Hallway* | The best Heliodrome tension, and someone is actually lost | Fix the count and the location error, then review with 0014 as a pair |
| 0010 *The Error That Remembered Itself* | A strong Kafkaesque idea at about 1,200 words too many | Cut the middle filings from several to two, remove repository language, and give Sera one person to lose |
| 0003 *The Tuner of Last Lights* | Competent and conventional | Low priority. The Synod "unmake it for sport" (line 244) contradicts 0012 |
| 0002 *Memoir of a Nobody* | Modern office satire. A living person as an eddy breaks the physics, and the epilogue explains the joke | Move to sandbox, or retire |
| 0005 *The Liturgy of Rust* | Generic military SF diction: auspex, tritanium, 0600, screaming | Retire the text and keep the premise. A cleric with doubt reciting a dying station is worth a new draft |
| 0006 *The Anchorless Tide* | Under 700 words, with broken anchor arithmetic and a greeting-card close | Retire |

## 6. Defects Found

### In locked canon

The three story-0008 corrections were approved and applied on December 22, 2026. Those for 0012 and 0017 are proposed
only. Quotations show the text as reviewed.

**Story-0008, the clue does not work (lines 176-206).** Inya stops because the hand in a child's memory wears a ring
worn for forty or fifty years. It is an older woman's hand, so that is unremarkable. The true anomaly is that Sleeve
Four has no harbors, which she "already knew," yet she had just logged the harbor as "Sleeve Four origin." Replace the
two paragraphs at lines 186 and 188 with:

> She read her own line again. *Harbor scene. Candidate provenance Sleeve Four origin.* She had written both halves in
> the same hand, a minute apart.
>
> Sleeve Four had no harbors.

Then open line 206 with "Inya checked the geography anyway" and drop its second sentence.

**Story-0008, the date is wrong (line 266).** The colony was scoured 180 years before Tellis was born (line 208) and
its eddy lasted forty years, so it thinned 140 years before her birth. She is 71, so that is about 211 years ago, not
"a hundred and forty years ago." Change to: "where a forty-year eddy had thinned into background void a hundred and
forty years before Tellis Aru was born."

**Story-0008, a knot that does not exist (line 300).** "She remembered her mother — that knot was untouched." Her four
knots are first teacher, cold harbor, resin chapel, and Hael's voice (line 288). Story-0022 confirms the three that
remain. Change "her mother" to "her first teacher."

**Story-0012, a slate that hears consent (lines 604, 765).** Story-0007 failed its first review for this device and was
revised to remove it. For consistency, line 604 could read "The slate took the words down. Consent could be shaped as
refusal," and line 765 "The slate closed the entry with a clear tone."

**Story-0017, "decades" (line 711).** H-37 was certified seventy-two cycles ago using a code "retired decades ago," so
a cycle must last several months. Story-0004:226 implies roughly one month: a frame four or five cycles overdue has
been stretched "two seasons." Changing "decades" to "years" settles it. See section 8.

### In drafts

- **0016, headcount.** Four workers and two clerks are behind the door (line 312). The map then shows six *resident*
  marks (649), and five residents and four workers exit with one person lost (809). The two clerks vanish.
- **0016, location.** Nessa grips the route table (550) while still on Deck Six; she returns to the office later.
- **0018, consent device.** The witness stone dims at an evasive answer and flares at a sincere one (500-647). This is
  what failed 0007.
- **0018, units.** "Three pulls ago" (188-189) uses a pull as time. `term-0033` says a pull is not a duration.
- **0010, leaked repository language.** "The faction file" (329-331) and "summary line" (186).
- **0005, zero-anchoring.** It leaves only "lingering numbness" and destroys an eddy. `ANCHOR_THEORY.md` section 5 and
  bible 3.2 guarantee an anchor burn.
- **0006, anchors.** Three at the start (53), one "truly his" soon after (67), none spent at the climax (83), yet none
  left at the end (103).
- **0002, stray text.** Japanese characters in an English sentence (285), a generation artifact.
- **0002, 0003, and 0005** have three or more chronology entries and no `events` block. The leads of 0002 and 0003
  have no character files.

## 7. The Instructions, Process, and Repository

### Instructions

- **Three reading lists had drifted apart,** and one checklist asked for "at least one" canonical story while another
  section required all of them.
- **The only named prose model for drafting was story-0001,** the shortest and most clipped primary story. The style
  guide's own examples ("Rails thrummed. Meaning held.") taught the fragment habit that section 4 measures.
- **The style guide taught an error.** It offered "three pulls" as a time cue, against the lexicon. Draft 0018 made
  that mistake.
- **The style guide banned new factions without a prior PR,** while the playbook told agents to add them in the same PR.
- **No instruction asked for a revision pass,** a consistency check, or a comparison with existing stories. The
  drafting agent's checks were all canon and file hygiene.
- **The outline agent's pressure map** listed the four story-0001 characters by default, though no other
  short story names them.

### Promotion process

- **The rubric barely measures craft.** Craft is 10 of 70 points. Bible compliance is 15, and a story that avoids the
  locked characters collects all 15. With every other criterion at 5, a craft score of 0 still totals 60.
- **Effort is misplaced.** The nine reports in `docs/reviews/` run to about 50,000 words on five stories totaling about
  19,300. Most of it scopes profile claims. Stories 0008, 0012, and 0013 were promoted together on October 20 with no
  report in that folder, and 0008's errors went through.
- **Suggested change:** keep the scored card for the story, cap it at two pages, and record profile claims as a short
  approve-or-reject table. Spend the saved effort on the verification ledger.

### Canon documents

- `lore/theology/ARCHIVIST_DOCTRINE.md` and `lore/theology/THE_COSMIC_COMPATABILITY_THEOREM.md` are empty, and the
  second filename is misspelled. Write them or delete them; an empty canon file invites invention.
- `term-0001` and `ANCHOR_THEORY.md` define anchors for pilots only. In promoted stories a reliquarist, a dying
  citizen, and a senior archivist all hold and spend them.

### Tooling and hygiene

- **Lint measures shape, not sense.** The glossary scan reports 976 candidates on every run and is documented as
  advisory. Print only the count unless a flag asks for the list, so real warnings stay visible.
- **An advisory prose report would pay for itself.** A small Node script could count the section 15 tics, scan for
  non-English characters and leaked terms such as "faction file," and flag new names close to existing ones. It should
  warn, never fail the build.
- **Security.** `npm audit` reports one critical advisory (`cross-spawn`, transitive) and three moderate ones. `npm
  audit fix` offers non-breaking fixes for `cross-spawn` and `semver`. The `glob` and `minimatch` pair needs `glob`
  15, a major version, so test every script that calls it.
- **Overlapping manuals.** `INSTRUCTION_MANUAL.md`, `INSTRUCTION_MANUAL_FOR_DUMMIES.md`, `USAGE.md`, and
  `UPGRADE_GUIDE_V2.md` total about 6,600 words. Keep `USAGE.md` and archive the others.
- **Stale or stray files.** `lexicon/LINK_MAP.md` links to glossary headings that no longer exist. Two chat-highlight
  stubs sit in `lore/notes/`. `package.json` names a one-off migration script as `main`. The two `NOVELLA_TEST*`
  fixtures belong under `scripts/tests/`, but check the canon policy tests before moving them.

## 8. Author Decisions

1. **Story-0008 corrections.** Three small edits to a locked manuscript. *Approved and applied December 22, 2026.*
2. **Craft floor for promotion.** *Approved and applied December 22, 2026:* criterion D of at least 4 for Promote and at
   least 3 for Promote after fixes, whatever the total. See section 6 of
   [the review agent](../agents/canon_promotion_review_agent.md#6-recommendation-bands).
3. **Length of a cycle.** *Recommendation: about one month, with "decades" changed to "years" at 0017:711.* Then
   0021's five-cycle deadline is five months and H-37's certification is six years old.
4. **Who can hold anchors.** *Recommendation: add a short section to `ANCHOR_THEORY.md` saying trained archivists and
   some citizens keep knots, with a Canon Note.* The promoted stories already depend on it.
5. **Story-0012's consent slate.** *Recommendation: make the two wording changes in section 6.*
6. **The map lesson.** *Recommendation: 0011 keeps it. In 0016, Nessa pays with something only she would have.*
7. **Retiring 0002, 0005, and 0006.** *Approved and applied December 24, 2026.* Their tier is `deprecated`, and 0005's
   premise is now listed in [Story Opportunities](STORY_OPPORTUNITIES.md).
8. **Still open from the [process review](PROCESS_REVIEW_STORY_DRAFTING_2026_10_20.md#7-open-author-decisions):** the
   commit type for new fiction, and whether short stories may depend on novella or novel drafts. The second one blocks
   0020.

## 9. Instruction Changes Made With This Review

| File | Change |
|------|--------|
| `QUICKSTART_AGENT.md` | Now holds the only reading list. All primary stories are required, and 0001 is no longer presented as the prose model |
| `docs/PLAYBOOK_NEW_STORY.md` | Points to that list. Adds the design gate and a verify-then-revise step |
| `agents/short_story_drafting_agent.md` | Adds an exemplar guide, a six-line design gate, a verification ledger, and a craft pass |
| `docs/STYLE.md` | Replaces the examples that taught fragments, corrects "pull," adds limits on house tics (15) and variety rules (16), and bars devices that prove consent |
| `agents/canon_promotion_review_agent.md` | Requires the ledger and a nearest-story comparison, adds 0021 as an exemplar, and refreshes outdated facts. Weights and bands are unchanged |
| `agents/revision_agent.md`, `agents/outline_agent.md`, `agents/brainstorm_agent.md` | Point to the live lexicon and add the consistency and variety checks |
| `docs/STORY_OPPORTUNITIES.md` | Opens with story shapes the anthology lacks |
| `CLAUDE.md` | Corrects the `cross_refs` rule, removes decisions you have already settled from the open list, and says what a green build does not prove |

Two of these resolve a conflict between documents. On new factions, the style guide now follows the playbook. On
`cross_refs`, `CLAUDE.md` now follows `CONTRIBUTING.md`. `AGENT.md` was left alone because its rules are canon and
they are working.
