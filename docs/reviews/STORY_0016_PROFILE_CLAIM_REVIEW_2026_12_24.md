# Claim review: Nessa Iral, Agda Pike, Wim Tolliver, and Rafe Danby

**December 24, 2026. The author approved all five choices, and they are applied.** Section 9 is
the record. Sections 1 to 8 are the review as it stood before the decision, so quoted profile
text and line numbers there mean the earlier files.

| Choice | Entry | Status at review | Recommendation |
|--------|-------|--------|----------------|
| A | `char-0020` Nessa Iral | speculative | Approve with the text in section 2 |
| B | `char-0036` Agda Pike | speculative | Approve with the text in section 3 |
| C | `char-0037` Wim Tolliver | speculative | Approve with the text in section 4 |
| D | `char-0038` Rafe Danby | speculative | Approve with the text in section 5 |
| E | `loc-0001` Heliodrome | canonical | Optional: add the text in section 6 |

None of the four profiles should be approved as it stands. Most claims hold. The two most serious
errors both touch the question that the story leaves open. The profile of Danby says that his
message is "the last thing anybody hears from him", which would mean that he is not the one tapping.
The profile of Tolliver says that he is the only person who could say whether anybody was tapping,
and also that he cannot say. The choices are independent.

## 1. Scope and method

Reviewed at `main` commit `9e671f8`. The source story is primary canon, so
[the source-first policy](../governance/source_first_approvals.md) now allows a separate review of
what each linked profile claims. The story and the four profiles were read in full. Every claim was
checked against the locked prose first, then the story's locked frontmatter, then story-0014, the
files for the Heliodrome, its Authority, and Hedda Brannic, and section 7.7 of the bible.

| Key | Source |
|-----|--------|
| S | [The Lie That Learned the Hallway](../../stories/short_story/the_lie_that_learned_the_hallway/manuscript.md) |
| S14 | [The Public Weight of a Private Lie](../../stories/short_story/the_public_weight_of_a_private_lie/manuscript.md) |
| PN | [Nessa Iral](../../characters/Nessa_Iral.md) |
| PA | [Agda Pike](../../characters/Agda_Pike.md) |
| PW | [Wim Tolliver](../../characters/Wim_Tolliver.md) |
| PR | [Rafe Danby](../../characters/Rafe_Danby.md) |

**Approve** means the locked text supports the claim. **Reword** means part of it is wrong, too
broad, or a verdict the story does not give. **Cut** means it should go. **Add** means the story
establishes something that the profile leaves out and later work could get wrong.

**One narrator.** Pike tells the whole story aloud (S:115). A profile can state what she reports as
an event. It should not turn her guesses about other people into facts.

**A limit on this review.** I rebuilt S and wrote all four profiles in the same working session, so
agreement between them is weak evidence. Three readers who scored the story also checked the
profiles, and they found several wording errors. The errors below got past them and me.

**A second check.** Before this review was finished, a new AI reader compared every proposed sentence
with the story, without seeing the tables below. It checked about 199 sentences and found six that were
wrong, too broad, or at odds with one another. All six were mine, and all are corrected in the text
below. It also named three facts that no profile recorded: where the cuff went, that Danby is on
another sheet, and the count of a hundred and thirty-nine. Those are now in. The corrected sentences
have not been through a second reader.

## 2. Choice A: Nessa Iral

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Draws the route cards for the Heliodrome Authority (PN:13, 40) | S:213-216, 63-65; S14:686-688 | Approve. |
| "She is young" (PN:12, 40) | S:216-217 | Reword. This is how she looks to Pike. No age is given. |
| Counted the hall, knocked at sixteen doors, left it off because it had gone soft (PN:41) | S:224-230 | Approve, and add that nobody was living there. |
| "She did not know that a crew had been ordered into the hall" (PN:42) | S:165-166, 220-224 | Reword to what she says. The order carries Brannic's name, and who should have told Iral is not said. |
| Sees it first; asks the residents to say the hall; says it with them; has them say the loop (PN:43) | S:242-258 | Approve. |
| Asks Pike to hold until the last fifty are out, and agrees that time is short (PN:44) | S:307-316 | Approve, and name the man who would be left. |
| "Pike will not" (PN:13) | S:356-398 | Reword to what Pike does. |
| Asks Pike not to cut; the sleeve; the cuff (PN:45) | S:390-394, 427-428 | Approve, and record that she speaks to Pike and not to him. |
| The hall is back on the cards, by hand, with his name (PN:46) | S:474-478, 512-513 | Approve, and add her new count of a hundred and thirty-nine. |
| "She was right that the corner would come down" (PN:48) | S:255-256, 442-445 | **Reword. She was only partly right.** She said that the loop would go in after the frame. It came down by a step and held. |
| Doubts the tapping, then asks whether it is him (PN:49) | S:318-320, 350, 489-493 | Approve, and add that she has been calling him all night. |
| Her cards may have started the tapping (PN:50) | S:480, 502-505 | Approve. |
| "Her maps do not repair anything" (PN:51) | S:236-240, 476-478 | Approve, limited to this story. |
| The childhood route home in an earlier draft (PN:52) | None in S | **Cut.** A canonical profile should not carry the history of a draft. |
| "She has hardly been to bed" (PN:62) | S:217-218, 474-475 | Reword. This is what Pike believes. |
| Will write down that she told "them" not to (PN:71-73) | S:515-516 | Reword. She says it to Pike, about Pike. |

**Link changes.** Add `char-0034` (Hedda Brannic) and `char-0037` (Wim Tolliver) to `cross_refs`,
because the text names them. Add `char-0036` and `char-0038` to `references`, because her last three
invariants depend on what they do.

### Proposed text

Replace both summaries:

```yaml
summary_50: Heliodrome route cartographer who leaves an unsafe hall off the residents' cards, and then asks for it to be let close with a man still inside.
summary_200: "Nessa Iral draws the route cards for the Heliodrome Authority. In story-0016 she leaves a softening hall on Deck Six off the cards of a hundred and forty displaced elders, so that none of them will wander into it at night. They recite the cards, the hall goes unsaid, and the next morning it folds up with four people inside. Its door frame is also the corner of the loop where the elders are sleeping. She starts getting them up the stairs. When three of the four are out, she asks Agda Pike to hold the frame until the last fifty elders are off, and then to let it close. Pike puts the frame on Rafe Danby and cuts. Iral takes hold of his sleeve, and when the frame shuts she is left with the cuff. She puts the hall back on the cards with his name beside it. After the elders recite that, something taps in the wall again."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Iral works in the route office and draws the cards that residents find their way by. To Pike she looks barely old enough to be out of school. Her age is not given.
    - She counted the east hall on Deck Six the day before it folded, and knocked at all sixteen doors. Nobody was living there, and the floor had started to go soft at the far end, so she left it off the new cards.
    - When she is fetched, she says that nobody is in the hall. The order that sent Pike's crew into it has Hedda Brannic's name at the bottom, and nothing shows that Iral had been told of it.
    - She sees what the card has done before Pike does. She asks the elders to say the hall, and she says it with them, door by door. None of them has ever been down it, she has been down it once, and it goes on folding. She has them say the loop as well, which steadies the floor and does not save the frame.
    - When three people are out, she asks Pike to hold the frame until the last fifty elders are off, and then to let it close with Wim Tolliver behind the second door. She knows that the second door will not last that long.
    - When Rafe Danby has the frame she says "Please don't" to Pike, and not to him. She takes hold of his sleeve in both hands from out in the loop, pulls when the frame shuts, and is left with the cuff.
    - She makes all the cards again by hand. The hall is on them, marked as shut, with "R. Danby" beside it.
  watchlist:
    - Everything known about her in story-0016 comes from Pike, who is telling it to Danby's sister.
    - She showed Pike that if the frame went, the loop would go in after it with the elders lying there. It came down by a step instead, and one old man broke his wrist. It held after a few of the elders had started saying it again. She has never mentioned her warning to Pike since.
    - On the day, she doubts the tapping. She notices that it goes only when Pike's does. When Pike sends a wrong signal and the right one comes back, she says that the wall may know only the one.
    - The tapping starts again after the elders recite his name. By the time Pike hears it, Iral has been calling Danby all night, and she asks Pike whether it is him. She also says that it may be only what the elders have got of him. Do not write her as certain either way.
    - She put his name on the cards because she thought that somebody ought to be saying it. Whether that started the tapping is open.
    - Her cards act through what people say aloud from them, and she cannot control what that does. No map of hers repairs anything in story-0016.
    - If Pike cuts into the sealed corner, Iral will have to write down that she told her not to. She has not said that she would stop her.
    - Her family, how she came to the route office, and what saying the hall and calling Danby have cost her are open.
```

Replace the body:

```markdown
# Nessa Iral

Nessa Iral does the Heliodrome's maps. She draws the cards that people carry to find their way
about. When she is fetched to the folded hall she has a roll of plan under one arm and numbers
inked all the way up the other. Agda Pike does not believe that she has been to bed since Deck
Three was cleared.

In *The Lie That Learned the Hallway* she leaves something off a card to keep old people safe,
and they are good at learning cards. By the next morning the hall that she left off is folding,
with four people inside it and a hundred and forty lying on the loop outside. She wants the
hundred and forty out first. In the end that means asking for a man to be left behind.

## Post-Story Status

She is sitting on the floor with her back against the sealed corner. The elders are sleeping on
the loop again, because there is nowhere else to put them. She has just counted a hundred and
thirty-nine, with the man who broke his wrist still in the infirmary. They have her new cards.
```

**What approval would leave open:** her age, her family, how she came to the route office, and what
saying the hall and calling Danby have cost her.

## 3. Choice B: Agda Pike

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Leads a crew; nineteen years with Tolliver; the signal and the thumb (PA:12, 39) | S:166-169, 185-190 | Approve. |
| "Her newest hand" (PA:11) | S:169-170, 12 | Approve. The locked summary says it. The prose gives five weeks. |
| The empty bottle; took Danby to carry (PA:40) | S:172-178 | Approve. |
| Holds the frame for a whole watch, then cannot name one (PA:41) | S:267-271, 287-288, 466-468 | Approve. |
| Refuses Danby, warns him once, and does not warn him again (PA:42) | S:275-281, 386-388 | Approve. |
| Chooses him because he will not say no (PA:43) | S:360-364, 390-392 | Approve. |
| Danby looks because she shouts (PA:44) | S:416-422 | Approve, as her own account. |
| Told the sister that it was quick, and that the cuff was caught (PA:45) | S:144-146, 394 | Approve, and add that she gave the sister the cuff. No profile says where it went. |
| The tapping over the flame (PA:47) | S:322-323, 398-400 | Approve. |
| "No other story should settle it for her" (PA:48) | S:116 | Reword to match the promotion record: that needs the author's decision. |
| "She does not say outright that she is sorry" (PA:50) | S:469-470 | **Reword. She says it once.** It is about Tolliver's signal, and that is worth recording. |
| "She does not excuse herself" (PA:50) | S:387-388 | Cut. It is a verdict, and she gives one reason that a reader could call an excuse. |
| "The frame that keeps the people outside alive" (PA:64) | S:253-258, 442-444 | **Reword. Too strong.** When the frame went, the loop dropped a step and one man broke his wrist. |
| "She does both" (PA:64-65) | S:356-363 | Reword. She hands over one to do the other. |
| Has told the sister "everything" (PA:69-70) | S:155-157, 518 | Reword to what she left out the first time. |
| Cut after him until the bottle ran out | S:435-438 | **Add.** It is why the corner is known to be bulkhead with the loop behind it. |
| Raised her hand to answer the tapping, and stopped | S:507-510 | **Add.** A later story could easily have her answer it. |
| The order for the job | S:165-166 | **Add.** It carries Brannic's name. |

**Link changes.** Add `char-0034` to `cross_refs`, because the order names her. Drop `fact-0007`
(Heliodrome Authority), because the profile does not mention it.

### Proposed text

Replace both summaries:

```yaml
summary_50: Heliodrome door cutter who puts a failing frame on the newest of her crew so that she can cut her partner out, and loses the young man who held it.
summary_200: "Agda Pike leads a maintenance crew on the Heliodrome and has worked with Wim Tolliver for nineteen years. In story-0016 she has gone back for a full gas bottle when a hall on Deck Six folds up with Tolliver and three others inside. She holds its front frame on her shoulder for a whole watch and gets three of them out. Nessa Iral asks her to go on holding it until the elders outside have been moved. That morning Pike told Rafe Danby, who is nineteen and has been with the crew for five weeks, that she was not putting him under it. Now she does, because he will not say no, and she cuts toward a tapping behind the second door. She gets Tolliver out and shouts that she has got him. Danby looks round, and the frame shuts on him. She tells his sister that it was quick. The next day she goes back and tells her what she left out."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Pike has worked with Wim Tolliver for nineteen years. The crew's signal, three taps, a wait, and two, was his invention, after a job in their first year when she nearly had his thumb.
    - The order to look for beds in the hall is made out to "A. Pike and crew", with Hedda Brannic's name at the bottom.
    - She was not in the hall because she had drawn an empty gas bottle without lifting it to check, and went back for a full one. She took Rafe Danby to help carry it.
    - She holds the front frame from second watch to third by saying over to herself what it is made of. Two days after the job she stands in front of a rack of door frames and has to ask Tolliver what they are.
    - Danby offers that morning to hold the frame, and she refuses. She tells him that whoever comes out from under it wants one foot out already. When she gives it to him later, she sees that both his feet are inside, and she does not tell him again.
    - She chooses Danby because he is the one who will not say no, and she knows that when she does it. Nessa Iral says "Please don't," and she cuts.
    - By her own account, Danby looked round because she had shouted that she had got Tolliver.
    - After the frame shuts she cuts until the bottle runs out. She goes in as far as her elbow and comes out in the loop, on the other side of the corner.
    - The day after the job she takes his sister the cuff and his last words, and says that it was quick and that the cuff was caught in the frame. The next day she comes back and says what she left out.
  watchlist:
    - She heard the tapping go on over the lit flame, which the crew is taught never to do, and decided that Tolliver was frightened.
    - Whether the tapping was ever a person is not known, and she does not know. A later story that settles it needs the author's decision.
    - When the tapping starts again she raises her hand to answer it, and stops. She is not shown to answer it or to cut into the sealed corner.
    - Story-0016 is her account, told to Danby's sister. Nobody else in it is shown to agree with it.
    - She does not ask to be forgiven. The one time that she says she was sorry, it is about Tolliver's lost signal.
    - Two days after the job her shoulder still sets if she sits down.
    - Her age, her family, and what the sister answers are open.
```

Replace the body:

```markdown
# Agda Pike

Agda Pike cuts and hangs doors on the Heliodrome. She has worked with the same partner for
nineteen years, and she says that he never let a wrong signal go by.

In *The Lie That Learned the Hallway*, a hall on Deck Six folds up with him inside it. She can
go on holding the frame that the loop outside depends on, or she can cut toward the tapping. The
second door needs both her hands, so she gives the frame to somebody else.

## Post-Story Status

She is still working. On the day of her second visit to Rafe Danby's sister, she and Tolliver had
a door to hang on the loop, and the way there goes past the sealed corner. She has now told the
sister what she left out the first time. What will be done about the corner has not been decided.
```

**What approval would leave open:** her age, her family, what the sister answers, and what is done
about the sealed corner.

## 4. Choice C: Wim Tolliver

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Work partner of nineteen years; cut out without his signal (PW:11) | S:168-169, 412-414, 454-461 | Approve as it stands. |
| Made up the signal; what it means (PW:36) | S:185-190 | Approve. |
| Behind the second door "when the hall folds, because" he sent the others out (PW:37) | S:297-299 | Reword. The clerk gives no order of events. |
| "He comes out uninjured" (PW:38) | S:413, 450 | Reword. Pike says that he is all right. |
| Knows Pike and the deck; asks for Danby (PW:38) | S:450-452 | Approve. |
| Does not know the signal; does not turn his head (PW:39) | S:454-461, 486-487 | Approve. |
| Says that he was waiting for her (PW:40) | S:463 | Approve, and add that she does not ask again. |
| "He cannot say" whether he tapped (PW:42), and "He is the only person who could tell her" (PW:58) | S:459-463, 495-500 | **Cut both. They contradict each other,** and the story says neither. The line behind the second was cut from the story on the first rescore. |
| The clerk and the floor man heard nothing (PW:43) | S:292-295, 339-342 | Approve. |
| Can still tell Pike what a frame is (PW:44) | S:467-468 | Approve. |
| "Do not give the signal back to him" (PW:45) | S:470-471 | Reword. It is an instruction and not a fact. Nobody is shown teaching him again. |
| "Particular about the job" (PW:54) | S:348 | Reword. Pike says that about the signal. |
| "One thing is missing" (PW:57-58) | S:454-471 | Reword to what Pike has found missing. |
| Knows that Danby was lost "while he was being got out" (PW:62) | S:451-452 | Reword. Pike had to tell him where Danby was. What she told him is not given. |

**Link changes.** None.

### Proposed text

Replace both summaries:

```yaml
summary_50: Agda Pike's work partner of nineteen years, cut out of a folded hall on Deck Six without the tapping signal that he invented.
summary_200: "Wim Tolliver has worked with Agda Pike on the Heliodrome for nineteen years. He made up their crew's signal, three taps, a wait, and two. In story-0016 she tells him to go on ahead into a hall on Deck Six with two floor men and a clerk. The hall has been left off the residents' route cards, and it folds up around them. Three of them are brought out first, because he had sent them on ahead of him. Pike cuts him out from behind the second door, where something has been tapping his signal since first watch. He knows her, he knows what deck he is on, and he asks where Rafe Danby is. When she taps the signal on the floor beside his hand, he looks at her to see what she wants. Two days later it comes from the sealed wall, and he does not turn his head."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Tolliver made up the signal in his first year with Agda Pike. Three taps mean here, the wait is for the other person to get their hands clear, and two mean cut.
    - He is behind the second door because he had sent the two floor men and the clerk on ahead of him. Story-0016 does not say whether that was before the hall folded or after.
    - He comes out whole, and Pike says that he is all right. He knows her, he knows what deck he is on, and he asks where Danby is.
    - He no longer knows the signal. He does not recognize it when Pike taps it beside his hand, and he does not turn his head when it comes from the sealed wall.
    - When Pike asks whether it was him, he does not know what she means. When she asks what he had been doing in there, he says that he was waiting for her. She does not ask again. Neither answer shows whether he tapped.
    - Two days after the job he can still tell Pike what a door frame is and which way up it goes.
  watchlist:
    - Whether he tapped until the signal was used up, or never tapped and came out short all the same, is left open on purpose.
    - The clerk, and the one floor man who could talk, heard no tapping. The clerk thought that they had been in there for ten minutes.
    - Nobody is shown teaching him the signal again. Pike had thought that he could do the frames and she would do the tapping.
    - Whether he has lost anything else is not said.
    - Pike had to tell him where Danby was. What she told him, and what he makes of it, are open. So are his age and his family.
```

Replace the body:

```markdown
# Wim Tolliver

Wim Tolliver hangs doors with Agda Pike. He was proud of the signal that he made up for the crew,
and everybody who joins it is taught it. Pike says that he never let a wrong one go by.

In *The Lie That Learned the Hallway* he is the person she cuts for. She gets him out, and she
says that he is all right. The signal is the one thing that she has found missing.

## Post-Story Status

He is back at work with Pike, two days after the job. She sends him to get his tea before she
goes up to see Rafe Danby's sister.
```

**What approval would leave open:** whether he tapped, whether he has lost anything else, what he
has been told about Danby, his age, and his family.

## 5. Choice D: Rafe Danby

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Nineteen; five weeks; carries (PR:11-12, 37) | S:169-170, 190 | Approve. |
| Lives with his sister behind a blue door at forty-seven (PR:12, 37) | S:182, 377-382, 431-432 | Approve. The home is an inference, and a safe one. |
| "He gets lost often" (PR:12) | S:175-176 | Reword. He was lost twice in one week. |
| Not in the hall; finds it again (PR:38-39) | S:174-178, 194-202 | Approve. |
| Offers, is refused, and does not remind her (PR:40) | S:275-281, 368 | Approve. |
| Five minutes; the order in which the door goes (PR:41) | S:396, 402-408 | Approve. |
| Looks round "because Pike has shouted to him" (PR:42) | S:416-422 | Reword. She shouted, and not to him. |
| "The last thing anybody hears from him" (PR:12) | S:431-432, 480-484, 495-505 | **Reword. This would settle the tapping.** They are his last words. |
| Lost and not known to be dead (PR:45) | S:435-438, 447-448, 475-476 | Approve, and move the hall's own sheet here. Add that he is on another sheet, so nobody concludes that he was never recorded. |
| The tapping (PR:46) | S:476-484 | Approve. |
| "He does not have the door" (PR:47) | S:518-519, 118 | Reword to what Pike thinks. |
| "Picks up the crew's tapping signal in about a minute" (PR:57-58) | S:188-190 | Reword. She says that of everybody who joins. |
| Gloves off "before anybody has finished asking" (PR:60-61) | S:362-366 | **Reword.** They are coming off before she asks at all. |
| Where the wall or the elders could have got the signal | S:181, 283-285, 497, 502-504 | **Add.** He tapped it on that door and on the banister. |
| His sister taps, and Pike knows the wait | S:528-530 | **Add** a guard. It is easy to read as proof. |

**Link changes.** None.

### Proposed text

Replace both summaries:

```yaml
summary_50: Nineteen-year-old carrier on Agda Pike's crew, lost in a wall on Deck Six while he holds up its corner by describing his sister's front door.
summary_200: "Rafe Danby is nineteen, and he has been carrying for Agda Pike's maintenance crew on the Heliodrome for five weeks. He was lost twice in his last week, and both times he told Pike that he had only gone a different way. In story-0016 he finds the folded hall after Pike has walked straight past it. He offers to hold the frame and is told that he is too new, and he spends the morning helping elders up the stairs. Then she puts the frame on his shoulder so that she can cut her partner out. He does not know what a frame is made of, so he says the front door of the home that he shares with his sister, and the frame stands straighter than it did for Pike. The door wears away as he says it. When Pike shouts that she has got her partner, he opens his eyes to look, and the frame shuts on him. His last words are a message to his sister that he is not lost."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - Danby is nineteen, as old as the crew's signal, and has been on the crew for five weeks. He lives with his sister, behind a blue door at forty-seven, on a deck that story-0016 does not name. She let him pick the blue.
    - He was not in the hall when it folded, because Pike had taken him with her to carry a gas bottle.
    - He is the one who finds the hall again. He knows the place by the way an old man's feet are lying.
    - He asks to hold the frame that morning, and Pike refuses. She tells him what the danger is when somebody comes out from under it, and he does not remind her of that later.
    - He holds the front frame for about five minutes by saying his sister's door aloud. The seven goes from the description first, and then the handle, and then the dent. At the end he has only the color.
    - He is lost when he opens his eyes and looks round, after Pike shouts that she has got Tolliver.
    - His last words are a message for his sister. Pike gives them as "Tell my sister I'm not lost."
  watchlist:
    - He is lost and not known to be dead. No body is found. The route cards give his name at the sealed hall. The hall's own sheet says that four went in and four came out, because he never went in. He is on another sheet, with the gas bottle.
    - Something taps the crew's signal in the sealed wall after the elders recite his name there. Whether it is him is left open on purpose.
    - He had tapped that signal on the hall's door that morning, and on the banister with the elders on his arm. The wall or the elders could have got it from him. That is one explanation and not the answer.
    - Pike does not think that he would know his sister's door now, because he had got down to the blue.
    - At the end his sister taps three on her table and leaves a wait, and Pike says that that is how long he leaves it. It does not show who or what is tapping.
    - His sister is not named, and what she decides is not shown. The rest of his family is not mentioned.
```

Replace the body:

```markdown
# Rafe Danby

Rafe Danby carries for a maintenance crew, and he has been doing it for five weeks. He taps the
crew's signal on the bottle, the rail, and people's doors, and at home he has been driving his
sister up the wall with it.

In *The Lie That Learned the Hallway*, Agda Pike needs somebody to take the corner of a deck on
his shoulder. He is taking off his gloves before she asks.

## Post-Story Status

He is somewhere behind the sealed corner on Deck Six, or he is gone. The new route cards are the
only thing Pike has seen that says where he is.
```

**What approval would leave open:** whether he is alive, whether he is the one tapping, his sister's
name, what she decides, and the rest of his family.

## 6. Choice E: an addition to the Heliodrome's file

`atlas/Heliodrome.md` is canonical and stops at story-0014. It says that Deck Three was emptied, and
not where its people went. This choice adds two paragraphs at the end of its last section and
`story-0016` to `cross_refs`. Nothing already in the file changes, including its `memory_density`.

```markdown
The people of Deck Three are moved again afterward. *The Lie That Learned the Hallway* finds a
hundred and forty of them on mattresses around the west loop of Deck Six, still saying the
station over to one another in the evenings. A hall of sixteen rooms off that loop had been left
off their route cards, because its floor had started to go soft. They recited the cards and
passed over it, and the next morning it folded up behind its door. The four people inside were
brought out. The hall is gone, and Rafe Danby, who was holding up its frame, is lost. Its corner
is bulkhead now, and the loop has come down there by a step. Something taps in that corner, and
the story leaves open what it is.

A maintenance crew can keep a failing frame up by putting a person under it who says what it is.
Jacks do not hold. Danby did not know what the frame was, and he held it by saying a door that he
did know. What the person says is used up in the saying.
```

| Claim | Evidence |
|-------|----------|
| Moved again, to the west loop on Deck Six; a hundred and forty | S:161-164 |
| Still reciting in the evenings | S:232-234, 476-478 |
| Sixteen rooms, soft floor, left off the cards, passed over | S:165, 227-230, 236-240 |
| Folded the next morning with four inside, and all four came out | S:172-174, 192-207, 447 |
| Danby, the bulkhead, and the step | S:424-438, 442-443, 482-484 |
| The tapping is open | S:116, 495-505 |
| A person can hold a frame; jacks cannot; Danby said a different door; what is said is used up | S:118, 260-271, 373-384, 405-408, 466-468 |
| Crews do this as a practice | S:273, 278-280 |

**The second paragraph is separable.** It puts in a general file something that two of the story's
readers pointed out was recorded only with this story: that one person can hold up part of a building
by saying what it is. It fits section 7.7 of the bible, because the hold is paid for. If you would
rather keep it inside the story, approve the first paragraph alone.

No map plate changes. `design/map/CARTOGRAPHIC_BRIEF.md` (Q29) keeps the station's interior uncharted.

## 7. Dependencies and test run

`npm run report:impact -- --id <id> --include-mentions` was run for all five entries, and names and
IDs were searched by hand across the repository.

- **Dependents of the profiles:** each other and story-0016, and nothing else.
- **Hedda Brannic's profile** is canonical and does not mention story-0016. Her name on the order
  agrees with it. No change is proposed.
- **Linnet Ivar's profile** says that where she lives now is open. Story-0016 does not say whether she
  is one of the hundred and forty, and neither does this review.
- **Governing files:** no proposed claim contradicts `bible/`, `mechanics/`, `lore/`, or the
  Authority's file.

For the test, the proposed text was applied to scratch copies of the repository.

| Copy | Result |
|------|--------|
| A, B, C, or D alone (four copies) | `lint` and `check` pass, with 0 hard failures and 0 soft warnings |
| A, B, C, and D | Same |
| A, B, C, D, and E | Same, and the map data test passes |
| Text of A to D only, all still speculative | Same |


## 8. Author decisions

| Choice | If approved | If deferred |
|--------|-------------|-------------|
| A | Section 2 text; `metadata.status: canonical` | Stays speculative |
| B | Section 3 text; `metadata.status: canonical` | Stays speculative |
| C | Section 4 text; `metadata.status: canonical` | Stays speculative, and still contradicts itself |
| D | Section 5 text; `metadata.status: canonical` | Stays speculative, and still leans on the open question |
| E | Section 6 text added to a canonical file | The Heliodrome's file does not say where the elders went |

Approval makes a profile primary canon within its stated limits. It would also update the
provisional register and the editorial plan, and rebuild the generated files.

## 9. Approval and implementation

On December 24, 2026, asked whether to apply all four corrected profiles, mark them canonical, and
add both Heliodrome paragraphs, the author answered: **"Approve all five"**.

| Choice | Applied |
|--------|---------|
| A | Section 2 summaries, `continuity` block, body, and link changes; `metadata.status: canonical` |
| B | Section 3 summaries, `continuity` block, body, and link changes; `metadata.status: canonical` |
| C | Section 4 summaries, `continuity` block, and body; `metadata.status: canonical` |
| D | Section 5 summaries, `continuity` block, and body; `metadata.status: canonical` |
| E | Both paragraphs in section 6, and `story-0016` in `cross_refs` |

- The text is as proposed, and the five files are identical to the tested copies. IDs, names, tags,
  and creation dates did not change.
- `docs/governance/provisional_profiles.md` and `docs/EDITORIAL_REVISION_PLAN.md` now record the
  approvals.
- No manuscript, event, mechanics, lore, lexicon, faction, or map file changed.

Approval covers the stated limits only. The open points listed at the end of sections 2 to 5 are
still open. What is tapping in the wall is one of them.
