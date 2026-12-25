# Review: the eight profiles and two terms whose source stories are retired

**December 25, 2026. All five recommendations are approved and applied.** Section 10 is the record. Sections 1 to 9
are the review as it stood before the decision, so "now" there means the earlier state.

| Choice | Entries | Status at review | Recommendation |
|--------|---------|------------|----------------|
| A | Kaelen, Vane, Kael Voss, Nim Wherry, Judith Stroud, Gil Keast | speculative | Retire all six |
| B | Ebbhaven | speculative | Retire it and take it off the map |
| C | Ostra-Vael | speculative | Keep it speculative, cut to its approved placement |
| D | `term-0022` Continuity Cleric | draft | Approve a narrowed definition |
| E | `term-0023` Liturgy of the Hull | draft | Approve a narrowed definition as working canon |

A, B, D, and E do not depend on each other. C assumes A, because it drops Ostra-Vael's links to Kaelen
and Vane.

## 1. Scope and method

Reviewed at `main` commit `7588bdb`. The author retired stories 0005 and 0006 on December 24, 2026,
and story 0018 on December 25, 2026. [The source-first policy](../governance/source_first_approvals.md)
lets an entry stand without its first story only where another approved source already establishes the
claim. So this review asks one question of each entry: what is left when the retired story is taken away?

All ten entries, stories 0005 and 0006, and the rebuilt story 0018 were read in full. Every name, ID,
and term was searched for across the repository, and `npm run report:impact -- --id <id>
--include-mentions` was run for each entry. Choices A, B, and C were also tried in a scratch copy,
against lint, the continuity checks, and the map tests. Section 7 has the results.

| Key | Source |
|-----|--------|
| R | [The Liturgy of Rust](../../stories/short_story/the_liturgy_of_rust/manuscript.md) (story-0005, retired) |
| T | [The Anchorless Tide](../../stories/short_story/the_anchorless_tide/manuscript.md) (story-0006, retired) |
| S | [Spend What You Can Afford](../../stories/short_story/spend_what_you_can_afford/manuscript.md) (story-0022, primary) |
| L | [Polities and Factions](../../lore/POLITIES_AND_FACTIONS.md) (working canon) |
| F | [Archivist Orders](../../factions/Archivist_Orders.md) (primary) |
| B | [Cartographic brief](../../design/map/CARTOGRAPHIC_BRIEF.md) |

## 2. Choice A: the six characters

**Recommendation: retire all six.** No approved source mentions any of them. The only things that
depend on them are their own retired stories, each other, and the profiles of Ostra-Vael and Ebbhaven.

| Character | What is left without the story | Faults in the profile |
|-----------|--------------------------------|-----------------------|
| Kaelen, `char-0005` | Nothing. His job is a role in the lore, not a fact about him. | See below. |
| Vane, `char-0006` | Nothing | A job title and a mood. No choice of hers is recorded except letting a ship dock. |
| Kael Voss, `char-0007` | Nothing | Says that he "carefully manages his limited personal anchors". In the story he feeds the buoy "not an anchor, but permission", and his last one is gone afterward with no reason given (T:69, 85, 95, 105). He also shares a surname with primary Lira Voss, with no relation stated. |
| Nim Wherry, `char-0023` | Nothing | None against the story. |
| Judith Stroud, `char-0039` | Nothing | None against the story. |
| Gil Keast, `char-0040` | Nothing | None against the story. |

Kaelen's profile has three faults that would block approval even if his story were live:

- **It breaks a locked rule.** His zero-anchor leaves "a lingering numbness" (R:284) and shatters an eddy
  (R:260-262). `mechanics/ANCHOR_THEORY.md` section 5 and section 3.2 of the story bible guarantee an anchor
  burn. The two anchors he loses are burned one at a time, before the zero-anchor.
- **It adds a claim.** The profile says that the station shrank from three thousand to three hundred "over his
  tenure". The story puts the three thousand "decades ago" (R:84) and gives him twelve years (R:82).
- **It names the wrong faction.** It cites `fact-0001`, the Canticle Fleet. The Archivist Orders are `fact-0002`.

Nim, Stroud, and Keast are accurate, but accurate to a story that the author has dropped. They also say things
about Lira Voss, who is primary canon: that she told Nim that Keast had said yes, when he had not, and that she
broke Stroud's finger. Leaving them speculative leaves those claims in use, because context retrieval still offers
speculative entries to a drafting session. It skips retired ones.

**If approved:** `metadata.status: deprecated` in all six files, and one line at the top of each body: "Retired
on December 25, 2026. This describes a character in a retired story, and nothing here is canon." The rest of the
text stays as the record, and the IDs stay taken.

## 3. Choice B: Ebbhaven

**Recommendation: retire it and take it off the map.**

- **Its own story ends it.** The profile says that Ebbhaven "survives only as echoes in a single rogue memory buoy".
  At the end of the story the buoy has been emptied and drifts off "dark and silent" (T:89, 103).
- **The map marks an event that is no longer canon.** Claim T26 (B:167) approves a mark at "the buoy's last contact".
  That contact happens only in the retired story. The mark is in the author build and not in the public one.
- **The type is wrong.** A vanished colony is filed as a `region`. Map question Q17 (B:84) left that to a review of
  story-0006, which will not now happen.

**If approved:**

- `metadata.status: deprecated` in `atlas/Ebbhaven.md`, with the same line at the top of the body.
- Its site comes out of `design/map/cartography.yaml`, and T26 is marked withdrawn.
- **Q17 closes,** because nothing is left to classify.
- **Q13 closes too, and this is a decision about the universe.** Q13 (B:80) asks whether "the Tides" names anything
  physical. Only story-0006 and its two profiles use it for a place that a ship can be in. The bible, mechanics,
  manuals, lore, atlas, lexicon, and other short stories use it only as the title. The novel gives its last chapter
  that name, as an image of forgetting and remembering (`stories/novel/NOVEL_FORGOTTEN_TIDES/outline.md:170, 180`).
  I recommend recording that it is the title and an image, and not a place.

## 4. Choice C: Ostra-Vael

**Recommendation: keep it speculative, and cut it to the one claim that does not come from the story.** This is the
closest of the five choices.

The author approved the station's place on the map twice, as decisions D6 and Q7 (B:51, 74), and claim T20 (B:161)
records it: on a boundary of the Remnant Seas, with the side not specified. Unlike Ebbhaven's mark, that does not
depend on anything that happened in the story. The premise that the station was made for is also open again in
[Story Opportunities](../STORY_OPPORTUNITIES.md).

Everything else has to go:

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Station on a boundary of the Remnant Seas | B:51, 74, 161 | Keep. |
| Seven decks, silicate mining, the Lattice Expansion, three thousand people and now three hundred | R:80-84 only | **Cut.** |
| Softening corridors, "a single Continuity Cleric" | R only | **Cut.** |
| `memory_density: 0.30` | R:170 gives the station's "conceptual integrity" as thirty percent | **Cut.** That is a different quantity. Halix and Heavonly lost unsourced figures in the same way when they were approved. |
| Links to Kaelen, Vane, and story-0005 | Retired | **Cut.** |
| Link to `fact-0001` | The Canticle Fleet | **Cut.** It was probably meant for the Archivist Orders. |

The case for retiring it is that almost nothing is left, and a new story can name its own station. If the author
does not expect to use this one, retiring it is tidier and costs little (section 7).

### Proposed text

```yaml
tags:
  - station
  - remnant-seas
summary_50: Station on a boundary of the Remnant Seas. It has a place on the map and no story yet.
summary_200: "Ostra-Vael is a station on a boundary of the Remnant Seas. The author approved that placement for the map, where the station shows in the author build only. Which side of the Seas it is on is not specified. Everything else that was written about it came from story-0005, which is retired. Its age, trade, size, people, and condition are open, and it has no established memory density."
cross_refs:
  characters: []
  locations:
    - loc-0004
  factions: []
  mechanics: []
  stories: []
references:
  characters: []
  locations:
    - loc-0004
  factions: []
  mechanics: []
  stories: []
coordinates:
  region: Remnant Seas
```

`loc-0004` belongs in both lists for separate reasons: the station sits beside the Remnant Seas, and its one
approved claim is defined by them.

```markdown
# Ostra-Vael

A station on a boundary of the Remnant Seas. Which side it is on is not specified.

Source: design/map/CARTOGRAPHIC_BRIEF.md, D6, Q7, and T20.

## What is open

Everything else. Story-0005 gave this station a history, a population, a cleric, and a rescue. That
story is retired, and none of it is established here. A new story may use the station, and does not
have to keep any of that.
```

## 5. Choice D: Continuity Cleric

**Recommendation: approve a narrowed definition.** This role stands without story-0005. The primary faction file
names Continuity Clerics as one of the three sects of the Orders and says what they do (F:72). Primary story-0022
uses the name and draws a line around it: "They were not Continuity Clerics. Every Archivist knew how to recite a
room" (S:362-363). Reliquarist, a canonical term, already links to this one.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Belongs to the Archivist Orders | F:72; L:49 | Approve, as a sect. |
| Maintains the coherence of stations through recited liturgies | F:72 | Approve, in the faction file's words. |
| "And structures" | S:362-363 | Reword. Any Archivist can recite a room. |
| "Daily" | L:49 | Move to choice E. |
| "Acoustic baffling and trained concentration", "focused institutional memory" | R:80, 128 only | **Cut.** |
| "Preventing" drift and softening | L:49 has "to hold it against conceptual drift" | **Cut.** Holding is not preventing. |

### Proposed entry

```yaml
  - id: term-0022
    term: Continuity Cleric
    definition: A member of the Archivist Orders' sect that maintains memory liturgies for entire stations. Recitation is not theirs alone, because every Archivist knows how to recite a room.
    category: Factions
    related_terms:
      - term-0005  # Coherence
      - term-0006  # Conceptual Drift
      - term-0004  # Civic Memory
    first_appearance: Spend What You Can Afford
    # The sect and its work: factions/Archivist_Orders.md:72.
    # The name, and the limit: stories/short_story/spend_what_you_can_afford/manuscript.md:362-363.
    canonical_source: factions/Archivist_Orders.md
    status: canonical
```

The source-first policy lists the bible, mechanics files, and primary stories as evidence. It does not mention
primary faction files, so approving this entry also accepts one as a source.

**What approval would leave open:** how clerics are trained, what reciting costs them, and whether one can hold a
station alone. It also leaves open whether the "clerics" who meet the crew in story-0001 and work the arrays in
story-0014 belong to this sect. Neither story says.

**A related fix to a canonical entry.** `term-0024` Structural Softening still gives *The Liturgy of Rust* as its first
appearance. The lexicon rules define that field as the first canonical mention, and a retired story cannot be that.
The earliest primary story to show it is *The Light Inheritance* (story-0004), lines 220 to 236, which includes the
danger of touching a softening wall. I recommend changing that one field. The definition stays as it is.

## 6. Choice E: Liturgy of the Hull

**Recommendation: approve a narrowed definition as working canon.** One approved sentence supports it: "Their daily
recitation is the Liturgy of the Hull, which names a station's hull, decks, and seals to hold it against conceptual
drift" (L:49).

That sentence is weaker evidence than it looks. It entered the lore on October 20, 2026, in the change that first made
story-0005's terms canonical (`b938f55`), so it probably came from the story. The author has since relied on it on its
own terms, in the October 28 decision in [the approval log](../governance/working_lore_approvals.md). It is approved
lore, but no primary source names the liturgy. That supports working canon and no more.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Daily, by a Continuity Cleric, against conceptual drift | L:49 | Approve. |
| Names "hull composition, deck functions, airlock seals" | L:49 has "hull, decks, and seals" | Reword to match. |
| "Projecting institutional memory outward" | R:128-134 only | **Cut.** |
| A cleric's doubt "can accelerate the very decay" | R:94, 106 only | **Cut.** It is the premise of the retired story, not a rule. |

### Proposed entry

```yaml
  - id: term-0023
    term: Liturgy of the Hull
    definition: The daily recitation of the Continuity Clerics. It names a station's hull, decks, and seals to hold the station against conceptual drift.
    category: Mechanics
    related_terms:
      - term-0022  # Continuity Cleric
      - term-0005  # Coherence
      - term-0006  # Conceptual Drift
    first_appearance: lore/POLITIES_AND_FACTIONS.md
    canonical_source: lore/POLITIES_AND_FACTIONS.md
    canon_tier: working_canon
    status: canonical
```

**What approval would leave open:** the words, what it costs, and whether doubt weakens it. A new story about a
doubting cleric can still decide that. It would have to answer to two primary stories written since. In story-0014
the reciters "are holding everybody's walls but their own" (`the_public_weight_of_a_private_lie/manuscript.md:236`).
In story-0016 the hall that is left out of the recitation is the one that goes
(`the_lie_that_learned_the_hallway/manuscript.md:43, 58`).

## 7. What the changes would touch

Tried in a scratch copy:

| Change | Lint and continuity | Map tests |
|--------|---------------------|-----------|
| A and B | Pass | Pass |
| C as recommended | Pass | One test fails and needs a fixture |
| C, retiring Ostra-Vael instead | Pass | Two tests fail and need fixtures |

The test that fails in both cases checks that the public map carries no speculative density. It finds its example by
looking for a speculative site with a density on a boundary, and Ostra-Vael is the only one. I wrote a replacement that
makes its own example in a temporary copy. It passes, and it still fails when the public map is made to leak a
speculative density.

With that replacement, all five recommendations were then applied together, word for word, and all 21 local checks
passed. The map browser test passed separately, with Ebbhaven off the map and Ostra-Vael's density removed.

Approval would also update the provisional register, the approval log, the cartographic brief, and the editorial plan,
and rebuild the generated files.

**Left as a record:** `design/map/make_sketch.js`, `design/map/layout_sketch_v1.svg`, and
`docs/ATLAS_MAP_PLAN_2026_10_29.md` show both places as they stood when the map was planned.

## 8. Noted, not proposed

- **The pilot manual's interface kit invents canon.** `ui_kits/pilot_manual/Content.jsx:457` has a recited line that
  calls Sutira, a locked character, "of the second house of Ostra-Vael". Lines 425 and 447 have Continuity Clerics
  clear pilots for duty and lead the Anchor Benediction. The kit's README says that its text is lifted directly from
  `manuals/PILOT_MANUAL.md`. The manual has none of this (sections 10 and 11). I did not count the kit as evidence for
  any entry here. Those lines should be cut or marked as mock text.
- **Draft story-0003 mentions a Continuity Cleric** in passing (`the_tuner_of_last_lights/manuscript.md:358`). The
  narrowed definition does not affect it.

## 9. Author decisions

| Choice | If approved | If declined |
|--------|-------------|-------------|
| A | Six profiles retired | They stay speculative, with no source, and drafting sessions still see them |
| B | Ebbhaven retired and off the map; Q17 closed; "the Tides" recorded as a title and an image, not a place | It stays on the author map, marking an event in a retired story |
| C | Section 4 text; no density; still speculative | It keeps a population, a history, and a density that nothing supports |
| D | Section 5 entry, `status: canonical`; first appearance of `term-0024` corrected | It stays draft, with a retired story as its source |
| E | Section 6 entry, `status: canonical`, `canon_tier: working_canon` | It stays draft, with a retired story as its source |

## 10. Approval and implementation

On December 25, 2026, asked "Should I apply all five as recommended, or retire Ostra-Vael too?", the author answered:
**"apply all five as recommended, or retire Ostra-Vael too"**.

That approves A, B, D, and E under either reading. It does not say which way to go on C. I applied the recommendation
and kept Ostra-Vael, because both readings remove everything the story gave it, and it can still be retired later.

| Choice | Applied |
|--------|---------|
| A | Six profiles set to `deprecated`, each with one line at the top that says so |
| B | Ebbhaven set to `deprecated`, with the same line, and taken off the map. T26 is withdrawn, Q17 is closed, and Q13 is settled: "the Tides" is the title and an image, not a place |
| C | Section 4 text. Ostra-Vael stays `speculative`, with no memory density |
| D | Section 5 entry, canonical. The first appearance of `term-0024` is now *The Light Inheritance* |
| E | Section 6 entry, canonical at `working_canon` |

- **Text.** The proposed text is applied as written. In the seven retired files, only the status, the modified date, and
  the added line changed.
- **Map test.** `scripts/tests/test_map_render.js` has the replacement described in section 7.
- **Records.** The brief, the provisional register, the approval log, the editorial plan, the opportunities list, and
  the story-0018 review are updated.
- **Not changed.** No manuscript, event, mechanics, lore, or faction file changed. The interface kit in section 8 is as
  it was.
