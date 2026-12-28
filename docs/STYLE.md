# STYLE.md — Narrative & Documentation Style Guide
**Scope:** Applies to all fiction and docs in this repo. Enforce via review.

## 0) North Star
Precise, restrained, consequence-driven prose that treats **memory as gravity** and **forgetting as entropy**. Avoid spectacle. Earn emotion through cost.

---

## 1) Narrative Voice & Tone (Fiction)
- **Voice:** What would this narrator notice first on a bad day at work? Who are they telling, and what
  would embarrass them to say out loud? Let their trade, temperament, and listener set the rhythm.
- **Mood:** A precise account can be funny, tender, angry, or elegiac. Let the cost survive the telling.
- **Distance:** Choose how close the reader is to the speaker. A speaker can miss what the reader sees.
  Keep track of what each can know.
- **Humor:** Welcome when it belongs to a character or a narrator and the cost stays real. A dry person inside a
  grave world is in register (stories 0020 and 0014). Do not make the cost itself the joke.
- **Tension:** Derives from tradeoffs—what must be spent to hold reality together.

### Do
- Read a paragraph aloud in another character's voice. Where would they interrupt, get more exact, or
  leave something out? Give the narrator that much latitude.
- Try a clipped line, a long sentence, or plain speech where each suits the speaker. The examples in
  section 14 are options.

### Don’t
- “The corridor was crazy and everyone panicked!!!”

---

## 2) Diction & Syntax
- Nouns > adjectives. Verbs that imply physics (“bind,” “shear,” “ravel,” “thicken,” “drift”).
- Let sentence length follow the speaker's attention. A careful excuse can take a whole breath.
- Fragments are emphasis, not a default rhythm. Section 15 sets the limits.
- Metaphors: physical and mechanical; avoid mystical vagueness.

---

## 3) Metaphysics Handling
- Treat memory like an **operational field**—observable, measurable, and costly.
- Never add new laws in fiction text. Use existing canon terms.
- When in doubt, **invoke known documents** (Memory Physics, Corridor Mechanics, Anchor Theory).

---

## 4) Exposition & World Info
- Show procedures and effects; avoid infodumps.
- When the physics matters, show what changes under a hand, a foot, or a familiar tool.
- If a reader needs a rule, give **one** clean sentence and move on.

---

## 5) Dialogue
- What does each speaker need from the other? A long answer can be a way of keeping someone at the door.
- Technical talk should be specific and understated (no techno-babble).
- Give a pause or gesture a job. Who has to wait for an answer? What do they do if it never comes?
- Anchor recitations, audits, and tuning are optional. Once we know a check, let routine answers go by
  quickly. Give space to the hesitation, skipped prompt, or refusal of help that changes the scene.

---

## 6) Pacing & Structure
- Enter late, exit early.  
- Scene spine: **Situation → Costed Action → Irreversible Change**.
- Each scene should alter either: anchor integrity, corridor stability, or relationship gravity.

---

## 7) Imagery & Sensory Rules
- Prefer tactile/kinetic cues: vibration, weight, pressure, misalignment.
- Avoid color catalogs. Use 1–2 concrete details to ground the set.

---

## 8) Technical Language
- Use canonical terms exactly as in `/data/lexicon/terms.yaml`.
- Keep units qualitative unless an existing doc defines a metric.
- Never invent pseudo-equations in prose. Equations live in mechanics docs only.

---

## 9) Formatting (Markdown)
- `#` H1 for document titles only (one per file). Sections use `##`/`###`.
- Hard-wrap at ~100 chars when practical; no trailing spaces.
- Link internal refs relatively: `../mechanics/ANCHOR_THEORY.md#2-types-of-anchors`.
- Code fences only for commands, configs, or quoted protocol text.
- Avoid inline HTML.

---

## 10) Capitalization & Terminology
- Proper nouns: **Heliodrome**, **Canticle Fleet**, **Archivist Orders**.
- Common mechanics lower-case unless a proper noun: **memory drive**, **corridor**, **eddy**.
- Do not create synonyms for canon terms (e.g., don’t call eddies “whorls”).

---

## 11) Numbers, Time, Measures
- Prefer qualitative time cues (“before first watch,” “post-run”) over clocks unless canon demands.
- A **pull** counts drive engagements on a run (“three pulls to reach them”). It is not a duration, so nothing
  happens “three pulls ago” (`term-0033` in `data/lexicon/terms.yaml`).
- **Cycle**, **watch**, and **bell** have no fixed length. If the plot turns on one, make its rough length
  inferable on the page and check it against every earlier use.
- Every date, age, count, and headcount in a story must reconcile. See the verification ledger in
  `agents/short_story_drafting_agent.md`, section 5.
- Distances: use AU / meters only if already in mechanics; else keep descriptive.

---

## 12) Prohibited Moves
- Restoring burned anchors (hard no).
- Deus ex machina that bypasses memory cost.
- A joke or banter that cancels a price the story has just charged. Humor is welcome (section 1); letting a
  character or the reader off the cost is not.
- “As you know” exposition.
- New factions or tech that exist only in the prose. Document them in the same PR through the Lore Update
  Matrix (`docs/PLAYBOOK_NEW_STORY.md`, Step 4); new metaphysical mechanics also need a Canon Note.
- An instrument that proves an inner state. A slate, stone, or cradle may record what was said or how a
  memory resonates. Unless a mechanics document establishes it, a device does not certify sincerity, consent,
  or truth.
- Repository language in the fiction: “faction file,” “summary line,” “canon,” tier names, IDs, or phrasing
  lifted from a profile's `summary` field.

---

## 13) Quick Tone Checklist (before PR)
- [ ] Cost is visible on-page.
- [ ] Where coherence changes, the reader can feel the physical consequence.
- [ ] No new metaphysics introduced.
- [ ] The voice belongs to the speaker. A repeated check changes what someone knows or does.
- [ ] Ending changes state (stakes, identity, or structure).
- [ ] Pattern limits in section 15 checked by counting, not by feel.
- [ ] Compared the story with recent work (section 16). Each returning image earns its place.

---

## 14) Micro Examples

These are illustrations. Use the point of view to decide whether the reader needs a count at all.

**A pilot doing the arithmetic**
> The ring cooled against her scalp. She counted the knots. Fifteen answered.

**A listener who knows the routine**
> He got as far as the name of his ship. His daughter put her coat back on.

What does the daughter expect to do now? If the scene has already answered that, the coat can carry the pause.

**Bad:**  
> The device activated and a lot of crazy stuff happened that can’t be explained here.

---

## 15) House Tics and Their Limits

The shipped stories overuse a small set of moves. Each works once. Repeated, they make different narrators sound
like one narrator. The counts behind this section are in
[the December 2026 repository review](REPOSITORY_REVIEW_2026_12_22.md#4-what-the-corpus-shows).

| Tic | Example | Limit |
|-----|---------|-------|
| Negation fragment | “Not raveling. Not collapse.” | One per scene. Never two in a row. |
| Negated definition | “That was not metaphor.” “It was not a triumph. It was not a tragedy.” | Once per story, or cut. |
| One-line paragraph as verdict | “That was the trouble.” “There it was.” | Two per scene. A scene should not end on one by default. |
| Closing aphorism | “Justice had mass.” | One in the whole story. If a line could be stitched on a sampler, cut it or give it to a character who would say it and be answered. |
| “The way a…” simile | “the way a chapel did” | Three per story. |
| Busy small gesture | “did the small closed thing professional faces did” | Name the gesture or cut it. |
| The institution as a person | “The Core liked refusals.” | One running personification per story. |
| Quoted doctrine | “Spend only what you can afford…” | Quote it only when this story changes what the line means. Six stories already use it. |

Dialogue has its own version: two people trading maxims. If both speakers in an exchange are quotable, rewrite one
of them to want something, misunderstand something, or change the subject.

To revise a negation, state what is there. “Not fear. Preparation.” becomes “He was getting ready,” or an action
that shows it.

---

## 16) Variety Across the Anthology

A story can pass every rule above and still be one the anthology already has. The most repeated shape is: a clerk,
auditor, or archivist finds a discrepancy; a tired, reasonable, unnamed superior asks them to leave it; they write
an accurate entry; they pay with one memory or their standing; the last image is the record, the bench, or sleep.

- Do not use that shape again unless the story breaks it on purpose and you can say how.
- Vary at least three of these against the five most recent stories: occupation, age or body, what is wanted, who
  opposes it, the act at the climax, the kind of cost, the final image.
- Let the reader see what the opposition controls. A neighbor with the only spare key can turn the story
  by keeping it in her pocket. What does she stand to lose if she hands it over?
- **Signing or filing.** What can someone else no longer do once the ink dries? In *The Doctrine of Empty
  Stars*, the captain signs across the ends of the lines. Command has no room to add another order.
  If the document only explains a decision, look for the moment someone acts on it.
- **Returning images.** Compare the two uses. Who handles the object, what does it mean to them, and what
  can they do with it now? A change of hands can turn a familiar image into a new choice.
- Before naming a character or place, search `characters/`, `atlas/`, and the manuscripts. Avoid new surnames in
  V, new names one letter from an existing name, and any name already used for something else.
