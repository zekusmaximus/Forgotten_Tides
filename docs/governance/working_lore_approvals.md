# Working-Lore Approval Review

## Drift Clades (`fact-0004`) — 2026-10-28

**Author decision:** Keep the baseline established in
`lore/POLITIES_AND_FACTIONS.md` and `lore/SPECIES_OVERVIEW.md` as working canon.
The faction profile has `canon_tier: working_canon` and describes the Clades as
a loose grouping of low-gravity, memory-fragile peoples with fluid identities,
decentralized societies, void-drift risk, and memory-drive miniaturization
expertise. Their profile no longer labels them a single political faction.

Inheritance memory, recitation, and clade-traditional thinning are depicted in
primary `story-0004` (*The Light Inheritance*). Their scope in the wider Drift
Clades profile still needs separate claim review. The profile's unsupported
claims about compact reliquary innovations
and specific cultural doctrine were removed; they can be proposed again with
evidence.

The dependency report for `fact-0004` now finds four draft stories and six
speculative character or location profiles as direct dependents. It finds no
transitive dependents. The report follows structured links; prose mentions
still require review. `story-0004` now declares its faction link so it appears
in future impact reports.

## Primary-Backed Lexicon Definitions — 2026-10-28

**Author decision:** Keep `term-0004` Civic Memory, `term-0009` Eddy, and
`term-0027` Null Stone canonical, with definitions limited to claims supported
by primary sources. Civic Memory and Eddy now cite
`bible/ARCHIVISTS_WAKE_STORY_BIBLE.md`; Null Stone cites primary-canon
`story-0022` (*Spend What You Can Afford*). The Eddy definition no longer
requires a vortical shape, and the Null Stone definition no longer asserts a
universal transfer to everything it touches.

The dependency report returns zero dependents for these terms because it does
not trace lexicon `canonical_source`, `related_terms`, or prose mentions. This
is a coverage limit, not evidence that changing a definition has no impact.

## Story-0005 Lexicon Definitions — 2026-10-28

**Author decision:** Keep `term-0022` Continuity Cleric and `term-0023`
Liturgy of the Hull provisional as draft lexicon entries until `story-0005`
(*The Liturgy of Rust*) is approved. Their detailed definitions retain the
draft story as `canonical_source` for provenance and future promotion review.
The working lore in `lore/POLITIES_AND_FACTIONS.md` supports the broad role and
the daily hull, decks, and seals recitation, but it does not establish the
draft's acoustic and focused-memory method or the effect of a cleric's doubt.

`term-0025` Reliquarist has a `related_terms` link to `term-0022`. That link is
an association, not approval of the draft definition. The dependency report
does not trace `related_terms` or prose mentions, so these links and mentions
need review when `story-0005` is considered for canon.

**Update, December 24, 2026:** The author retired `story-0005`, so it will not be
considered for canon. Both terms are still `draft`, and their only detailed source is
now a retired story. The working lore named above still supports the broad role and
the daily recitation. Whether to retire the two entries or rewrite them from the lore
alone is an open author decision.

**Settled, December 25, 2026:** The author approved both terms with narrowed definitions.
See the last section of this file.

## Atlas Map Decisions — 2026-10-29

**Author decision:** Accept the ten recommendations in
`docs/ATLAS_MAP_PLAN_2026_10_29.md` §9. The topology claims marked Approved in
`design/map/CARTOGRAPHIC_BRIEF.md` §4 are working canon. The map's geometry
(positions, sizes, angles, and shapes) is cartographic interpretation and
carries *P.A.* notes. Claims marked Proposed are not approved. A claim about a
speculative entity governs the map's author build only; it binds canon when
that entity is approved. No entity's tier or status changed.

`term-0033` Pull and `term-0034` Sleeve enter the lexicon as `draft`.

- **Pull** is defined as a count of drive engagements, not convertible to
  distance or duration. That fits every primary-canon use: three pulls in
  `story-0001`, two pulls in `story-0022`, and the pull-stamped chronology of
  `story-0013`.
- **Sleeve** rests on `story-0008` for its general sense (the outer sleeve as
  "a deep-orbit ring," and "the Lattice Gap's near sleeve") and on
  `story-0022` for the nine numbered sleeves.

Draft `story-0007` uses "third pull" as a time of day and needs revision
before promotion.

## Atlas Map Second-Pass Decisions — 2026-10-29

**Author decision:** Accept the twenty-one second-pass recommendations
(Q1–Q21) in `design/map/CARTOGRAPHIC_BRIEF.md` §2. These decisions remove the
brief's remaining inferences.

- The Lattice Gap touches the Drift's outer sleeve without cutting into any
  sleeve. This amends the first pass's "crossing."
- The inner relay is a facility in the Drift's inner sleeve, not a band.
- The outer sleeve holds exactly nine sleeves.
- The Core and the Drift touch.
- Drawn counts and all geometry are cartographic.

The approved arrangement now appears in prose as
`lore/COSMIC_REGIONS.md` §7, which leaves speculative entities out. Three
Speculative atlas entries Heavonly and Solace Hospice gained or corrected
`coordinates.region`. Skather-Ait pod received the same field after PR #45
approved it as primary canon; the value matches its primary source. No
density values were invented, and no primary-canon atlas entry gained map
topology.

Two draft revisions follow in a separate PR: `story-0003` loses the proper
name of its hospice, and `story-0007` changes "third pull," used as a time of
day, to "third watch."

## Entries Whose Source Story Is Retired — 2026-12-25

**Author decision:** Apply the recommendations in
[the review of all ten entries](../reviews/RETIRED_SOURCE_PROFILE_AND_TERM_REVIEW_2026_12_25.md).

- **`term-0023` Liturgy of the Hull** is working canon. Its one source is
  `lore/POLITIES_AND_FACTIONS.md`, and its definition says no more than that file does.
  What the liturgy costs, and whether a cleric's doubt weakens it, are open.
- **`term-0022` Continuity Cleric** is canonical, on the evidence of the primary faction file
  `factions/Archivist_Orders.md` and primary `story-0022`.
- **"The Tides"** is the title and an image. It is not a place. This settles map question Q13.
- **Ostra-Vael** (`loc-0002`) keeps its approved place on the map and stays speculative. Its
  `memory_density` of 0.30 is removed.
- **Ebbhaven** (`loc-0009`) is retired and off the map. Claim T26 is withdrawn, and Q17 is closed.
