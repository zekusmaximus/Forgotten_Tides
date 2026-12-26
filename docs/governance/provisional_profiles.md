# Provisional Profiles Awaiting Source or Claim Approval

The author reviewed the original seven profiles after PR #40. Draft-origin
profiles require source-story approval followed by a separate review of their
claims. The register below records current source status; story approval
alone does not approve a full profile. The entity schemas currently use
`metadata.status: speculative` for this state. This status keeps the profile
available to draft workflows without treating its claims as primary canon.

No active source story has profiles awaiting review. Ostra-Vael remains
provisional under the retired-source decision below.

## Profiles whose source story is retired

The author retired `story-0002`, `story-0005`, and `story-0006` on December 24, 2026, and
`story-0018` on December 25, 2026. Eight profiles and two draft terms had no other source.
[The review of all ten](../reviews/RETIRED_SOURCE_PROFILE_AND_TERM_REVIEW_2026_12_25.md) was approved
and applied on December 25, 2026. One entry is still provisional:

| Entry | Status | What it may be used for |
| --- | --- | --- |
| `loc-0002` Ostra-Vael | `speculative` | A station on a boundary of the Remnant Seas (`design/map/CARTOGRAPHIC_BRIEF.md`, T20). Nothing else about it is established. A new story may use it. |

The other nine are settled:

| Entries | Outcome |
| --- | --- |
| `char-0005` Kaelen; `char-0006` Vane; `char-0007` Kael Voss; `char-0023` Nim Wherry; `char-0039` Judith Stroud; `char-0040` Gil Keast; `loc-0009` Ebbhaven | Retired (`deprecated`). Do not cite them or build on them. |
| `term-0022` Continuity Cleric | Canonical, with a narrowed definition. |
| `term-0023` Liturgy of the Hull | Working canon, with a narrowed definition. |

Promoting a source story starts a separate review of its linked profiles. It
does not automatically approve every claim in those profiles. Retired
`story-0018` depended on `story-0007` and added later experiences for Lira;
nothing in it is established. Primary stories
`0013` and `0022` refer to Solace care, and existing lore establishes the
Remembrancers' hospice mission. Those references do not establish completed
visits to Solace Hospice or universal procedures at that station.

## Completed separate claim approvals — November 1, 2026

After source promotion, the author separately approved the three exact
scopes in the [story-0007 profile claim review](../reviews/STORY_0007_PROFILE_CLAIM_REVIEW_2026_11_01.md),
then authorized implementing A, B and C together in one PR. All three now
have `metadata.status: canonical` within those defined limits:

| Entry | Approved and implemented scope |
| --- | --- |
| Lira Voss, `char-0008` | Demonstrated Remembrancer role, local disputed consent assessment, signed accountability and scoped continuity guidance; no broader specialty or draft-0018 biography. |
| Maren Holt, `char-0009` | Permanent three-to-two anchor loss, surviving factual fragments and present flight non-clearance; missing pods and later inquiry remain open. |
| Solace Hospice, `loc-0010` | Witnessed station and local practice, with Q16/T18 placement labeled working topology. Existing geometry is retained and the approved entity is eligible for the public map build. No Hael arrival or draft-0018 facilities are established. |

The [story-0007 promotion record](../reviews/STORY_0007_CANON_PROMOTION_REVIEW_2026_10_30.md)
records source approval. The separate claim review's §§9–10 record editorial
approval and implementation; the profile status changes follow those author
decisions, rather than automatically following the story's promotion. The
`story-0003` hospice remains a separate, unnamed Remembrancer house.

## Completed separate claim approvals — December 22, 2026

After `story-0011` and `story-0019` were promoted, the author approved all four
choices in the
[claim review](../reviews/STORY_0011_0019_PROFILE_AND_TERM_CLAIM_REVIEW_2026_12_22.md).
Each entry is now canonical within the limits stated there:

| Entry | Approved and implemented scope |
| --- | --- |
| Oren Vale, `char-0015` | His census work, the refusal, the lost route and star, the release, and the unresolved order to guide the recovery. No species, career history, or later outcome. |
| Yaret Ivo-Senn, `char-0024` | The attribution of one family part, the registration, and its cost. The naming custom is limited to her line and pod. |
| Lineage Registration, `term-0035` | The Core records procedure as shown. Who runs the archive is not established. |
| Reliquary Chip, `term-0036` | The blank chip, its equipment, purposes, and permanent cost. Use in a drive is not established. |

## Completed separate claim approvals — December 23, 2026

After `story-0020` was promoted, the author approved all three choices in the
[claim review](../reviews/STORY_0020_PROFILE_CLAIM_REVIEW_2026_12_23.md). Each entry is
now canonical within the limits stated there:

| Entry | Approved and implemented scope |
| --- | --- |
| Toma Vey, `char-0025` | His work in Bay Twelve, the failed filing, the count, and the one answer he loses. His age, and what the local desk does next, are open. |
| Ansa Ruddock, `char-0032` | Her cold stores on Level Seven, the delivery she gives up, and the number she loses. No reconciliation with Toma is established. |
| Heavonly, `loc-0014` | The two names for the place and what the story shows of its lower decks, with Q16/T11 placement labeled working canon. The gateway claim, the `memory_density` of 0.82, and the novel's upper-level detail were removed. The approved entity is eligible for the public map build. |

After `story-0010` was promoted, the author approved both choices in the
[claim review](../reviews/STORY_0010_PROFILE_CLAIM_REVIEW_2026_12_23.md). Each profile is
now canonical within the limits stated there:

| Entry | Approved and implemented scope |
| --- | --- |
| Sera Dask, `char-0014` | Her work in Garrow's office, the ledger entry, the promise, and naming him to the crew. The review, her desk, and her apprenticeship are open. |
| Emmet Garrow, `char-0033` | The readings, the unsigned report, the order, and the account he gives once named. The east stair rests on his word. What the Consortium does to him is open. |

After `story-0014` was promoted, the author approved all four choices in the
[claim review](../reviews/STORY_0014_PROFILE_CLAIM_REVIEW_2026_12_24.md). The three profiles are
now canonical within the limits stated there. The fourth choice added a section to the
Heliodrome's file, which was already canonical:

| Entry | Approved and implemented scope |
| --- | --- |
| Mael Ivar, `char-0018` | His bulletins, the three false answers, his admission in the corridor, and the account he leaves uncorrected. His voice is not a power. His exact age, his father, and his career are open. |
| Hedda Brannic, `char-0034` | The recitation she plots, her trade with Mael, the market, and the account she files knowing better. Whether her plan would have worked, how she was chosen, and the old director are open. |
| Linnet Ivar, `char-0035` | Her forty years at Eleven, the answer she passed on, the blame she takes, and the ban. Where she lives now, and whether her neighbors learn the truth, are open. |
| Heliodrome, `loc-0001` | An added section on the lost east market, the forty lost sleeping rooms, the emptied Deck Three, and walls that take up sentences. Nothing earlier in the file changed. |

After `story-0016` was promoted, the author approved all five choices in the
[claim review](../reviews/STORY_0016_PROFILE_CLAIM_REVIEW_2026_12_24.md). The four profiles are
now canonical within the limits stated there. The fifth choice added two paragraphs to the
Heliodrome's file:

| Entry | Approved and implemented scope |
| --- | --- |
| Nessa Iral, `char-0020` | The hall she left off the cards, her attempts to hold it, what she asks of Pike, the cuff, and the new cards. Her age, how she came to the route office, and what the saying has cost her are open. |
| Agda Pike, `char-0036` | The frame, why she chose Danby, the shout, what she first told his sister, and what she has lost. She does not know what is tapping. What is done about the corner is open. |
| Wim Tolliver, `char-0037` | The signal he made up and no longer knows. Whether he ever tapped it in the hall, and whether he has lost anything else, are open. |
| Rafe Danby, `char-0038` | How he came to hold the frame, the door he said, and his last words. He is lost and not known to be dead. Whether he is what taps in the wall is open. |
| Heliodrome, `loc-0001` | Where Deck Three's people were moved, the lost hall on Deck Six, and how a crew holds a failing frame. Nothing earlier in the file changed. |

## Completed separate claim approvals — December 25, 2026

After `story-0003` was promoted, the author approved all six choices in the
[claim review](../reviews/STORY_0003_PROFILE_AND_TERM_CLAIM_REVIEW_2026_12_25.md). The four profiles
and the term are now canonical within the limits stated there. The sixth choice added one paragraph
to the Remembrancers' file, which was already canonical:

| Entry | Approved and implemented scope |
| --- | --- |
| Indre Lowry, `char-0041` | The refusal, her two reasons, taking the stone back, and taking the child in it for another Mira. Why the note stopped, what she says to Dorit, and whether she goes on working are open. |
| Mira Calvent, `char-0042` | The lost afternoon, the forty seconds that were cut, and her last night. Who cut them, when, and whether that made her ill are open. |
| Dorit Calvent, `char-0043` | What she sold and what she bought, and the word she sends for Indre by Nell. Whether she takes in whose memory it was is open. The dealer and the yard are not named, and are not to be placed at Halix without the author's decision. |
| Nell Tamm-Harrin, `char-0044` | Joan's voice, the line she left out, and putting the stone in Mira's hand. Her age and which clade her father came from are open. |
| Cut Note, `term-0037` | A trace of force. It does not show whose memory it was, and silence does not prove consent. What a cut stone does in the hand it came out of is open. |
| Remembrancers of Solace, `fact-0006` | A second, unnamed house, and the tuner's rule there. The rule is not established for the order. Nothing earlier in the file changed. |

## Completed separate claim approvals — December 26, 2026

Following approval of [The Doctrine of Empty Stars](../reviews/STORY_0009_STATUS_PROPOSAL_2026_12_26.md)
(`story-0009`), the author approved promotion of all twelve revised profiles.
The [claim review](../reviews/STORY_0009_PROFILE_CLAIM_REVIEW_2026_12_26.md)
records the evidence and limits of each primary-canon entry.

| Profiles | Scope |
| --- | --- |
| `char-0011–0013` Sael Orro, Ives Mar, Veyr Anik | Sael’s term ends at clearance. Ives signs two distinct restrictions. Veyr’s admission leaves the cell speakers unidentified. |
| `char-0045–0049` Tovan, Ilet, Aven Tor, Rin, Lio | The station party’s fate is open. Aven answers two delayed checks. Rin answers with uncertainty. The refusal belongs to the adult. |
| `loc-0012` Narthex of Low Mercy | Inside the Black Horizon, without a measured density. |
| `loc-0017–0019` Tern Gate, Vesper, Pell | Unplotted records under D10 and T45–T47. The station’s position, Vesper’s fate and Pell’s arrival remain open. |
