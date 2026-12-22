---
id: story-0020
schema_version: v1.0.0
contract_version: v1.0.0
type: story
title: The Inventory of Absence
story_type: short-story
status: canonical
canon_tier: primary_canon
retrieval_role: authoritative
summary_50: A Heavonly freight auditor stops the morning's freight until custody will say aloud how many containers its manifest calls no cargo.
summary_200: "On Heavonly's lower decks, freight auditor Toma Vey receives seventeen sealed containers on a manifest that insists there is no cargo. The lot makes the bay lose its number, the system lose the count, and the people keeping the count lose numbers of their own. Filing it under his own name only hands compliance the receipt it wanted. Toma leaves the wheels chocked, at the price of a level's breakfast, until a custody captain counts the containers aloud. Her count stalls after eleven, and supplying the next number costs him the answer he once gave his aunt."
cross_refs:
  characters:
    - char-0025
    - char-0032
  locations:
    - loc-0014
  factions:
    - fact-0002
    - fact-0003
  mechanics:
    - mech-0001
  stories: []
references:
  characters:
    - char-0025
  locations:
    - loc-0014
  factions:
    - fact-0003
  mechanics:
    - mech-0001
  stories: []
timeline:
  setting: Heavonly's lower decks, in the intake bay between the freight hall and the east lifts
  duration: One night, from last bell to the morning after first bell
  chronology:
    - event: Toma Vey receives seventeen sealed containers in Bay Twelve on a manifest that says there is no cargo, and the count begins to fall.
      timestamp: T0
    - event: Toma files the lot as his own property, and compliance takes the filing as the receipt it wanted.
      timestamp: T0+same evening
    - event: Toma keeps the wheels chocked, the people counting begin to lose numbers of their own, and Ansa Ruddock gives up Level Seven's breakfast.
      timestamp: T0+overnight
    - event: The custody captain counts the containers aloud, and Toma supplies the number that nobody can find.
      timestamp: T0+first bell
    - event: Ruddock goes up without her breakfasts or their number, and Toma's residence door asks him the one thing he can no longer answer.
      timestamp: T0+following morning
events:
  - id: event-story-0020-001
    timestamp: T0
    summary: Toma Vey receives a sealed lot in Heavonly's Bay Twelve. Its manifest says no cargo, and the bay begins to lose its count and its own number.
    canon_tier: primary_canon
    source: stories/short_story/the_inventory_of_absence/manuscript.md
    involved_entities:
      - story-0020
      - char-0025
      - loc-0014
      - fact-0003
      - mech-0001
    causal_note: "The lot's own paperwork denies it. Its sender and contents stay unknown."
  - id: event-story-0020-002
    timestamp: T0+same evening
    summary: Toma files the lot under his own name to hold the count. Compliance accepts it as acknowledgment of receipt, and the count returns to zero.
    canon_tier: primary_canon
    source: stories/short_story/the_inventory_of_absence/manuscript.md
    involved_entities:
      - story-0020
      - char-0025
      - loc-0014
      - fact-0003
    causal_note: "The filing fails. It leaves his name on an empty record and sets custody's collection for first bell."
  - id: event-story-0020-003
    timestamp: T0+overnight
    summary: The blocked bay becomes the only record of the lot. The youngest handler loses his errand and the lead handler loses her level. Ansa Ruddock gives up her delivery and joins the count.
    canon_tier: primary_canon
    source: stories/short_story/the_inventory_of_absence/manuscript.md
    involved_entities:
      - story-0020
      - char-0025
      - char-0032
      - loc-0014
      - mech-0001
    causal_note: "Holding absence off by attention costs the people who attend to it, by analogy with the null stones in lore/theology/OBLIVION_HERESIES.md section 2. The lot is not identified as one."
  - id: event-story-0020-004
    timestamp: T0+first bell
    summary: A custody captain counts seventeen containers aloud into her own log. When the count stalls after eleven, Toma says twelve and loses the answer the number came from.
    canon_tier: primary_canon
    source: stories/short_story/the_inventory_of_absence/manuscript.md
    involved_entities:
      - story-0020
      - char-0025
      - char-0032
      - loc-0014
      - mech-0001
    causal_note: "The count now belongs to custody, which can be asked about it. What custody does with the lot stays open."
  - id: event-story-0020-005
    timestamp: T0+following morning
    summary: Level Seven's breakfast is spoiled. Toma's residence door asks for his age at registration, and he cannot give it.
    canon_tier: primary_canon
    source: stories/short_story/the_inventory_of_absence/manuscript.md
    involved_entities:
      - story-0020
      - char-0025
      - char-0032
      - loc-0014
    causal_note: "The number can be read off a wall or recounted from crates. The memory that held it for him does not come back."
themes:
  - institutional-burden
  - memory-as-cost
  - quiet-heroism
  - memory-preservation
  - conceptual-fragility
continuity_notes:
  - The lot's sender, contents, and purpose are unknown at the end, and the story does not depend on the novel or commit it to an answer.
  - Absence that thins nearby meaning, and attention that holds it off at the attender's cost, are modeled on the null stone (term-0027 and lore/theology/OBLIVION_HERESIES.md section 2). This is an analogy. The story does not identify the containers as null stones.
  - The drifting flake is seal tape that is losing coherence, and its weight with it (mechanics/MEMORY_PHYSICS.md sections 2.1 and 2.2). It is not a creature or a new kind of matter.
  - Toma is not a pilot, and no anchor is burned. He loses the answer to one question, not the memory around it, and nothing returns it.
  - The handlers, the recycler, the compliance voice, and the custody captain are unnamed by design.
metadata:
  status: canonical
  word_count: 4100
  author: AI Generated (Codex)
  created: '2026-07-07T00:00:00.000Z'
  modified: '2026-12-22T21:46:16.576Z'
tags:
  - heavonly
  - lower-decks
  - freight-audit
  - memory-economy
  - no-cargo
---

# The Inventory of Absence

## I. Zero Lot

The manifest arrived before the containers.

Toma Vey noticed because manifests liked to arrive late. Freight had mass, seals,
temperature requirements, insurance clauses, and people who could be blamed if it went
missing. Paperwork had none of those virtues. On Heavonly's lower decks, paperwork
usually appeared after the cargo had already dented a bay wall and three handlers had
argued over whose count was wrong.

This one entered the system six minutes early.

The intake board woke above his station and displayed a line with no weight.

LOT HN-0-7741. RESTRICTED TRANSFER. EMPTY CONTAINMENT. NO CARGO.

He stared at the last two words until the board dimmed to save itself the embarrassment.

"No cargo does not need a bay," he said.

The board brightened again.

BAY TWELVE.

Toma marked the lot on his wrist slate, because the lower-deck boards were loyal to
whoever paid for their maintenance, and this lot carried a Consortium compliance tag
behind Heavonly's own routing stamp. It was legal, it was common, and he did not like
it.

Heavonly received everything eventually. Pilgrims, senators, counterfeit reliquary
filings, spoiled protein sheets, diplomatic gifts with too much insurance, and small
frightened families from worlds whose names did not survive customs. The upper levels
called Heavonly a political hub. The lower decks called it a throat. Things entered,
were squeezed into countable shapes, and left useful.

Toma worked in the part of the throat where objects became someone else's problem. Bay
Twelve lay between the freight hall and the east lifts, and everything going up that
side had to cross it. In nineteen years of watching it cross, he had never once been the
last name on a bad count.

At last bell, while the day crews were pulling off their gloves, the containers arrived.

There were seventeen of them, each on its own wheeled bed. Toma counted twice with his
eyes, once with his slate, and once as his first freight teacher had taught him, by the
pauses handlers made while steering. A loaded train had a rhythm. Empty beds ran eager.
Dangerous cargo made people slow down even when they pretended not to know why. This
crew was taking its time.

As the last bed crossed into the bay, the manifest corrected itself to sixteen.

Toma lifted his hand. "Stop the line."

The lead handler looked up from the tug behind it. She had one boot on the bay stripe
and one in the hall, which meant the cargo was still intake's problem, and she knew it.

"Why?"

"Count drift."

"On empties?"

"Especially on empties."

She did not laugh. Lower-deck workers survived by respecting sentences that sounded
foolish until they killed someone.

The tug stopped. The bay floor took the wheels and gave a little more than it should
have. The handlers did not notice. Toma's ankle did. On the far wall, the painted TWELVE
blurred at the edges.

Each container was waist-high, matte white, and sealed at the corners with Consortium
memory tape. The tape carried no text, only a gray emblem and a clearance level that
made Toma's slate refuse to display the origin field.

The lead handler wiped her mouth with the back of her glove. "Restricted?"

"Restricted empties."

"That's worse than full."

"Usually."

The nearest container made no sound, which was expected. What worried Toma was that the
bay made no sound around it. Bay Twelve was never quiet. Fans coughed. Lifts complained.
Old brackets ticked under cargo shifts. Around the sealed lot, the ordinary noises
thinned to a polite distance.

He walked down the row, and his wrist slate blinked.

COUNT: 15.

"No," he said.

The slate accepted the correction, then forgot it before his thumb left the glass.

The lead handler saw his face. "Do we back it out?"

He looked at the hall behind her. Three other freight trains had pulled up nose to tail,
all real enough to be irritated. Breakfast for Level Seven. Mirror parts for the upper
concourse. A sealed Archivist pouch riding in a lead cradle. The lot was not backing out
through that. And if he blocked the throat for long, someone upstairs with cleaner cuffs
would ask why a lower-deck auditor had delayed no cargo.

"Set chocks," Toma said. "One to a bed. And get me marks. Chalk, not board."

She sent two of the crew for the box.

Heavonly's systems could forget numbers. Chalk had the advantage of being stupid.

## II. The Count

Toma wrote the numbers on the floor, not on the containers: one through seventeen, big
block figures, white against black bay paint. He wrote slowly, keeping his wrist slate
turned away so that it would not try to be helpful. Behind him the crew kicked a chock
under each bed. One of them muttered the count along with him, which made the room feel
heavier by a usable degree.

Twelve resisted the chalk.

The stick skipped under his hand and left a pale smear where a number should have been.
He wrote it again. The second version held for as long as he looked at it.

"Say it," he told the handlers.

"Twelve," the lead handler said.

"Again."

"Twelve."

The chalk settled. Toma stood and checked the intake board.

COUNT: 0.

The board had given up on compromise and returned to doctrine.

His slate chimed with a compliance note. *Do not open. Do not weigh. Do not sample. Do
not classify as cargo. Release to restricted disposal when intake acknowledges receipt.*

The routing tag was no better. It gave an inward corridor, Heavonly as receiver, and a
blank where the sender should have been.

Toma had processed restricted lots before. Grain under embargo. Machine parts nobody
would admit to ordering. Memory stones packed in private cases, always heavier than the
hands that carried them. He had never processed no cargo in seventeen sealed units.

The bay lights dimmed.

"Toma," one of the handlers whispered.

On the far wall, TWELVE had become TWE. The last letters had not fallen away like paint.
They had become undecided. The bay still knew that it was in the lower decks, and that
it was intake, and that intake meant freight. It was less certain which bay it was.

Toma opened a manual exception. The field offered suggestions.

RECEIVED AS: FOOD STOCK. MACHINE PART. RELIQUARY. CIVIC RECORD. PERSONAL EFFECTS. WASTE.

He typed: *absence.*

The field cleared itself.

He typed: *empty containment, physical.*

The field cleared itself.

He typed: *sealed lot, count seventeen, lowered local coherence.*

The field accepted the words, displayed them for one heartbeat, and replaced them with
NO CARGO.

The lead handler crossed her arms. "System won't take it?"

"System takes what it has a category for."

"Make a category."

"I am lower freight. I can make a delay. Categories come from upstairs."

"Upstairs thinks cargo levitates into their speeches."

Toma was about to answer when the twelfth chalk mark faded. He crouched to write it
again, and for a moment he was not in the bay at all.

He was twelve years old and four days on Heavonly, in the storage room under his aunt's
bakery. Since he landed, people had been asking him the same question. The registry
clerk had asked it. The residence door had asked it, so that it would know him again.
Now a delivery clerk said there were twelve crates of flour, and the shop board said
twelve, and his aunt put a stick of chalk in his hand and told him to go and see.

He numbered the lids. He got as far as eleven.

"How old are you?" his aunt said.

"Twelve."

"Then you know what comes next, and you can see it isn't there." She had flour to the
elbows and was already looking around for the clerk. "The board says what it's told. You
say what's in the room."

She had been dead four years. He still heard her at counts.

The memory had a little weight. He leaned on the chalk with it, and twelve held.

"No one leaves the bay alone," he said, getting up. "If you step out, tell someone what
you saw before you cross the stripe."

The youngest handler swallowed. "Why?"

"Because the lot is trying to become administratively true."

The youngest handler looked down the row of white containers, and his lips began to
move.

## III. Receipt

The compliance call came from the upper levels with no image. That meant either humility
or threat, and Toma had never known upper systems to pay for the first.

"Freight Auditor Vey," the voice said. "Bay Twelve shows an intake delay on Lot
HN-0-7741. Please acknowledge receipt."

"Receipt of what?"

"Empty containment."

"How many?"

The call paused, long enough for him to hear someone else in the room with the voice
turn a page.

"The manifest indicates no cargo."

"How many containers?"

"A count is not required for no cargo. Please acknowledge receipt and release to
restricted disposal."

The floor dipped under him. While everyone watched, the chalk twelve smoothed itself
away. Toma got down and put it back.

"I have seventeen physical containers in Bay Twelve," he said from the floor.

"That statement is unsupported by the manifest."

"The manifest is unsupported by the floor."

"Auditor Vey, your delay is causing lower-deck congestion."

That was true. Through the bay mouth he could see three trains, three impatient crews,
and one food supervisor silently inventing new ways to hate him. A stoppage in one bay
became hunger six levels up.

"Then send an Archivist to witness the count."

"That is not necessary."

"A custody captain, then. Someone who will answer for it."

"Responsibility cannot attach to zero cargo. Do you acknowledge receipt?"

Toma looked at the row. He had spent nineteen years making sure that when a thing went
missing, the last name beside it was not his. If this left as zero, there would be no
last name. There would be a room somewhere with seventeen sealed boxes in it, doing to
that room what they were doing to this one, and nobody told to look.

He opened the exception again and scrolled past food stock, machine part, reliquary,
civic record.

Personal effects required an owner. Heavonly's system would carry almost anything if a
person signed for it: lost coats, dead workers' tool rolls, a child's box of birthday
tokens that had crossed three corridors and arrived after the family moved on. Personal
effects were inefficient, sentimental, and legally annoying, and therefore difficult to
erase.

"If I file it as personal effects," he said, "the system has to keep the count."

The lead handler stared at him. "Whose personal effects?"

The compliance line had gone quiet. He took that for alarm.

The containers were not his. Filing them under his name would be false. It would also be
less false than zero.

OWNER: TOMA VEY. ITEM COUNT: 17.

The field accepted him immediately.

The board flickered. Sixteen. Seventeen. Zero. Seventeen. There it stayed, and on the
far wall the bay got back its L. Someone at the stripe laughed out loud. Toma
straightened up with a hand on his back and was briefly, foolishly pleased.

"Thank you, Auditor Vey," the voice said. "Receipt is acknowledged by owner. Restricted
custody will collect at first bell."

He read the form again. The voice had asked him for one thing since the call began, and
he had just typed it.

While he was reading, the 17 went to 0. The name above it stayed where it was.

"Compliance," he said, but the line had closed.

His slate chimed. *Meal allocation suspended pending cargo review.* It was the fastest
the system had ever processed anything of his.

## IV. Breakfast

When the hall fans dropped to their night speed, the food supervisor came up to the bay
stripe and stopped with her toes against it.

Her name was Ansa Ruddock. Toma had known her for six years, mostly as a signature.

"I've got breakfast for Level Seven," she said. "Eleven hundred and sixteen. My cold
packs are good until first bell, the west lifts are booked until after it, and no lift
takes loose crates. How long are you going to be?"

"Custody collects at first bell."

"Then have that tug shove them against the wall and let me by."

"If they roll, they are released." He held out his wrist so that she could read it.
OWNER: TOMA VEY. ITEM COUNT: 0. "As far as the system knows, they have already gone. The
only thing telling anyone they are still here is that they are in the way."

"They're in my way."

"Yes."

Ruddock looked at the containers. He watched her eyes slide off them to the wall, and
come back, and slide off again. She noticed it too, and did not like it.

"They're empty," she said.

"So I am told."

"You've stopped eleven hundred and sixteen breakfasts for a row of nothing."

"For seventeen," Toma said, but she was already walking back to her train.

He wanted someone from outside the bay, whose word would stand up somewhere. He also
wanted everyone inside it to go on counting. So he broke his own rule. He wrote 17 on
the back of the youngest handler's hand and sent him up alone to find an Archivist.

The rest of them counted. The lead handler called the numbers, the crew answered, and
Toma went along the row with the chalk, mending. After a while he saw that the tape on
the twelfth container had grown a pale grain, like frost without the cold. As long as
they counted, it stayed where it was. When they stopped to drink some water, it spread
by the width of a finger.

A flake of it came loose and did not fall.

It hung over the lot, white, smaller than a fingernail, weighing nothing. It turned
toward the bay lights, forgot the direction halfway, and wandered up to the ceiling.

"That's seal tape," said the old recycler, who had come down because someone had told
him Bay Twelve was being strange. "That's the tape forgetting it's stuck to something."

"What happens when the rest of it forgets?" the lead handler said.

Nobody had a suggestion.

The flake fetched up against a conduit label and passed halfway through it. The label
now read OX instead of OXYGEN. The recycler climbed on a crate and pinned the flake to
the ceiling with a rag on a broom handle, and for the rest of the night he did not look
away from it.

The youngest handler came back with a cup of soup.

"Where is the Archivist?" Toma said.

"What Archivist?" He looked where Toma was looking, at the back of his own hand. There
was a smear on it. He looked at the white containers politely, as if they were someone's
luggage. "Am I on tonight?"

The lead handler took the soup away from him, turned him by the shoulders to face the
row, and told him to count it. By the time he got to nine he had begun to look
frightened, which was an improvement.

"He should go home after this," Toma told her. "So should you. What level are you on?"

"I take the lift," she said. "I turn left."

She stood with one hand held out a little in front of her, turning it left.

"Four," said the youngest handler. "You're on Four. You're next door to my mother."

"Four," she said. She took the chalk out of Toma's fingers and wrote it on her glove.

"That's you doing that."

Ruddock was at the stripe again. He did not know how long she had been there.

"Never mind the boxes. She was all right until you had her holding numbers all night.
You keep asking them for one, and it's coming out of somewhere."

"Yes," Toma said. He had got there himself about a minute before her, and had been
hoping to be wrong.

"So stop. Your name's on it already. Let it go up. Let it be custody's."

It was what he was best at. He knew exactly how it would go: the wheels, the lift doors,
the hall moving again, and a long sleep. He would have liked to be able to say,
afterward, that he had not considered it.

"Where does restricted disposal stage?" he asked the lead handler.

She thought about it with care, trying each part before she put weight on it. "Seven,"
she said. "There's a room behind the cold stores. I've driven up there. It hasn't got a
number."

"Behind my cold stores," said Ruddock.

"Other side of the wall."

Ruddock looked at the tape.

"If it goes up as seventeen," Toma said, "then someone has to go and look when there are
sixteen. Nobody goes to check on a zero."

She looked back along the hall at her train, and the wet shine on the cold packs. He
watched her work it out: eleven hundred and sixteen people and one morning, and then the
same eleven hundred and sixteen, and a wall.

"I want it on record that I hate you," she said.

"There isn't any record."

"No." She stepped over the stripe. "Where do you want me?"

## V. One

Restricted custody came out of the lift at first bell, six officers and a captain, all
in upper-deck gray. The captain had a manifest in her hand and a recorder on her collar.
Custody logged everything it said, so that it could prove afterward what it had not
said.

"Lot HN-0-7741," she read. "Zero units. Owner, Toma Vey."

"Here," said Toma, from the floor.

He was kneeling by the first bed with his hand on the chock. He had been up all night,
and it was the most comfortable position he had found.

The captain looked along the row. Her eyes slid, and she brought them back faster than
most people had. Then she looked past it to the bay mouth, where the three crews and a
good part of the night shift had filled the hall as far as the turning.

"Clear these, please," she told the lead handler. "Pull the chocks."

"Which ones?"

"All of them."

"How many is that?"

The captain consulted the manifest. She did not read out what it said.

"I could have you moved," she said.

"You could. Can any of yours drive a tug?"

The six officers looked at the tug.

The captain crossed to Toma and crouched until their heads were level, and closed her
hand over the recorder.

"If I say one," she said quietly, "then there was one, and I had it. And some day
someone asks me where it went."

"Yes."

"You could have let this go by last night."

"I tried to give it to someone," Toma said. "Nobody would take it."

"I've thrown away eleven hundred and sixteen breakfasts for this." Ruddock was standing
at the far end of the row, and her voice was hoarse from the count. "You can spare it a
word."

The captain looked at her, and then for some time at the tape. She took her hand off the
recorder and stood up.

"One," she said.

Toma pulled the chock. The lead handler put the tug to the bed and ran it past the
officers into the lift.

"Two."

The crew said it after her. He had not told them to. By the fourth bed the hall was
saying it as well. At the sixth, one of the bay's own fans coughed, and he realized that
he had not heard it all night.

"Eleven," said the captain. The bed rolled. She walked on to the next one and stopped.

There was a smear on the floor in front of it.

She opened her mouth. She looked at the smear, and at Toma. He looked at the lead
handler. He saw it go down the row and out into the hall, the same face on all of them,
people who had put a foot out for a stair and not found one. On the far wall, the bay
had gone back to TWE.

Then the captain's expression cleared. It was only relief, and he did not blame her for
it.

"Eleven units," she told the recorder.

Behind her the row looked shorter. He could not have said by how much. The fan had
stopped again, or had moved farther off.

There was something after eleven. He had been stuck here before, with the clerk wanting
to be gone and eleven white lids in front of him. His aunt had not told him what came
next. She had asked him how old he was.

"Twelve," said Toma.

It came out high and quick, a boy's answer, and it left him like a tooth.

The captain turned around. Then the crew had it, and the hall had it, and the wall had
it, six letters as hard-edged as the day they were stenciled.

"Correction," the captain told the recorder. "Twelve."

He pulled the chock.

After that it went quickly. At seventeen she did not wait for the bed to roll. She said
the number again, and then the lot, and then her own name and rank, and she walked into
the lift ahead of it. The old recycler got down off his crate with the rag folded small
and put it in the last officer's hand.

"That's off number twelve," he said. "It wants watching."

The lift doors closed. Above Toma's station, the board blinked.

COUNT: 0.

This time it was right.

"Where did you find it?" the lead handler said.

"Find what?"

"Twelve."

"It's on the wall," said Toma, and it was.

She looked at the wall for a while. She started to say something. Then she looked at her
glove instead, and did not.

## VI. Secondary Identity

The mirror parts went up, and the Archivist pouch in its lead cradle. Breakfast did not.
Ruddock's cold packs had gone soft before the hall was clear. The old recycler opened
the first crate, smelled it, and shook his head. It would all have to go down to him.

"How many?" he said. "It's for the form."

Ruddock opened her mouth.

"I had it," she said. "I said it to that captain."

Toma and the lead handler walked the length of her train, one on each side, and met at
the end.

"Thirty-one crates," said the lead handler.

"Thirty-six to a crate." It was printed on the lids.

Ruddock did the sum with a finger on her palm. "Eleven hundred and sixteen," she said,
as if she were reading it off someone else's form. "That's a lot of people." She went up
to tell them herself. She did not say anything to Toma, and he had not expected her to.

The lead handler stopped at the stripe and read her glove. "Four. Out of the lift and
left."

"Say it on the way."

He could hear her saying it all the way down the hall.

By the time he got to his own block, the lower decks were shifting into morning work.
Carts moved. Breakfast stalls opened. Recyclers argued over chute priority. It smelled
of oil and steamed grain and hot wire. His slate still had him down as the owner of
nothing. The nothing had been working its way up the page, and where nineteen years of
shifts should have been, it was mostly white.

At his residence door, the reader did not know him.

It read his palm, considered it, and read his palm again. Most of what it would have
checked him against was gone. It had one thing left on file, and it asked him for that.

AGE AT REGISTRATION?

Toma nearly laughed. It was the easy one.

He remembered all of it. The registry clerk had asked him, and this door had, and then
his aunt, in the storage room, with eleven white lids in front of them and flour to her
elbows. *How old are you?* And he had told her, straight off, and she had liked it that
he did not have to think.

He thought.

The reader asked again.

He could remember how sure he had been. He tried eleven, because of the lids. He tried
thirteen. The reader thanked him and suggested the local desk, which opened at third
bell.

There was a bench by the lifts. Toma stood and looked at it for a while. Then he picked
up his bag and went back to Bay Twelve, where nobody would ask.
