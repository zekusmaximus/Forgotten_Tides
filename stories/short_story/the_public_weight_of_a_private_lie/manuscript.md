---
id: story-0014
schema_version: v1.0.0
contract_version: v1.0.0
type: story
title: The Public Weight of a Private Lie
story_type: short-story
status: canonical
canon_tier: primary_canon
retrieval_role: authoritative
summary_50: A Heliodrome bulletin writer tells his mother he is not afraid, and the station starts to stand on it.
summary_200: "Eleven days after the rescue, Mael Ivar gets an honest bulletin past acting director Hedda Brannic, who needs the elders of Deck Three to stay in quarters because their recitation holds up the east market. Mael does not tell her that his mother, Linnet, lives there. When Linnet asks if he is afraid, he says no. She tells her corridor, the neighbors unpack beside freezing walls, and the station writes the sentence up. Mael goes down and admits that he is afraid. The corridor starts to come apart until Linnet says she invented his first answer. He lets her take the blame, leads everyone out on his restored word, and lets the lie stand."
cross_refs:
  characters:
    - char-0018
    - char-0034
    - char-0035
  locations:
    - loc-0001
  factions:
    - fact-0007
    - fact-0002
  mechanics:
    - mech-0001
  stories:
    - story-0001
references:
  characters:
    - char-0018
  locations:
    - loc-0001
  factions:
    - fact-0007
  mechanics:
    - mech-0001
  stories:
    - story-0001
timeline:
  setting: The Heliodrome, in the Authority's review room and announcement booth, a residential corridor on Deck Three, and the public concourse
  duration: One station day and the following dawn, eleven days after the rescue in story-0001
  chronology:
    - event: Mael and Hedda Brannic settle the wording of a bulletin, and Mael does not tell her that his mother lives on Deck Three.
      timestamp: T0
    - event: Mael reads the bulletin aloud, and the station begins to shorten it.
      timestamp: T0+second watch
    - event: Linnet Ivar asks her son whether he is afraid, and he says no.
      timestamp: T0+fourth watch
    - event: Linnet's neighbors unpack, and HE IS NOT AFRAID appears on their corridor wall.
      timestamp: T0+fifth watch
    - event: Mael admits in front of the corridor that he is afraid. Linnet says that she made up his first answer, and he leads the residents out.
      timestamp: T0+sixth watch
    - event: The east market is lost, and Mael tells Brannic that he has nothing to add to the report that blames his mother.
      timestamp: T0+sixth watch, after the evacuation
    - event: The inner side of the south corridor goes, with nobody in it.
      timestamp: T0+eighth watch
    - event: In the water queue, Linnet asks the Deck Three clerk whether her son's bulletin is true.
      timestamp: T0+next first watch
events:
  - id: event-story-0014-001
    timestamp: T0
    summary: "Mael Ivar gets soft walls and changed stairwells into a public bulletin. Hedda Brannic adds that residents should remain in their quarters. Asked whether there is anything else on Deck Three, Mael says no."
    canon_tier: primary_canon
    source: stories/short_story/the_public_weight_of_a_private_lie/manuscript.md
    involved_entities:
      - story-0014
      - char-0018
      - char-0034
      - loc-0001
      - fact-0007
    causal_note: "Brannic would have moved his mother if he had told her. She already knew."
  - id: event-story-0014-002
    timestamp: T0+second watch
    summary: "Mael reads the first voiced bulletin since the rescue. The station and its residents shorten it until the specific warnings drop out."
    canon_tier: primary_canon
    source: stories/short_story/the_public_weight_of_a_private_lie/manuscript.md
    involved_entities:
      - story-0014
      - char-0018
      - loc-0001
      - fact-0007
      - mech-0001
    causal_note: "Makes his voice the thing that residents trust, and gives the key-cutter his reason to stay in the storage bay."
  - id: event-story-0014-003
    timestamp: T0+fourth watch
    summary: "Linnet Ivar asks Mael whether he is afraid, and he says no. She tells her corridor. Neighbors who had packed unpack, and the wall takes up the sentence."
    canon_tier: primary_canon
    source: stories/short_story/the_public_weight_of_a_private_lie/manuscript.md
    involved_entities:
      - story-0014
      - char-0018
      - char-0035
      - loc-0001
      - mech-0001
    causal_note: "The residents recite longer and the east market steadies, while the rooms they sleep in go on failing."
  - id: event-story-0014-004
    timestamp: T0+sixth watch
    summary: "Mael tells the corridor that he is afraid, and it starts to come apart. Linnet says that he never denied it and that she lied. He does not correct her. The residents follow his voice to the stair, and what they recite on the way is spent."
    canon_tier: primary_canon
    source: stories/short_story/the_public_weight_of_a_private_lie/manuscript.md
    involved_entities:
      - story-0014
      - char-0018
      - char-0035
      - loc-0001
      - mech-0001
    causal_note: "Restores his word at the cost of her name among the people she lives with."
  - id: event-story-0014-005
    timestamp: T0+sixth watch, after the evacuation
    summary: "With nobody reciting below it, the east market is lost. A key-cutter who stayed because of the bulletin comes out without his name. Brannic bars Linnet from recitation, and Mael lets the report stand."
    canon_tier: primary_canon
    source: stories/short_story/the_public_weight_of_a_private_lie/manuscript.md
    involved_entities:
      - story-0014
      - char-0018
      - char-0034
      - char-0035
      - loc-0001
      - fact-0007
    causal_note: "Brannic needs his voice to bring up the other three hundred and forty residents of Deck Three."
  - id: event-story-0014-006
    timestamp: T0+next first watch
    summary: "The south corridor's inner side has gone in the night with nobody in it. Mael has the chance to clear his mother's name and does not take it. She asks the Deck Three clerk, and not him, whether the bulletin is true."
    canon_tier: primary_canon
    source: stories/short_story/the_public_weight_of_a_private_lie/manuscript.md
    involved_entities:
      - story-0014
      - char-0018
      - char-0035
      - loc-0001
    causal_note: "Mael is still the Authority's voice, and his mother no longer takes his word."
themes:
  - memory-as-cost
  - conceptual-fragility
  - institutional-burden
  - sacrifice
continuity_notes:
  - The Heliodrome's conceptual dementia is not cured, reversed, or solved. In the story the station loses the east market and forty rooms on Deck Three.
  - The large steadyings have their costs on the page. The elders' recitation holds up the decks around them while their own rooms fail, and what they recite on the way out is gone afterward. This follows section 7.7 of bible/ARCHIVISTS_WAKE_STORY_BIBLE.md.
  - The story is set eleven days after the rescue in story-0001, and eight days after the ship left. No character from story-0001 appears, and the story does not say what was burned.
  - Public sentences act as civic memory under mechanics/MEMORY_PHYSICS.md, section 1.1. This is not a new law or a technical system, and no device in the story tests what anyone feels or whether anything is true.
  - The narration says that Mael lied to his mother and that she took the blame for it. The Deck Three clerk knows it too. Hedda Brannic knows what he told his mother and files the other account.
  - The key-cutter's name and the Deck Three clerk's name are left out on purpose. Mael was told the first and did not catch it.
  - The unnamed Archivist witness matches the one in story-0016 (gray robe, maintenance boots, dull stone). The Archivist Orders gain no new doctrine, hierarchy, or named group.
bible_refs:
  - bible/ARCHIVISTS_WAKE_STORY_BIBLE.md#33-conceptual-dementia-structures
  - bible/ARCHIVISTS_WAKE_STORY_BIBLE.md#77-heliodrome-rules
  - bible/ARCHIVISTS_WAKE_STORY_BIBLE.md#1-canonical-timeline-of-events
metadata:
  status: canonical
  word_count: 5348
  author: AI Generated (Codex)
  created: '2026-07-07T00:00:00.000Z'
  modified: '2026-12-24T00:00:00.000Z'
tags:
  - heliodrome
  - heliodrome-authority
  - public-communications
  - conceptual-dementia
  - civic-memory
---

# The Public Weight of a Private Lie

## I. Message Review

The Authority wanted the word *stable*, and Mael Ivar had taken it out twice. When he sat down to
message review, it was back in the second line.

*Critical systems remain stable.*

"That's inaccurate," he said.

"It's calming," said Hedda Brannic.

The room had been a visitor briefing suite, and according to one of its two labels it still was.
The other label said LINEN EXCHANGE. There were three of them at the table. Mael wrote the
Heliodrome's public bulletins. Brannic was the acting director; the man she was acting for had
been found, on the morning after the rescue, sitting in the right office and asking politely whose
it was. The third was an Archivist witness in a gray robe and maintenance boots, who had set a
small dull stone on the table and had not spoken yet.

It was eleven days since a ship had come in through the corridor and burned whatever it is that
such ships burn, and the station had remembered itself. The ship was eight days gone. The
restricted report gave the position since. Deck Six had lost its orientation twice in the night.
Four stairwells no longer went to the levels painted beside their doors. The east market had grown
a second north exit and forgotten the first, for long enough that six vendors had carried their
stalls into a storage bay, and they were insisting, with increasing fear, that they had always
rented there. A nursery wall had gone soft around a mural of the old mirrors. No children had been
injured. The report said so twice. At the bottom somebody had written that the Heliodrome was held
and was not healed, and somebody else had stamped the whole thing RESTRICTED.

"If we say stable," said Mael, "the station may take us literally."

Nobody at the table found that strange. The walls had been picking up sentences. A notice would go
out on the public panes, and if enough people read it aloud to one another, it would turn up a few
days later in some corridor where nobody had posted it, in the station's own pale lettering, and
the corridor would behave accordingly. For one morning last week the west lifts had been *closed
for cleaning*. By now everybody on that side had told everybody else that they were closed, and
they no longer had doors.

"If we say progressive conceptual dementia," said Brannic, "eighty thousand residents will take us
literally."

He had no answer to that which would fit in a bulletin. He struck out the line and wrote another.

*Critical systems are being held by active work.*

"It's true," he said, "and it's short. And I want the soft walls in, and the duplicated doors, and
the stairwells. People have seen them. At the moment they think we haven't."

"That's more than we agreed."

"It's something they can do. They can tell us where."

Brannic read it through. She had scheduled freight for twenty years before this, and she looked at
most things to see what was resting on them.

"You can have your walls," she said. "I want this." Under his line she wrote one of her own.
*Residents should remain in their quarters when they are not at work.*

"Why?"

"Deck Three."

Deck Three was the elder blocks. They had not been built for elders. People had moved in young,
and raised children there, and the children had gone, and now there were four hundred of them, and
every one had known the Heliodrome before there was anything the matter with it. In the evenings
they took their chairs out into the corridors and said the station over to one another, deck by
deck, as they remembered it.

"I've plotted it every night since I got this job," said Brannic. "Wherever they recite,
whatever's around them stays where it is. The east market is sitting right on top of them. If they
miss an evening, I lose a stair. If they take fright and scatter, I lose the market, and then I
lose what's leaning on the market. I need them in their chairs."

"They are holding everybody's walls but their own," the witness said. "It is in the last table."

Mael had already found the last table. *Deck Three, south corridor, inner side. Softening in the
sleeping rooms, nine doors of forty.* The doors were given by number.

"I know what it's costing them," said Brannic. "I'll move them when I've got somewhere to put
them, and something else to hold the market up with. Every cleric we have is on the arrays. I need
a week."

Nobody answered her, because the chairs had turned around. None of the three had felt it happen,
but they were all now sitting with their backs to the table. They got up, turned the chairs, and
sat down again. It was the third time that morning.

Brannic picked up the stylus. "Is there anything else on Three?" she asked Mael. "Anything you
want to tell me before I put this out?"

The list lay between them, right way up for her. One of the numbers was Eleven. His bed had been
against that wall until he was nineteen, and his mother still slept in the room.

"No," said Mael.

She went on looking at him for a moment, and then she signed it.

"Second watch," she said. "And I want you to read it out. We've been putting up text, and they
don't keep text. They keep what they hear."

"There must be somebody with a better voice."

"There was," said Brannic. "He can't find the booth."

## II. Broadcast

The announcement booth was older than any of the Authority's channels, and it had come through
every drift event since the rescue. Its felt walls were stained by generations of breath. The
brass mouth-ring had been polished thin by nervous officers, who had touched it before they read
out evacuation schedules, birth notices, and apologies.

The first take failed because the word *local* came out as *loyal*. Mael drank some water. He put
one hand on the wall and waited until the booth remembered which side was inside.

"This is Mael Ivar for the Heliodrome Authority," he said. "Essential services remain under
continuity management. There is no station-wide evacuation order. Residents should remain in their
quarters when they are not at work, and should keep their movements local. Maintain household
recitations. Report soft walls, duplicated doors, and changed stairwells to your sector clerk.
Critical systems are being held by active work."

That was the end of the approved text. He kept his hand on the ring.

"Held does not mean unattended," he said. "Held means work is present. If a route sign contradicts
a live clerk, trust the live clerk. Report what changes. The next bulletin will follow at sixth
watch."

He waited for Brannic to cut the channel. She let it run.

Afterward, from the office window, he could see the queue at the water office. They had stopped
whispering over one another. A clerk began the route recitation, name, deck, destination, return
route, and the whole line answered, and the floor under Mael's shoes settled by a degree. It was
the best thing he had felt in eleven days. He had put the truth on the public panes, or most of
it, and the station was standing on it.

By third watch a child in the water queue was reciting *held means work is present* while an adult
corrected his deck number. A clinic had lettered *being held by active work* on a card and hung it
on the door. The station had it too by then, and the station liked things short.

Mael went down to the east transit board to see for himself. In the morning it had been carrying
three warnings. STAIRWELL NINE SOFT. SOUTH MIRROR CLOSED. MARKET NORTH EXIT UNRELIABLE. Now there
was a single line across the top of them, CRITICAL SYSTEMS ARE BEING HELD, and he stood with two
transit clerks and watched the warnings go pale underneath it.

"Can you bring them back?"

The older clerk's hands moved over the maintenance keys. The board blinked, considered, and
returned the public line in larger letters.

"It likes your sentence," the clerk said.

"Then block the stairwell. Physically."

"We did."

"Again."

She looked at him. "A woman went down it at first watch," she said, "and she came out ten minutes
short. She says she can spare them." She went to see about the barrier.

He came back by way of the storage bay. Five of the vendors had been talked out of it. The sixth
was a key-cutter, who had hung his blanks along the wall on hooks meant for cargo netting, and was
sweeping.

"This is a storage bay," said Mael.

"I've always rented here."

"The market's through there. I can have somebody carry your things."

"There's no evacuation," said the key-cutter. "It was on the pane. I heard it."

"That was me."

"Was it?" He was delighted. He put down the broom, and came around the counter to shake hands, and
told Mael his name. Mael had his eye on the door behind him, which had just become slightly
narrower, and did not catch it. "Well, then," the key-cutter said. "You'd know."

Mael said that he would send someone. He did send someone, and the key-cutter told them what Mael
had said on the pane.

## III. Family Priority

At fourth watch his private channel lit with an old family priority he had not seen in months. He
almost let it pass.

There was no image. The elder blocks had been switched to audio to save coherence, and his
mother's voice came through thin and careful.

"Mael?"

"I'm here."

"The wall in the sleeping room says it is an exterior wall."

He sat down. "Is it?"

"It was not yesterday."

"Are you away from it?"

"Yes. I am in the kitchen. I have the route card. The clerk wrote it for me. Name, deck,
destination, return route." There was a pause. "Your voice is on the kitchen pane."

He looked at the text, which was still glowing on his desk.

"Do what it says."

"Is it true?"

He had been answering that all day. He had answered it for clerks, sector heads, and the man who
brought his lunch, in approved language, and they had all gone away with something to do. But his
mother did not ask like a resident. She asked like someone who had taught him, as a child, to
match his words to what he had seen.

"It is true that work is present," he said.

"That is not what I asked."

If he told her, she would believe him. She would put on her coat, and because she had lived in
that corridor for forty years, she would go along it door by door and tell the rest of them why.
He knew what was sitting on top of them. Brannic had a week in mind, and somewhere to put them, or
she would have. It was nine doors out of forty, and his mother was in the kitchen.

"You are not safe enough to ignore instructions," he said. "You are safe enough to follow them."

She breathed once, slowly.

"Are you afraid?"

He still had the report on the desk. He had turned it over when the call came in, as if she might
see it.

"No," he said.

He heard her let the breath go. It was easier to breathe at his own end, too.

"I will keep the kitchen wall behind me," she said.

"Good."

"You used to hate speaking in assemblies."

"I still do."

That, at least, was true. When he was ten, he had stood up in front of the whole school to recite
the decks, and the first line had gone out of his head. His mother was in the front row. She had
looked up at him and nodded, gravely, as if the silence had been planned, and what came after it
would be worth waiting for. The parents on either side of her had looked at her, and then they had
folded their hands and settled down to wait. It was most of a minute before the line came. Nobody
ever knew.

## IV. Sixth Watch

Deck Three had been sending up more soft walls than any other deck on the station, nineteen of
them between the broadcast and fourth watch. After fourth watch it did not send any. Mael noticed
that at about fifth watch, and took it for good news.

Toward sixth watch the Deck Three clerk came up to his office, by the stair. She had chalk on her
sleeves and a route card tucked behind one ear, and she did not sit down.

"I wanted a look at you," she said.

She had one.

"Right," she said. "I thought so. They're all telling me you're not afraid."

"Who is?"

"Your mother's corridor. I had number Twelve packed. He's got his daughter's little boy with him
this week, three years old, and I'd found them a room on Two. I had the trunk out in the corridor
and the cot in pieces, and four more doors getting their coats on behind him. Then your mother
came out and said she'd asked her son straight, and he wasn't." She wiped her forehead and left
chalk on it. "So they've unpacked. There's frost on that wall. I took his hand and I put it on the
frost. He says to me, 'He'd tell his own mother.'"

"Where's the cot?"

"Where it was. I said to put it in the kitchen, then, and he said what for?"

"You can order them out. I said so. Trust the live clerk."

"I've got a stick of chalk," said the clerk. "They've got you. Did you say it to her?"

"Yes."

"Well, it's up on the wall now. It took your bulletin till noon to get up on a wall. That took
them about an hour." She was already at the door. "You'd better come."

The bulletin was due at sixth watch, and the booth was on the way to the stair. Brannic had got
there before him. She had the new text up on the pane, and he had never seen her look so well.

"The north exit's come back," she said. "The real one. Three put their chairs out early, they
haven't stopped since, and that market hasn't stood up so straight since I got this job. Do you
know what did that?"

"Yes."

"So do I, now. Come and look."

She had put it in at the top. *This is Mael Ivar for the Heliodrome Authority, and I am not
afraid.*

"I'm not reading that."

"It's the best sentence anyone's come up with since I got here. It's yours."

"It isn't for the pane. There's frost in the sleeping rooms."

"There were nine this morning," said Brannic. "There are twenty-three now. I've had the school
hall opened. They'll finish at seventh watch, and I'll walk the twenty-three up there in their
slippers, and by then the market will have had a whole evening to set. That's one more watch. I'm
not asking you for a week now."

He went over it, looking for what was wrong with it, and could not find very much.

"There's a child asleep against it now," he said.

"Your mother's at Eleven."

Mael said nothing.

"I had that list in front of me this morning, and I asked you. One old lady. I could have had her
up here by second watch, and nobody would ever have known." She did not say it unkindly. "You only
had to tell me."

He had known that. He had sat there in the review and known it, and he had been rather proud of
himself for not asking.

"If you go down there with that face on, they'll see it," said Brannic. "And they'll run. I would.
There are three hundred people in that market, Mael."

She held the door of the booth open for him. Down the passage the clerk was waiting at the head of
the stair, and he went after her.

## V. Deck Three

The south corridor ran the length of the block, with forty front doors down one side of it and a
long blank wall down the other. The wall had not been blank for years. People had hung things on
it: coats, a barometer, a row of children's school caps, somebody's painting of the mirrors. They
had their chairs out along it now, sixty or so of them, and they were saying the stair by the
clinic, the one with the brass rail. Nobody had seen that brass rail since Mael was a boy. He came
off the landing onto the firmest floor he had stood on since the rescue.

The sentence was above the coats, in letters as tall as his hand.

*HE IS NOT AFRAID.*

The clerk had chalked REPORT WHAT CHANGES on the same stretch of wall. You could still make it out
if you knew what it said.

They were pleased to see him. A woman gave him her chair. The man from Twelve got up, on a stiff
knee, and shook his hand in both his own, and told the people near him that this was Linnet's boy,
who had broken that window.

"I'd like you all to go up to Two," said Mael. "The clerk will take you. Now, if you would."

They looked at him kindly.

"Residents should remain in their quarters when they are not at work," said one of the two sisters
from Fourteen. She had it word for word. "And I don't believe any of us is at work."

"If there was anything in it," the man from Twelve said comfortably, "you'd tell your own mother."

She was in her kitchen, standing with her back against the wall, because she had said that she
would. The route card was in her hand. Mael went past her into the sleeping room. On the other
side of that wall was the Deck Three bakery, and when he was a boy he had slept against it all
year round without a blanket. EXTERIOR, it said now, in small neat capitals, low down, where the
number would be stamped on a hull plate. The frost had spread out from the word as far as the head
of the bed. He laid his palm flat against it, and when he took his hand away, some of the skin
stayed.

"It was warm yesterday," said his mother from the doorway.

"Get your coat."

"You told me that I was safe enough."

"Get your coat, and I'll take you up."

"Only me?"

He was too slow to answer.

"They were going, Mael," she said. "He had the cot in pieces. They wanted to know what you
thought, because it was you on the pane, and I told them that I had asked you. I held the screws
for him while he put it up again."

"I know. She told me."

His mother looked at his hand, and then for some time at him. He had never once managed to lie to
her face. He had known that about himself at fourth watch.

"You had better come outside," she said.

She took her coat from its hook, but she did not put it on. She went out and stood with it over
her arm in front of her own door. They had reached the water office. She waited for the end of the
line, as anybody would, and then she asked him, clearly enough for both ends of the corridor.

"Are you afraid?"

They had all turned around in their chairs to hear him say it. He could tell them that work was
present. They would like that, and they would go on to the next deck, and at seventh watch
somebody would come for them. He thought about three hundred people in the market, and about the
cot.

"Yes," said Mael.

It was quiet enough to hear the wall. The sentence over the coats grew pale all along its length,
and then the station, which liked things short, took one word out of it.

*HE IS AFRAID.*

It stood there in letters as tall as his hand, and sixty people read it.

"He knew," a man said, not very loudly. "He knew it this morning."

"He said there was no evacuation."

"Is there a stair? He came down it. Is it still there?"

At the east end of the corridor there was a public pane, with that morning's bulletin on it and an
arrow pointing to the stair door. The bulletin went out a line at a time from the top. When it had
gone, the arrow went, and then there was a wall at the east end with coats on it. The man from
Twelve had come out of his door with the boy held against his chest, and he ran that way as fast
as his knee would let him. He ran past the barometer. A little farther on, he ran past it again.

Overhead something heavy went over, and then a great many things went after it. The floor leaned.
It did not lean far, but it leaned in toward the front doors, and the empty chairs began to go,
one and then several, across the corridor and in over the sills toward the back rooms. One of the
sisters was still sitting in hers. It took her in at the door of Fourteen and stopped hard against
the frame, with her leg on the wrong side of it, and she screamed.

"Stop running!" said Mael. "The stair is at the east end. It's thirty doors down."

It was the same voice they had been quoting since the morning, and nobody so much as turned a
head.

"He never said it."

His mother had a voice for calling children in to supper, and she had not used it in twenty-five
years. She had to say it twice. These were people who had known her for forty, and they stopped
where they were, holding on to the coats.

"I made it up," she said. "I asked him whether he was afraid, and he told me yes. He said that we
were to go up with the clerk, every one of us, tonight. I did not want to go. I have been in those
rooms since I was married. So I came out here, and I told you the other thing. He did not say so
when he came in, because he did not like to say it of me. So I asked him again out here, where you
could all hear him."

The man from Twelve had his hand spread over the back of the boy's head.

"You held the screws," he said.

"I did."

"I asked you. I said, is he sure?"

"I know you asked me."

He stared at her. They could all see him going back over the evening, and what he had done in it,
a piece at a time. Then he turned to Mael, and so did the others.

"Is that right?" he said.

If it was right, then everything that had been said on the pane that morning was so, and whatever
Mael told them next would be so as well. The floor had stopped where it was. His mother stood with
her coat held in front of her. She looked across at him and nodded, gravely, as if this were the
place where he had been meant to stop, and the rest of it was coming.

"Name," said Mael. "Deck. Destination. Return route."

It came out in the voice from the booth. He had not known that he could do it without the ring.

Nobody gave him anything back. The Deck Three clerk was standing beside the painting of the
mirrors, and she was looking at him. She knew what he had told his mother at fourth watch, because
he had told her that, too. He watched her think about it.

"You heard him," said the clerk to the corridor, and she gave her own name, and her deck.

They came in after her, a few and then most of them.

"The stair is at the east end," said Mael when they had finished. "It's thirty doors from here.
It's where it always was."

It was. There was the arrow, and there was the door. The sentence over the coats had not changed,
and nobody was reading it.

He went in front, with his good hand on the wall. He called the number of each door as he came to
it, and whoever had known that stretch of the corridor longest told him what was there: the bench,
the caps, the place where the paint had been touched up in the wrong green. The floor held under
each thing while it was being said, for about as long as it took to reach the next. Once they were
past a door, nobody had anything more to say about it. Two men carried the sister between them in
her chair.

The man from Twelve had kept close behind him, and when they came to the stair he held the door.
He had the boy on his other arm, and he held it for every one of them, and told each of them to
mind the step. Mael's mother came last but for the clerk. When she reached the door, he let go of
it. The clerk caught it with her foot.

Mael was waiting on the landing. "I'll tell them," he said. "As soon as they're up."

"They have two flights to go," said his mother, "on a stair that is there because you said so."
She had stopped to put on her coat, and she did up all the buttons before she looked at him. "You
will be late for your bulletin."

## VI. Dawn Queue

He was twenty minutes late. Brannic had not read it for him, and she had not gone away.

"You'll have heard the market," she said. "It went at the same time as the chairs. It took a
quarter of an hour, and we got them out, all but one. There was a man in the storage bay who
wouldn't come. He told my people you'd said there was no evacuation."

"He cuts keys."

"Does he?" She rubbed her eyes. "Well, he walked out by himself afterward. He isn't hurt. They're
trying to find out how much he's got left."

The top line was gone from the pane, and most of what had been under it. There was a new text. It
began *Residents of Deck Three*, and it told them that they were to bring one bag, and to go up by
the east stair.

"There's nothing on top of them now, so I'm bringing up the rest," said Brannic. "That's three
hundred and forty people. I'm told that the first lot came out like a school trip, because it was
you in front." She turned the pane a little so that he could see it better. "I'm also told that
your mother made the whole thing up. That's how I've got it down. There'll be a line about it on
her route card, and she can't sit in on a recitation again, here or on Two or anywhere. I can't
have somebody who'd say a thing like that to a wall."

She knew perfectly well what he had said at fourth watch. She had put it on this same pane, with
his name in front of it.

"Is there anything you want to tell me," said Brannic, "before I put this out?"

The palm of his hand had begun to bleed again. He shifted his hold on the mouth-ring.

"No," said Mael.

* * *

The rest were all up by the middle of the night, every one of them, and none of them had run. At
eighth watch the inner side of the south corridor went, forty sleeping rooms and the frost with
them, and there was nobody in it. The Deck Three clerk told him so at first watch, down in the
concourse, when he came to find his mother. She said it as she might have told him that the water
was back on.

She had the key-cutter by the sleeve. He looked very well.

"Name," she said to him.

He was glad to be asked. He gave her his deck, and the number of his stall in the east market. For
his destination he held up a key.

"Name," said the clerk again.

Mael had been told it, over a handshake, the day before. He stood there and tried to get it back,
and the key-cutter, who could see that somebody was in difficulties, smiled at him to help him
along.

On the far wall the station had been at work on his sentence in the night, and had got the
critical systems out of it altogether. *THE HELIODROME IS BEING HELD.* Under it somebody had
chalked *Report what changes*, crookedly, and in a hurry. The queue for the water office went past
both of them, twice as long as yesterday's, and a good many of the people in it had blankets
around their shoulders. The sister from Fourteen was in it, in her chair, with her leg out in
front of her on a plank.

"You came down yourself," said the man from Twelve. He had left his place in the queue to say it.
The boy was asleep against his neck. "I've been telling everybody. You didn't have to do that."

"How's the knee?"

"Oh, well." He moved the boy up a little. "It's a funny thing. They tell me there was a barometer.
My wife's, they say. I must have said it going past." Then he lowered his voice. "I'd put him back
in there, you know. I tucked him in. Forty years I've known that woman. I hope somebody's spoken
to her."

There was nobody left on any of the stairs, and no one in the whole of Deck Three. It would have
taken him about a minute.

Mael said he hoped the boy was warm enough.

She was farther up, in her good coat, with the route card held in front of her. There was a space
ahead of her in the queue and another behind her, and when the queue moved up, the spaces moved up
with it. She had already seen him. She looked at him for as long as anyone looks at a person they
are certain of, and then she faced the front.

The pane over the water office lit up.

"This is Mael Ivar," it said, "for the Heliodrome Authority."

He watched it go down the line. People stopped shuffling, and their shoulders dropped under the
blankets. The man from Twelve, back in his place, nodded along with the parts he knew. *Critical
systems are being held by active work.* Mael felt the floor settle under his shoes, by a degree.

His mother listened to it with her head a little on one side. The clerk had worked her way up the
queue by then, with the key-cutter in tow, and was holding out her hand for the card. There was a
line of Authority type across it that had not been there the day before. His mother kept hold of
the other edge.

"Is it true?" she asked.

The clerk looked back down the queue at Mael, and he saw her think about it. Then she took the
card and turned it face down.

"Some of it," she said.

"Which?" said his mother.

The two of them had got as far as the stairwells when his voice came to the end, and started again
from the beginning.

---

**END**
