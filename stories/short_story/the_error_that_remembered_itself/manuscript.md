---
id: story-0010
schema_version: v1.0.0
contract_version: v1.0.0
type: story
title: The Error That Remembered Itself
story_type: short-story
status: canonical
canon_tier: primary_canon
retrieval_role: authoritative
summary_50: A junior Consortium auditor looks for the author of an unsigned drift report, and has to break her word to him to save it.
summary_200: "In the Mnemosyne Lattice Core, junior auditor Sera Dask receives an unsigned report of drift in an inner node. The audit system cannot hold it, except as evidence against her. She enters the seam in the maintenance ledger, loses her role, and learns that the report came from the senior auditor who trained her, Emmet Garrow. She promises not to say so. When he brings an order to seal the seam, her entry has already lost her name, and a worker's fingers go into the wall. Sera names Garrow in front of the crew. He gives his readings, the tier is cleared, and the two are left to watch the seam together without his speaking to her."
cross_refs:
  characters:
    - char-0014
    - char-0033
  locations:
    - loc-0005
  factions:
    - fact-0003
  mechanics:
    - mech-0001
  stories: []
references:
  characters:
    - char-0014
  locations:
    - loc-0005
  factions:
    - fact-0003
  mechanics:
    - mech-0001
  stories: []
timeline:
  setting: Mnemosyne Lattice Core, in a Consortium audit office, a maintenance archive, and a service passage beside an inner node
  duration: One day and the following morning, after six nights of unsigned readings
  chronology:
    - event: Emmet Garrow, the senior auditor, finds an inner node seam lying wrong and takes the first of six nightly captures.
      timestamp: T0-6 nights
    - event: Sera Dask opens an unsigned drift report that the audit system erases, and Garrow opens a variance under her name.
      timestamp: T0
    - event: The report comes back inside Sera's personnel record as evidence of her error. She finds the seam on tier nineteen.
      timestamp: T0+same day
    - event: Sera enters the seam in the maintenance ledger as its first observer, loses her role, and works out who filed the report.
      timestamp: T0+seventh bell
    - event: Garrow admits it and tells her why he will not sign, and Sera promises to say nothing.
      timestamp: T0+next morning
    - event: Garrow brings an order to seal the seam. A worker's fingers go into the wall, and Sera names Garrow in front of the crew.
      timestamp: T0+next morning, before second bell
    - event: The tier is cleared, the drift spreads, and Garrow and Sera are left to watch it together.
      timestamp: T0+next morning, after second bell
events:
  - id: event-story-0010-001
    timestamp: T0-6 nights
    summary: On his way home, Emmet Garrow sees from behind a pipe that an inner node seam on tier nineteen lies wrong. He looks again, finds it right, and takes the first of six nightly captures.
    canon_tier: primary_canon
    source: stories/short_story/the_error_that_remembered_itself/manuscript.md
    involved_entities:
      - story-0010
      - char-0033
      - loc-0005
      - fact-0003
      - mech-0001
    causal_note: "By his own rule there is nothing to write down, so he reports nothing until the sixth night, when the seam will not go back."
  - id: event-story-0010-002
    timestamp: T0
    summary: Sera Dask receives an unsigned report of drift in a Core inner node. The audit system erases it, and the senior auditor opens a variance under her name.
    canon_tier: primary_canon
    source: stories/short_story/the_error_that_remembered_itself/manuscript.md
    involved_entities:
      - story-0010
      - char-0014
      - char-0033
      - loc-0005
      - fact-0003
      - mech-0001
    causal_note: "The senior auditor filed the report himself, without his name, after six nights at the seam."
  - id: event-story-0010-003
    timestamp: T0+same day
    summary: The six captures return inside Sera's personnel record as evidence of her error. She finds the seam and sees that it lies two ways at once.
    canon_tier: primary_canon
    source: stories/short_story/the_error_that_remembered_itself/manuscript.md
    involved_entities:
      - story-0010
      - char-0014
      - char-0033
      - loc-0005
      - fact-0003
    causal_note: "Garrow put them there, because it was the only place that would keep them."
  - id: event-story-0010-004
    timestamp: T0+seventh bell
    summary: Sera enters the seam in the maintenance ledger as its first observer and loses her role. She recognizes pipe lagging on her jacket as the mark she saw on Garrow's.
    canon_tier: primary_canon
    source: stories/short_story/the_error_that_remembered_itself/manuscript.md
    involved_entities:
      - story-0010
      - char-0014
      - char-0033
      - loc-0005
      - fact-0003
    causal_note: "The entry sends an inspection crew down at first bell, and it tells her who wrote the report."
  - id: event-story-0010-005
    timestamp: T0+next morning
    summary: Suspended and shut out, Sera confronts Emmet Garrow, who admits that he wrote the report. She promises not to say so. Her name drops out of her own ledger entry.
    canon_tier: primary_canon
    source: stories/short_story/the_error_that_remembered_itself/manuscript.md
    involved_entities:
      - story-0010
      - char-0014
      - char-0033
      - loc-0005
      - fact-0003
    causal_note: "Without a name the entry cannot stand against the assurance office's order to seal the seam."
  - id: event-story-0010-006
    timestamp: T0+next morning, before second bell
    summary: While the seam is being sealed, a worker's fingers go into the wall. Garrow sees it and says nothing. Sera tells the crew that he took the first reading, and he gives all seven nights.
    canon_tier: primary_canon
    source: stories/short_story/the_error_that_remembered_itself/manuscript.md
    involved_entities:
      - story-0010
      - char-0014
      - char-0033
      - loc-0005
      - mech-0001
    causal_note: "Sera's warning stops the sealing. The readings under Garrow's name are what get the tier cleared."
  - id: event-story-0010-007
    timestamp: T0+next morning, after second bell
    summary: Tier nineteen is cleared while the drift spreads from three seams to six. Garrow and Sera are set to watch it until the node engineers come, and he does not speak to her.
    canon_tier: primary_canon
    source: stories/short_story/the_error_that_remembered_itself/manuscript.md
    involved_entities:
      - story-0010
      - char-0014
      - char-0033
      - loc-0005
      - mech-0001
    causal_note: "Whether telling people made the drift worse is left open. So is what the Consortium does next."
themes:
  - institutional-burden
  - conceptual-fragility
  - memory-preservation
  - identity-erosion
  - duty-vs-faith
continuity_notes:
  - "Introduces no new mechanics. The order of failure (meaning, orientation, material) and the hold that personal, institutional, and shared memory have on a structure follow mechanics/MEMORY_PHYSICS.md sections 1.1, 2.1, and 5, and section 8.3 of the story bible."
  - "Garrow's belief that public doubt weakens a structure is his own reading of cultural reinforcement. The crew lead questions it, and the story does not settle it."
  - "The worker's glove is turned by lost orientation. The hand is unharmed."
  - "No Memory Corridor traversal, anchor burn, zero-anchoring, or anchor restoration occurs. Sera loses her standing and Garrow's trust, not memories."
  - "Respects the Consortium's concealment of node drift (atlas/Mnemosyne_Lattice_Core.md and factions/Mnemosyne_Lattice_Consortium.md). The copyists are told only that it is maintenance. Four workers, Sera, and Garrow know more, and the cause of the drift stays unknown."
metadata:
  status: canonical
  word_count: 4689
  author: AI Generated
  created: '2026-07-07T00:00:00.000Z'
  modified: '2026-12-24T00:00:00.000Z'
tags:
  - mnemosyne-lattice-consortium
  - mnemosyne-lattice-core
  - audit
  - maintenance-ledger
  - institutional-memory
---

# The Error That Remembered Itself

## I. Permitted Values

The report arrived with no author.

That was the first error.

In the Mnemosyne Lattice Core, every record had weight and provenance. A maintenance
receipt carried the thumbprint of the clerk who signed it, the bench temperature of the
archive that stored it, the registry oath under which it had been accepted. Even weather
notices from the public terraces had a chain of custody. The Consortium made records so
dense that the architecture leaned on them.

Sera Dask had been trained to admire this. She still did, most mornings.

Her audit desk sat on the forty-third tier of a building that had never, in its public
history, lost a wall to drift. The window beside her showed three intersecting corridors
under glass, bright with commuter traffic and memory-mass. Pilots joked that routes in
the Core were so stable you could navigate blind. Sera had never heard a pilot say it
inside an audit office.

She opened the queue at first bell. It held twelve routine variance notices, four
procurement inconsistencies, and one flagged appeal from a private drive-owner accused
of rogue corridor work. It also held a report with no author, no issuing suboffice, and
a title that made the desk lose a degree of warmth under her wrists.

INNER NODE SERVICE SEAM: RECURRING ORIENTATION ERROR.

She read it twice. The second time, the words had thinned. The characters were still
black and the glass was still glass, but the sentence had become easier for the eye to
leave.

She tapped it open.

The file held six captures from a service passage on tier nineteen, one a night for six
nights, all taken after last bell. Each showed the same stretch of the inner node's
housing, where the panels were lapped like boards, every panel lying over the one to its
right. In the first capture, that was how they lay. In the second, the right panel lay
over the left. In the third, each of them lay over the other. In the fourth, neither had
enough edge to cast a shadow. In the fifth, the next seam along had started.

In the sixth, someone had put two gloved fingertips on the lip of the panel, as if to
hold it still.

The harmonizer readings underneath were clean in every ordinary field: no sabotage, no
drive residue, no known external forgetting pressure. The service crews had signed the
last inspection. Everything in the report said that the Core had done the one thing it
was built never to do. It had forgotten how one panel rested on another.

Sera's training supplied the permitted values. Sensor contamination. Improper repair.
Unauthorized alteration. Clerical duplication.

There was no field for drift. The public stability assurance said a core node could not
have any.

She moved the report into manual review, and the queue blinked. For an instant the
report stayed where she had put it. Then its title was a line of empty gray, and then
the line closed. The desk warmed again under her wrists.

The audit log showed no deletion, no transfer, and no file. She opened a local note and
typed: *Report received first bell. Inner node service seam, tier nineteen. Possible
drift.*

The last word would not stay. It softened while she was looking at it, and came back as
*calibration artifact*.

Sera knew better than to argue with a responsive desk. She got up.

The audit office held sixty desks, in three exact arcs around the central registry
column. Nobody looked round when she left her chair. Looking made a colleague heavier in
the room, and it was not done without need.

The column was black glass inlaid with fine threads of archived civic memory, millions
of routine certifications pressed into one vertical mass. At close range it hummed
against her teeth.

"Recall arrivals, first bell," she said. "Inner node."

NO ARRIVALS.

She put her palm flat against the glass. It was warm with hires, oaths, inspections, and
procurements, and for a few minutes that morning it had also held six pictures of a
wall.

At the far end of the office, the senior auditor's door opened. He did not call her
name. The registry column dimmed, and every desk in the office continued its work with
slightly more attention than before.

Sera crossed the arcs.

His name was on the door. In three years she had not heard anyone on the tier say it.
Inside were a desk, two chairs, and a framed copy of the public stability assurance,
printed on real fiber, because real fiber carried better than glass. He must have been
handling it. There was a smudge of white on the left shoulder of his jacket, and she had
never before seen anything on his jacket.

"You requested impossible data," he said. His voice was mild.

"A report entered my queue," Sera said. "Then it disappeared."

"Then no report entered your queue."

"I saw it."

"I believe you saw something." He folded his hands. "You have four permitted values.
Assign one of them to whatever you saw, and it becomes a work order, and somebody goes
and looks. Which one would you like?"

"None of them is true."

"That is not one of the values."

She had admired this man for three years. He had taught her the difference between
skepticism and vanity: skepticism tested evidence, and vanity insisted that the evidence
become interesting. He had taught all sixty of them to look at a doubtful thing, look
away, count down from ten, look again, and write down only what was there both times.
She tried to sound like someone he had taught.

"The seam has two orientations under clean harmonizer readings," she said. "That's node
drift."

"Core nodes do not drift."

"Then there is a false report in a Core queue, and it should be looked into."

"There is nothing to look into. There is no author."

"It had six captures. That was a sensor record."

"No." He touched his desk, and a blank form opened in the air between them. "This is a
junior auditor with a failed local note."

The form filled itself.

AUDITOR VARIANCE: SERA DASK.

She felt the words settle, with more weight than the report had been allowed.

"You are not being disciplined," he said. "You are being protected from a category
error."

"Mine or the Core's?"

He looked at her for long enough that she thought he was going to answer.

"You have a full queue," he said.

She went back to it. That was the second error, and this one had an author.

## II. Clean Hands

By second bell, Sera had assigned sensor contamination to three variance notices and
improper repair to a lift complaint in the south archive.

At third bell, the report came back. It was in her personnel record, beneath the
variance form.

SUPPLEMENTAL REVIEW MATERIAL ATTACHED. REPORTED BY: S. DASK.

She opened the attachment. All six captures were there, preserved as evidence of her
possible error. Beneath the last one was a line of commentary.

AUDITOR PERCEPTION MAY HAVE STABILIZED A TRANSIENT ARTIFACT BY REPEATED RECALL. GLOVE IN
CAPTURE SIX IS AUDIT ISSUE. AUDITOR DASK HOLDS AUDIT ISSUE.

The institution had found a way to blame her for remembering.

Then she went back to the sixth capture and enlarged it. The fingertips were gray, and
smooth all the way round, to be kind to old fiber. Service crews wore brown, with a
rubber grip across the palm.

So it was one of them. She looked round at the others, which was not done. Fifty-nine
heads were bent over fifty-nine desks. One of those people had gone down to nineteen on
six nights running, and stood in front of that wall, and come to work in the morning and
said nothing. She was surprised by how much better it made her feel. She had no great
wish to report them. She wanted to sit down across a table from somebody and say, *You
saw it too.*

She tried to copy the captures, and they vanished before the copy finished. In the
personnel file they were still there. So she took a sheet of fiber from the emergency
drawer and began to draw. The first capture went easily. The second did not. Her stylus
dragged where the edge should have been, and she had to keep stopping to work out where
she was supposed to be looking from. It was somewhere low, and a long way to the left,
with the access rail slanting across the top of everything. All six had been taken from
the same place.

Her desk chimed. The senior auditor had sent one sentence.

*Clean hands make clean records.*

Sera folded the drawing into her jacket and left the office by the service stair.

The public lifts were faster. The stair was older, and on each landing a panel displayed
the maintenance ledger for that tier. Most people never looked at them. Sera had read
them as an apprentice, when she believed that the dignity of the Consortium lived in its
dullest records.

*Filter changed. Rail tightened. Seal replaced. Recitation speaker retuned. Panel lip
corrected after minor orientation variance.*

She stopped.

The entry was six years old. Tier thirty-one, east passage. A worker had found a panel
sitting wrong, and made it sit right, and written that down, and nothing had come along
afterward to change the words. The building needed its workers to know where to put
their hands, and so it had let them say.

The lower she went, the heavier the Core felt. The lower tiers carried archives, civic
records, redundant histories, cold copies of corridor law. Pressure gathered in her
ears, and her knees began to notice the stairs.

On nineteen, her badge opened the first door and hesitated at the second.

"Audit variance follow-up," she said.

The door thought it over and let her in. She asked it who else had been through that
week. It said that nobody had.

The service passage was narrow and badly lit, and it smelled of hot dust and old
sealant. A lagged pipe ran along the left-hand wall. At the far end the floor made a
shallow turn around the inner node housing, and there were the panels, every one of them
lying flat, each over the next.

Where the pipe turned down into the floor, there was a gap between it and the housing.
Sera took out the drawing. She got down into the gap with her left shoulder jammed
against the lagging, and put her head where the drawing said.

The left edge lay over the right.

She blinked, and the right lay over the left.

She looked away, counted down from ten, and looked again, and both of them cast shadows.
By the senior auditor's rule, there was nothing here to write down. Nothing had been
there both times.

She put two fingers on the lip, where the gray glove had been. Her eyes told her that
the left panel was uppermost. Her fingers told her that it was the right. In a memory
problem, meaning went first, and then orientation, and the material itself last of all.
She thought about that with her hand on the metal.

Behind her, the second door opened.

The senior auditor stood in it with his hands at his sides. He had not so much as
glanced at the housing. He was looking at Sera, down in the gap, with her shoulder
against the pipe.

"You should not be here," he said.

"One of ours took those captures. There's an audit glove in the last one."

"The file says that it is yours."

"It isn't. I'm going to find out whose it is."

"And then?"

"Ask them to come and stand here with me."

He seemed to give this some thought. "They may have had a reason for leaving their name
off."

"Then they can tell me what it was."

"Be careful, Sera," he said. He had always called her *Auditor*. "There is a form open
with your name on it. It will take whatever you give it."

The door closed behind him. She listened to his steps go away, and up, and up, and it
was some time before it struck her that he had not come by the lift either.

## III. The Ledger

The maintenance archive occupied a windowless floor beneath the public registry, drawer
after drawer of fiber backups under a low ceiling. Nobody gave tours of it. Sera loved
it more than the vaults. A thousand clerks and service workers had written down what
they touched, in phrases plain enough to bear weight.

She went in at seventh bell. The archive clerk scanned her badge and gave her a stylus.

"Inspection addition," Sera said. "Tier nineteen."

"You'll want the manual duplicate, for anything near a node."

"I know."

"Most auditors don't." He gave her the packet.

For twenty minutes she wrote nothing. If she wrote *drift*, the ledger would correct
her. If she wrote too little, a crew would come and tighten the panel. She needed a
record dull enough to survive and exact enough to matter.

*Tier nineteen, inner node service seam, panel group four. Repeated wrong-side
presentation under clean harmonizer readings. Corrective action not yet performed.
Maintain panel in observed state until second inspection. Do not sand, seal, replace, or
recite over the seam before second inspection.*

It accused nobody. It told people where to keep their hands.

The packet had one more field. FIRST OBSERVED BY.

Sera thought of the gray glove. She could have left the line blank for its owner, but an
entry that nobody had seen was only a complaint, and complaints went to the bottom of
the drawer. She wrote her own name. When she found them, they could come and correct it
together.

The packet gave itself a ledger number, and then two more, for the copies. INSPECTION
CREW ASSIGNED, FIRST BELL. For a moment the room was heavier by a fraction, behind the
breastbone, as a record took its place among the others.

Then her badge chimed, gently enough to be mistaken for courtesy.

CLEARANCE REVIEW INITIATED. PERSONNEL RECORD LOCKED.

The clerk came to collect the packet. "Auditor," he said, and glanced at his display,
and stopped. Sera could read it from where she sat. It said EXTERNAL SUBMITTER.

"Submitter," he said instead. It embarrassed him, and he looked for something else to
say. "You've got lagging on you."

"What?"

He touched his own left shoulder. She looked down at hers. There was a smudge of white
on it, as long as a finger.

"That's nineteen," the clerk said. "Anybody who gets in behind that pipe comes out with
it. You can brush at it all you like. You have to let it wear off."

Sera took the drawing out of her jacket. It was real fiber, and it had been in and out
of there since third bell. It had not left a mark on the cloth.

She thought of a frame on a wall, and of a mild voice telling her that there was no
author. She had told him that a report had come. She had not told him that it came
without a name.

## IV. Disciplinary Morning

At first bell, the reader at the audit office door warmed, searched, and cooled.

NO ASSIGNED ROLE.

Through the glass she could see the three arcs. Her chair was gone, and so was the gap
where it had been. The other desks had each moved over by a few centimeters. What hurt
was that it looked better.

The senior auditor came out to her. He was wearing a different jacket.

"Your access is suspended pending a reliability review," he said.

"It doesn't come out," said Sera. "You have to let it wear off."

He looked at her shoulder. Then he walked a little way along the hall, out of sight of
the glass, and she went with him.

"Six nights," she said.

"Seven. I went down again last night." He spoke as if he were reading from somebody
else's file. "I look in on the passages, going home. The first night, I had dropped a
stylus behind the pipe, and from down there it was wrong. I looked away and counted, and
when I looked again there was nothing the matter with it. I took the capture to show
myself that there was nothing the matter with it. After that it would go back if I put
my hand on it. On the sixth night it did not go back."

"So you sent it to me."

"I sent it to the queue."

"It's my queue."

"Yes," he said. "You had four values. Any one of them would have sent a crew down there,
and nobody would have had to say why. I thought that you would pick one."

"You taught me not to."

"I know I did."

"And then you put it in my file."

"It had gone out of everywhere else I put it," he said. "It has stayed there."

For a whole day she had wanted somebody to tell her that they had seen it too. She had
thought it would feel like company.

"There's a crew down there now," she said. "Go and tell them what you've told me. You
needn't tell anyone else."

"When I was an apprentice, somebody put up a notice on the east stair to say that it was
unsafe. They had the wrong stair. There was nothing wrong with it at all. But nine
thousand people used it every day, and for a month nine thousand people went down it
holding on to the rail." He was watching the commuters cross, under the glass at the far
end of the hall. "Then a landing let go."

"Was there anyone on it?"

"Two. I held the tape when it was measured."

Sera did not say anything.

"This place stands up because everyone in it is certain that it does," he said. "If I
tell four people, it will be four hundred by tonight, and after that I would not use the
stairs. Assurance has sent me an order to close the seam and sign it off. People will
hear that it has been mended. That is worth more than you think."

"And behind the seal?"

"I'll be there. Every night, as I have been." He turned round to her. "The review will
take a month. It will find for you, I can see to that, and you will have your desk.
Leave the rest with me."

She thought of the arcs opening again, each desk moving over by a few centimeters. She
was ashamed of how quickly she had thought of it.

"You won't say that it was me," he said.

"No," said Sera.

He let out his breath. She had never seen him look tired before.

"Go home, Sera," he said, quite kindly.

The door had forgotten her, and so had the registry, and since seventh bell nobody had
called her anything but *submitter*. As far as she could tell, his was the last mouth in
the building where her name still worked.

## V. Work Order

She did mean to go home. The lifts wanted a role before they would take her, so she went
down as she had come up, by the stair, which had never asked anybody for anything.

On the nineteenth landing, she stopped to look at her entry.

It was there, word for word. *Do not sand, seal, replace, or recite.* Under it was FIRST
OBSERVED BY, and her name. While she stood there, her name became a line of empty gray,
and then the line closed.

She could hear voices. The first door was propped open with a crate, and so was the
second.

There were four of them inside: a gray-haired crew lead, two fitters, and a boy with a
roll of sealant.

"It's flat," the boy was saying. "There's nothing wrong with it."

"You have to get in behind the pipe," said Sera.

They all looked at her. The crew lead looked at the gap, and then at the white on Sera's
shoulder. She got down into it with a grunt, and put her head back, and was quiet for a
time.

"They're both on top," she said. She looked away, and back. "Still are."

"Yes."

"Who are you?"

"I wrote the entry."

"Nobody wrote the entry." The lead held up her reader to show the empty line. Sera told
her the name that ought to be there. The lead tried it, twice, and shook her head. "It
won't take you. Is there anything else? Pictures?"

"In my file. It's locked."

"Course it is." The lead climbed out, brushing at her shoulder. "Here's my trouble. If
it's always been like that, it's a bad fit. I seal it and I hang a tag on it. If it's
getting worse, I clear the tier and I get the node people out of bed, and they'll want
to know who says so. How long has it been doing it?"

Sera had an answer to that. She had also given her word.

"There are six nights of pictures," she said. "It gets worse. I saw it myself
yesterday."

"Who took them?"

Sera did not answer.

"Then they're nobody's," said the lead. "I can't get people out of bed on nobody's
pictures. One look isn't worse. One look's just a look."

There were steps on the stair. The senior auditor came in past the crates with a sheet
of fiber in his hand. He did not look at Sera.

"From the assurance office," he told the crew lead. "It is an old fault, a bad fit from
the last refit. Close it and sign it off, please, and thank you for your trouble."

He had come the whole length of the passage while he was talking. He held the sheet out
to the lead, and while she was taking it, as another man might glance at a clock, he
bent, put his left shoulder to the pipe, and looked at the seam.

He straightened up. There was white on the new jacket.

"From the refit," said the lead, running her reader down it.

"Yes."

"And it doesn't move."

"No."

It was a good order, on real fiber, with a name at the bottom that had thirty years
behind it. Sera could feel the weight of it from where she stood. The lead nodded to the
boy. He peeled the backing off the strip, set one end against the housing, and began to
smooth it along with the flat of his hand.

He was watching the strip. He had stopped to press it down where it crossed the lip, and
his last two fingers had gone in under the edge of the panel. The panel was lying flat
against the next one, and there was no room under there for fingers.

Sera looked at the senior auditor. He had seen it. His hand, at his side, had closed. If
nobody noticed, the boy might draw his fingers out again as easily as they had gone in.
She could see him thinking it, because she had just thought it herself.

He would say something. She looked away and gave him ten. She counted it properly, all
the way down, and it was a long time to leave somebody's hand in a wall. Then she looked
again. The boy's fingers were still in there, and the senior auditor had not said a
word.

It had been there both times.

"Stop," said Sera. "Take your hand out. Slowly."

The boy looked down. He drew his hand out and held it up in front of him, and it was all
there. He bent the fingers, and they bent. But the rubber grip that ran across the palm
of his glove stopped at the middle finger. On the last two, it was on the back.

"That was the right way round," he said, "when I put it on."

The strip hung from the housing by one end.

"You said it didn't move," the lead said to the senior auditor.

"An old fault can still be—"

"Will somebody tell me how long it's been doing that?"

He looked at Sera then, for the first time since he had come in, and moved his head very
slightly from side to side. He was asking her.

"Seven nights," said Sera. She had never said his name aloud before. "Emmet Garrow took
the first reading. He's taken one every night since."

The lead looked at the bottom of the order, where it was written.

"Auditor Dask is under review," said the senior auditor, "for exactly this kind of—"

"She had to show me where to stand," said the lead. "You walked straight to it."

His hand went up to his shoulder. He did not look at what was there.

"You said you wouldn't," he said to Sera.

He said it quietly. She did not think he knew that he had said it in front of anyone.

"I know I did," said Sera.

"Which side was up?" said the lead. "First night."

"The right," said Garrow. "Then the left, when I looked again."

After that he gave it to her as he would have wanted it from any of the sixty: the
night, the reading, the extent. It had been one seam for the first four nights, two for
the fifth and sixth, and last night three. The lead put it in her reader under his name,
and the reader took it at once. It still had the order open as well. Sera watched it
trying to settle which of them ought to lie over the other, the order or the reading,
with the same name on both.

The lead folded up the order and pushed it in behind the pipe. "Clear the tier," she
told the fitters.

It took them until second bell. There were two hundred copyists on nineteen, and they
went up the stair in twos and threes, asking what was wrong, and the boy, who had taken
off both his gloves, held the door for them and said, "Maintenance." It satisfied most
of them. By the time the last one was out, the trouble had got as far as the sixth seam.

"That is what comes of telling people," Garrow said to the lead.

"Could be," she said. "Or it was coming anyway." She did not sound certain, and she had
moved her crew back to the door. "Node people say fourth bell. Till then I want somebody
on it who knew it when it was right. They move my lot round every quarter. How long have
you been using that stair?"

"Thirty years."

"Then it'll mind you better than it'll mind me." She gave him the reader. "You call what
you see, every count of ten, and she checks you. I don't care what you think of each
other."

There was still only the one place to see it from, and it was a tight fit for one. They
got down into it together, he against the pipe and she against him. His badge chimed
once, gently. He did not look at it. Her own name had taken a night to go out of the
record. His had thirty years behind it, and might last until fourth bell.

"Both," he told the reader.

"Both," said Sera.

CONFIRMED BY, it said, and waited.

It had not taken Sera's name from the crew lead. It might have taken it from him. She
waited too. He had said it that morning without being asked.

"Confirmed," said Garrow, to the reader, and left it at that.

He had put her name in a file once already, and it was possible that he was being
careful with it. She could have asked him, if he had been speaking to her.

They looked away from the seam, he to the left and she to the right, and counted ten.

---

**END**
