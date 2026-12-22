# Claim review: Oren Vale, Yaret Ivo-Senn, and two lexicon terms

**December 22, 2026. The author approved all four choices, and they are applied.**
Section 8 is the record. Sections 1 to 7 are the review as it stood before the decision,
so "current" there means the earlier text.

| Choice | Entry | Status at review | Recommendation |
|--------|-------|----------------|----------------|
| A | `char-0015` Oren Vale | speculative | Approve the rewritten profile in section 2 |
| B | `char-0024` Yaret Ivo-Senn | speculative | Approve the rewritten profile in section 3 |
| C | `term-0035` Lineage Registration | draft | Approve the narrowed definition in section 4 |
| D | `term-0036` Rendering Chip | draft | Approve, renamed Reliquary Chip, with the definition in section 5 |

None should be approved as it stands. Each choice is independent of the others.

## 1. Scope and method

Reviewed at `main` commit `72be8fa`. Both source stories are primary canon, so
[the source-first policy](../governance/source_first_approvals.md) now allows a
separate review of what each linked entry claims. Both stories and all four entries
were read in full. Every claim was checked against the locked prose first, then
against `mechanics/`, `lore/`, and the faction files.

| Key | Source |
|-----|--------|
| O | [The Quiet Census](../../stories/short_story/the_quiet_census/manuscript.md) |
| Y | [The Miniaturist's Name](../../stories/short_story/the_miniaturists_name/manuscript.md) |
| PO | [Oren Vale](../../characters/Oren_Vale.md) |
| PY | [Yaret Ivo-Senn](../../characters/Yaret_Ivo-Senn.md) |
| T | [Lexicon terms](../../data/lexicon/terms.yaml) |

**Approve** means the locked text supports the claim. **Reword** means part of it is
wrong, too broad, or out of date. **Cut** means nothing supports it.

## 2. Choice A: Oren Vale

The profile predates the revision of story-0011. Four claims have no support, and
the profile omits the way the story now ends.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Name and tags (PO:5-10) | O:137, 153, 246, 401 | Approve. |
| Short summary: "hides it from institutional claim" (PO:11) | O:533-535, 562 | Reword. He logs the release, and the Orders reply to it. "Pre-sentient memory shard" also states as fact what the story leaves open. |
| Long summary (PO:12) | O:174-185, 410, 460-496, 511-515, 562-565 | Reword. It reverses the order: he renders the memory first, then releases the shard. Only one of the four cups holds stellar material. The refusal, the chip, and the order to guide the recovery are missing. |
| "Species: Human (Mid-Gravity)" (PO:37) | None | **Cut.** The prose never gives his species or build. |
| Field researcher assigned to census work (PO:38) | O:137, 166, 252, 401 | Approve, limited to this story. |
| Suggestive evidence only (PO:39) | O:289, 351, 545-548 | Approve. |
| No longer remembers the route or the first star (PO:40) | O:463-465, 483-489, 585-586 | Approve. |
| Does not possess the shard (PO:41) | O:511-515 | Reword to include the chip and to date it to the story's close. |
| "coordinate-memory" (PO:43) | O:366-370 | Reword. The route was "held not in coordinates." |
| Keep the shard's origin uncertain (PO:44) | O:545-548 | Approve. |
| Relationship "may be strained"; no discipline established (PO:45) | O:562-565 | Reword. The Orders keep custody and order him to guide the recovery. |
| "The public record" is incomplete (PO:46) | O:541-543, 556-558 | Reword. This is his field report. The public index had not taken it up. |
| Opening paragraph (PO:58-62) | O:141-143, 203-207, 238-240 | Reword. His skill with memory types is shown. That the Orders "prefer not to make ceremonial" this work, and that he is not a pilot, are not. |
| Strengths (PO:68-71) | O:145-151, 252-254, 328, 387-416, 437-439 | Approve, reworded to what he does here. |
| "Carries guilt around omission and incomplete reporting" (PO:75) | Contradicted by O:541-543, 567-576 | **Cut.** He marks both cuts, logs the expenditure under his own name, and marks no dispute. |
| No access to the "childhood star lesson" (PO:76, 84-85) | O:483-487 | Reword. He loses the star and the route. He keeps the gallery, his mother's hand, and her sentence. |
| Preserves by refusing possession (PO:77-78) | O:545-548 | Approve as theme, not as a vulnerability. |
| "Stable personal identity" at the opening (PO:82-83) | None | **Cut.** The prose does not assess it. |
| Limited report; does not keep, sell, publish, or deliver the shard (PO:87-89) | O:533-543 | Approve. Add that the hull's log still gives the field. |
| "A hard reading of Archivist doctrine" (PO:93-95) | None in O. `lore/MEMORY_ECONOMY.md:109` points the other way: the Orders argue that memory belongs to culture | **Cut** the doctrine. Keep the theme, labelled as theme. |

### Proposed text

Replace both summaries:

```yaml
summary_50: Archivist Orders field researcher who releases an unclassified shard in the Remnant Seas and renders away his memory of the way back to it.
summary_200: "Oren Vale is an Archivist Orders field researcher with a census cell in the Remnant Seas. In story-0011 he assays a shard that may hold pre-sentient memory and logs it as unresolved. The entry draws a custody request from the Orders and a declaration of interest from the Mnemosyne Lattice Consortium. He refuses to transmit coordinates, renders the remembered route and the star it hangs from into a chip, and releases the shard and the chip together. His report keeps the question and marks what it leaves out. The Orders keep their custody claim and order him to guide the recovery, by a route he no longer remembers. He acknowledges the order, and its outcome is open."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Archivist Orders field researcher working a census of the Remnant Seas in story-0011
    - The shard in story-0011 remains suggestive evidence only, not proof of its origin or of a new governing law
    - At the close of story-0011, Oren no longer remembers the shard's recovery route or the first star his mother taught him to name
    - "He keeps the observation gallery, the warmth of his mother's hand, and her sentence: a map is only a promise to return carefully"
    - He released both the shard and the rendered chip into the scar field, and holds neither at the close of story-0011
    - The Orders retain custody and order him to hold position and guide a review cell; he acknowledges the order
  watchlist:
    - The route and the star should not be casually restored; the only rendered copy went into the scar field with the shard
    - Future references should preserve uncertainty around the shard's origin and avoid treating it as settled proof
    - The recovery attempt, any discipline, and what the Orders make of his logged expenditure are open
    - His report is incomplete by design and says so; the hull's log gives the field but not the pocket
    - No species, career history, or private feeling about the report is established
```

Replace the body:

```markdown
# Oren Vale

Archivist Orders field researcher  
Assignment: Remnant Seas census

Oren Vale counts and assays fragments aboard a survey hull in the Remnant Seas, where
numbers and labels loosen before anything else does. He can tell personal, civic, and
stellar memory apart under an assay plate, and he keeps the first rule of census work:
do not want.

## Cognitive Profile

### Strengths

- Patient census discipline in a low-coherence environment
- Refuses an institutional demand when the evidence is incomplete
- Distinguishes an accurate record from a usable one
- Trained in voluntary memory rendering and field assay

### Vulnerabilities

- Has lost the star he began every watch from, and cannot find another place to begin
- Keeps his mother's lesson without what it pointed to
- His own careful classification drew the claims he then had to refuse

## Story-0011 Status

Oren logs one shard as a candidate pre-sentient structure, provenance unresolved. The
entry alerts the Archivist Orders and the Mnemosyne Lattice Consortium. He refuses to
transmit coordinates. Because he could still find the shard's pocket himself, he renders
the route and the star it hangs from into a blank chip, then releases the shard and the
chip into the scar field.

His report keeps the question and removes the location. It marks both cuts, and he logs
the memory expenditure under his own name. The hull's log still gives the field. The
Consortium's claim light goes dark. The Orders retain custody and order him to guide the
recovery, and he acknowledges the order.

## Theme

Oren preserves something by declining to hold it. That is the meaning of one choice in
one story, not a statement of Archivist doctrine.
```

`cross_refs` and `references` need no change. He depends on the Orders and the
Consortium for the claims he answers, and on the Remnant Seas for the moving pocket.

**What approval would leave open:** his species, history, and training beyond this
story, and everything after the order.

## 3. Choice B: Yaret Ivo-Senn

Most of this profile holds. The problems are scope and omission: it makes one patent
several, and leaves out that the correction also helps the Consortium.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Name and tags (PY:5-10) | Y:129, 139, 240-242 | Approve. |
| Short summary: "Consortium patents" (PY:11) | Y:166-173, 716-720 | Reword. There is one patent. "Reclaim" is also too strong, because the inventors keep the rest of it (Y:722-723). |
| Long summary (PY:12) | Y:337-345, 438-452, 716-723, 747-748 | Reword. One patent again. "Culturally contaminated" is a verdict the story does not give. It omits the two remedies she turns down. |
| Miniaturist of the Ivo-Senn line (PY:37) | Y:139, 153-155, 642 | Approve. Add who taught her. |
| Corrects existing work; no new breakthrough (PY:38) | Y:152-155, 183-193 | Approve, limited to the resonance throat. |
| The line becomes durable, with physical weight (PY:39) | Y:680-698, 794-796, 854-855 | Approve. |
| Her cost is permanence, not "restored memory" (PY:40) | Y:657-664 | Reword to "lost memory." The plate reads her memory of the work, and nothing shows that she loses it. |
| "Contamination of Drift Clade impermanence" (PY:42) | Y:594, 627-630 | Reword. The custom shown belongs to her line and pod. |
| Registration is not a universal solution (PY:43) | Y:337-338, 402-405, 585-588 | Approve, with the clerk's actual list in place of "surveillance." |
| Her "Drift Clade relationship to names" (PY:44) | Y:240-245, 594, 627-630 | Reword, for the same reason as PY:42. |
| Do not name other relatives (PY:45) | Y:599-607 | Approve. Give the reason: she withholds the names on purpose. |
| "Engineer"; she "recognizes" the absorbed work (PY:54-58) | Y:139, 145-148, 181-193 | Reword. She is called a miniaturist. A courier from Halix had already warned her, and the third notch confirms it. |
| The correction "protects the work" (PY:60-63) | Y:436, 747-748 | Reword. It protects the credit. It also makes the patent harder to challenge. |
| The patent "can now cite" the line (PY:67-70) | Y:716-720, 585-588, 734-742 | Reword. It does cite it. The rest is supported. |

### Proposed text

Replace both summaries:

```yaml
summary_50: Drift Clade miniaturist who registers her family's line in Core records to correct a Consortium patent built on its work.
summary_200: "Yaret Ivo-Senn is a Drift Clade memory-drive miniaturist. In story-0019 she finds her family's resonance throat inside a Mnemosyne Lattice Consortium compact-drive patent credited to three Consortium inventors. The Core's archive offers a disputed note, or credit to her alone. She refuses both, registers the Ivo-Senn line instead, and consents to its permanence. The patent now cites the line as prior art. The inventors remain, the correction makes the patent harder to challenge on theft grounds, and a working name she could once have set down is fixed in Core systems."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Yaret is a Drift Clade memory-drive miniaturist of the Ivo-Senn line, taught by her mother, who was taught by Yaret's grandmother.
    - Story-0019 corrects attribution for one existing family part, the resonance throat; she does not create a new drive breakthrough.
    - Ivo-Senn is a working name. She had carried it for twelve years by story-0019, and carried the lighter half of her mother's pod-name in childhood.
    - The Ivo-Senn lineage becomes durable in Core records, giving recognition physical and cultural weight.
    - Her cost is institutional and cultural permanence, not corridor travel, anchor burn, zero-anchoring, or lost memory.
    - She refuses to name individual contributors, to be registered as sole inventor, and to discuss a settlement.
  watchlist:
    - "Keep recognition ambivalent: it credits appropriated work, and it fixes a name her pod treats as a promise with an exit."
    - Do not turn lineage registration into a universal solution; it depends on evidence the Core can weigh, leaves the patent in force, and opens the line to audit, summons, and procurement screening.
    - The naming custom shown belongs to the Ivo-Senn line and Yaret's pod. Do not apply it to all Drift Clades.
    - Avoid naming her mother, her grandmother, or other Ivo-Senn relatives; she withholds those names from the registry on purpose.
    - The claim office's approach, her pod's response, and any later use of the name are open.
```

Replace the body:

```markdown
# Yaret Ivo-Senn

Yaret Ivo-Senn is a Drift Clade memory-drive miniaturist trained in a family hand that
values compactness and one deliberate flaw. In *The Miniaturist's Name*, a warning from
a courier brings her to the Mnemosyne Lattice Core, where she finds her family's
resonance throat in a Consortium patent. The uneven third notch, copied and relabelled,
is the proof.

She refuses a disputed note, which would leave the patent's claim as it is. She refuses
to be named its inventor, because her grandmother made the first throat. She registers
the Ivo-Senn line instead. The record then credits the throat to the line, and the
Consortium keeps the rest of the package. The correction also makes the patent harder to
challenge on theft grounds.

## Post-Story Status

Yaret leaves the Core with the lineage entered in its records. Her badge, her travel
record, and the registry plate hold the full name, the patent gallery credits the line,
and the transit gate will not open to the short one. The Consortium can find the line
for licensing, audit, summons, procurement screening, and future disputes. A claim
office is expected to contact her about a settlement she has already declined.

At home, the old workshop bench now holds level. Children have begun touching it and
saying the line, and the adults have covered it while they decide whether to be grateful.
```

`cross_refs` and `references` need no change.

**Noted, not proposed:** story-0019's own summaries (Y:11-12) also say "patents." That
file is primary canon. The prose is right, and the plural misleads only in metadata.

## 4. Choice C: Lineage Registration

The current definition (T:415-424) was written during this review cycle, for the
story-0019 promotion. Three parts of it go further than the story does.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| "A Consortium procedure" | Y:391, 584-588 | Reword. The clerk calls these Core records, and speaks of the Consortium as a separate party. |
| "A family or working line" | Y:391, 584-585 | Reword to "technical lineage," the only kind shown. |
| Weighed "against an existing patent or record" | Y:393-394, 700 | Cut "or record." Only a patent is weighed. |
| Living bearer and spoken consent | Y:575, 644-651, 679-680 | Approve. |
| Credit, licensing, liability, and summons | Y:402-409, 585-587 | Approve. Add procurement exclusions and settlement offers. |
| Deprecated but not released | Y:419-431 | Approve. Add that it cannot be thinned. |
| Category: Mechanics | T:372-374 | Approve. Junior Seal, also an institutional procedure, uses it. |

### Proposed entry

```yaml
  - id: term-0035
    term: Lineage Registration
    definition: A records procedure of the Mnemosyne Lattice Core that binds a technical lineage's work samples, witness marks, repair consequences, and a living bearer's attestation into one claimant, so that its archive can weigh the line against a patent. If the line holds, attribution can be corrected without voiding the patent. The bearer must consent aloud to permanence. The registered name becomes durable and searchable, and can receive credit, licensing allocations, liability, procurement exclusions, summons, and settlement offers. It can be deprecated, but not released or thinned.
    category: Mechanics
    related_terms:
      - term-0005  # Coherence
      - term-0030  # Memory Density
    first_appearance: The Miniaturist's Name
    # Procedure and effects: stories/short_story/the_miniaturists_name/manuscript.md:391-431,575-588.
    # Bearer and consent: the same manuscript, lines 636-680.
    canonical_source: stories/short_story/the_miniaturists_name/manuscript.md
    status: canonical
```

**What approval would leave open:** who runs the archive, whether other kinds of line
can register, and whether a registration can fail.

## 5. Choice D: Rendering Chip

This definition (T:426-435) also dates from this review cycle. It is the weakest of the
four entries. The name is not in the story, two claims have no source, and it leaves out
the equipment that does the rendering.

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| The name "Rendering Chip" | O:437 | Reword to **Reliquary Chip**. The story says "blank reliquary chips" and never uses the current name. |
| "About the size of a tooth" | O:446 | Reword: "no larger than a tooth." |
| A trained person renders their own memory | O:437-439, 460-476 | Approve. Add the purposes the story gives (O:439-441). |
| "Low-mass" memories | O:492 | Cut as a limit. It describes the one chip Oren made. |
| "Without a tuner's bench" | None in O | **Cut.** This was a contrast with primary story-0021, not something story-0011 says. |
| Missing: the rendering plate and sensorium band | O:454-458, 476 | Add. The chip only receives the memory. |
| The memory leaves permanently | O:478-479, 483-489 | Approve. Story-0021 agrees about a rendered stone (`receipt_for_a_voice/manuscript.md:410-414`). |
| "Not a substitute for a tuned memory stone in a drive" | None | **Cut.** No source mentions a chip in a drive. |

### Proposed entry

```yaml
  - id: term-0036
    term: Reliquary Chip
    definition: A blank reliquary chip, no larger than a tooth, carried on Archivist Orders survey hulls for voluntary rendering. Used with a rendering plate and a sensorium band, it receives a personal memory that the donor consents to give up. The memory leaves the donor and does not come back. The Orders train field researchers to use one to steady a sample, pay a small coherence debt, or mark a death when no cleric can come.
    category: Technology
    related_terms:
      - term-0014  # Memory Stone
      - term-0016  # Personal Memory
    first_appearance: The Quiet Census
    # Chip, purposes, and training: stories/short_story/the_quiet_census/manuscript.md:437-446.
    # Equipment, consent, and loss: the same manuscript, lines 454-493.
    canonical_source: stories/short_story/the_quiet_census/manuscript.md
    status: canonical
```

**What approval would leave open:** whether a chip can feed a drive, how much it can
hold, and whether anyone outside the Orders uses one.

## 6. Dependencies

`npm run report:impact -- --id <id> --include-mentions` was run for all four entries,
and names and IDs were searched by hand across the repository.

- **Oren and Yaret:** the only dependent of each is its own primary story. No other
  story, profile, faction file, or map entry mentions either.
- **Both terms:** no dependents. No other story uses either concept, so narrowing them
  or renaming `term-0036` breaks nothing. Two planning and review documents use the
  current name. The live one is `docs/EDITORIAL_REVISION_PLAN.md`.
- **Governing files:** no proposed claim contradicts `mechanics/`, `lore/`, or the
  faction files. `lore/MEMORY_ECONOMY.md:63-64` describes ethical extraction as
  rendering "for corridor use." Oren's rendering serves another purpose, which adds a
  use and does not break the rule.

## 7. Author decisions

| Choice | If approved | If deferred |
|--------|-------------|-------------|
| A | Section 2 text; `metadata.status: canonical` | Stays speculative, with four unsupported claims in the file |
| B | Section 3 text; `metadata.status: canonical` | Stays speculative |
| C | Section 4 entry; `status: canonical` | Stays draft |
| D | Section 5 entry, renamed; `status: canonical` | Stays draft |

Approval makes an entry primary canon within its stated limits. It would also update
the provisional register and the editorial plan, and rebuild the generated files.

If Oren's species matters to a later story, the author can declare it now. It would
then rest on that decision and not on the prose.

## 8. Approval and implementation

On December 22, 2026, asked whether to apply the replacement text to all four entries
and mark them canonical, the author answered: **"Approve all four."**

| Choice | Applied |
|--------|---------|
| A | Section 2 summaries, `continuity` block, and body; `metadata.status: canonical` |
| B | Section 3 summaries, `continuity` block, and body; `metadata.status: canonical` |
| C | Section 4 entry; `status: canonical` |
| D | Section 5 entry, renamed Reliquary Chip; `status: canonical` |

- The text is as proposed. The body of Yaret's profile, and its copy in section 3, had
  two paragraphs rewrapped with no change of wording.
- In both profiles, only the summaries, `continuity`, body, status, and modified date
  changed. IDs, names, tags, `cross_refs`, `references`, and creation dates did not.
- Oren's species was not kept. It stays unestablished until the author decides it.
- `docs/governance/provisional_profiles.md` and `docs/EDITORIAL_REVISION_PLAN.md` now
  record the approvals.
- No manuscript, event, mechanics, lore, faction, or map file changed.

Approval covers the stated limits only. The open points listed at the end of each
section are still open.
