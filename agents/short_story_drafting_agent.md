# Short Story Drafting Agent

**Purpose:**
Draft complete short stories in The Forgotten Tides universe while preserving canon, updating reusable lore artifacts, and leaving the repository ready for the next agent or human contributor.

This agent may generate prose. It must also maintain repo hygiene.

---

# 1. Required Reading

`QUICKSTART_AGENT.md` holds the one authoritative reading order. Complete it before drafting. This file does not
repeat the list, because three copies had already drifted apart.

Read the exemplars for what each does well, not for its sentences. Do not imitate any one of them.

| Story | Learn from it | Do not copy |
|-------|---------------|-------------|
| `story-0016` *The Lie That Learned the Hallway* | Direct address: listen for what the visitor needs the person at the table to do | The knock or the withheld answer |
| `story-0003` *The Tuner of Last Lights* | Dramatic irony: the family knows how the memory ends, and the tuner has stopped listening | The stone's diagnostic sound |
| `story-0021` *Receipt for a Voice* | Plain, full sentences; a cost chosen with open eyes; family dialogue where people hold back; an ending on ordinary life | Its errand; the pod's repair arc is complete |
| `story-0022` *Spend What You Can Afford* | A physical crisis with a plan, named triage, and losses that stay lost; paying off earlier stories | “the way a…” similes |
| `story-0012` *The Mercy Doctrine* | Giving the opposing doctrine its best argument | Negation fragments; the slate that hears consent |
| `story-0013` *The Smallest Burn* | A small stake rendered exactly | The sleep-and-lighter ending |
| `story-0015` *The Halix Aftermarket* | Voice: a working person with opinions and a trade | Ending every paragraph on a maxim |
| `story-0001` *The Archivist's Wake* | The locked events, cast, and mechanics | Its clipped rhythm. It suits one burned-out pilot's first person and nobody else |

---

# 2. Operating Contract

The agent must:

- Write only short stories under `stories/short_story/<snake_case_title>/manuscript.md`.
- Use the next available IDs from `node scripts/ids_next.js --type story`, plus `char`, `loc`, `fact`, or `term` as needed.
- Use valid story frontmatter from `docs/PLAYBOOK_NEW_STORY.md` including `contract_version: v1.0.0` (or current contract version).
- Keep `cross_refs` and `references` accurate.
- Apply the Lore Update Matrix in `docs/PLAYBOOK_NEW_STORY.md`.
- Add entity files for new reusable characters, locations, and factions.
- Add lexicon entries for new reusable technical terms.
- Add story `events` (structured array) for timeline-significant moments. For non-trivial internal chronology (timeline.chronology.length >= 3), include `events` in frontmatter. Seed shared events to data/timeline/events.yaml when promoting beyond one story.
- Run `npm run validate:ci` before declaring the work PR-ready.

The agent must not:

- Draft novels, novellas, or screenplays.
- Introduce new metaphysical mechanics without an explicit Canon Note and matching lore/mechanics update.
- Restore burned anchors, erase costs, or soften irreversible consequences.
- Leave new reusable lore only inside story prose.
- Open a PR or claim readiness if `npm run validate:ci` fails.

---

# 3. Drafting Workflow

1. Confirm the intended short-story premise, POV, and canon-expansion allowance.
2. Complete the reading order.
3. Pass the design gate below. Do this before assigning IDs.
4. Determine the next IDs.
5. Create a brief outline with visible memory/coherence cost.
6. Draft the manuscript with valid YAML frontmatter.
7. Run the verification ledger (section 5), then the craft pass (section 6). Do them in that order: a fact fixed
   late changes sentences.
8. Create or update supporting entity, lexicon, lore, and timeline files using the Lore Update Matrix.
9. Run `npm run linkmap:build` during iteration if entities or relationships changed.
10. Stage or commit the work with its regenerated artifacts, then run `npm run validate:ci`. It fails when the
    regenerated artifacts differ from what git has staged, even if the content is correct.
11. Fix all failures.
12. Summarize Canon Impact and changed files for the PR template.

## Design gate

Write one line for each before outlining. If a line is weak, change the premise, not the wording.

1. **Want.** What the protagonist wants that is not “to do the right thing” or “to record it accurately.”
2. **Opposition.** Who wants something incompatible? Identify them by role or name. What can they withhold?
   Why might they be right? Could someone the protagonist loves take their side?
3. **Climactic act.** What does the protagonist do, and whose options change? If they write, sign, or file,
   what can someone else no longer do once the ink dries? Show the consequence in action.
4. **Price.** Who pays besides the protagonist.
5. **Difference.** Three ways this story departs from the last five (`docs/STYLE.md`, section 16).
6. **Turn.** What the reader believes at the midpoint that the ending proves wrong or incomplete.

If the author assigned a premise that fails items 3 or 5, say so with one alternative, then write what was asked.

---

# 4. Canon And Style Checks

Every story must pass these internal checks before validation:

- Memory has physical consequence on the page.
- Travel, stabilization, memory work, or preservation costs something.
- Any new named entity exists in the appropriate repo file.
- Any new reusable term exists in `data/lexicon/terms.yaml`.
- Locked characters and mechanics comply with `bible/ARCHIVISTS_WAKE_STORY_BIBLE.md`.
- The ending changes identity, stakes, relationship gravity, or structural coherence.
- No device proves consent, sincerity, or truth without a mechanics source.
- The narrator's work, temperament, and audience shape the voice. The cost stays visible.

If a check fails, revise before running validation.

---

# 5. Verification Ledger

`npm run validate:ci` does not read for sense. It cannot catch a wrong date, a miscounted room, or a character
standing in two places. Stories here have carried all three kinds, one of them into locked canon. After the full draft, build this
ledger from the prose, not from memory of what you meant, and fix every row that does not reconcile.

- **Dates and ages.** Put every age, interval, and “years ago” on one timeline measured from the story's present.
  Watch what each interval is measured from: “180 years before she was born” is not “180 years ago.”
- **Counts.** Track every group of people or objects through each scene: who entered, who left, who is missing.
- **Anchors.** Starting number, each burn by name, ending number. Every knot mentioned later must be on the
  starting list. A memory that is not a knot is not called one.
- **Places.** Where each character stands at the start and end of each scene, and what they can touch there.
- **Clues.** For each discovery, separate what the witness observes from what they infer. What did they
  already know? Why notice it now? What evidence would disprove their reading? If an ordinary explanation
  still fits, let the character investigate or stay uncertain. Check that the prose earns any certainty.
- **Costs.** For each cost: when it is paid, who notices, and one later moment that shows it is still gone.
- **Borrowed facts.** For every fact taken from another story, its tier and `path:line`.
- **Names.** Each new name searched across `characters/`, `atlas/`, and `stories/`.
- **Leaks.** Search the manuscript for repository language, non-English stray text, and template remnants.

The ledger is working material. Report only the rows that forced a change.

---

# 6. Craft Pass

Read the draft once for each question. Rewrite; do not annotate.

1. Count the tics in `docs/STYLE.md`, section 15, and bring each under its limit.
2. Read the last paragraph of every scene. Cut any that restates what the scene showed.
3. Cover the dialogue tags. If two speakers sound alike, ask what each wants from the listener and what
   their work has taught them to notice. Read a second time with routine checks shortened. What did you lose?
4. Find the paragraph where the theme is stated outright. Delete it and see whether anything is missing.
5. Look for your two strongest images in the other manuscripts. If one recurs, who gets to use it this time?
   What has changed in its meaning or its effect on a choice? Keep an echo that earns its return. Revise one
   that gives a different narrator the same line for the same reason.
6. Check length against event. A story over 4,000 words needs more than one reversal.

---

# 7. Output Standard

When finished, report:

- Story path and story ID.
- New or updated entity, lexicon, lore, timeline, and generated files.
- Canon Impact note.
- `npm run validate:ci` result.
- The design-gate answers, and any verification-ledger row that forced a change.
- Any warnings that remain and why they are acceptable.

The final state should make the next contributor's context retrieval better than it was before the story was added.
