# Claim review: Indre Lowry, Mira Calvent, Dorit Calvent, Nell Tamm-Harrin, and Cut Note

**December 25, 2026. The author approved all six choices, and they are applied.** Section 10 is
the record. Sections 1 to 9 are the review as it stood before the decision, so quoted profile
text and line numbers there mean the earlier files.

| Choice | Entry | Status at review | Recommendation |
|--------|-------|--------|----------------|
| A | `char-0041` Indre Lowry | speculative | Approve with the text in section 2 |
| B | `char-0042` Mira Calvent | speculative | Approve with the text in section 3 |
| C | `char-0043` Dorit Calvent | speculative | Approve with the text in section 4 |
| D | `char-0044` Nell Tamm-Harrin | speculative | Approve with the text in section 5 |
| E | `term-0037` Cut Note | draft | Approve with the definition in section 6 |
| F | `fact-0006` Remembrancers of Solace | canonical | Optional: add the paragraph in section 7 |

None of the first five should be approved as it stands. Most claims hold. The worst errors are about who
said and knew what, which is what this story turns on. Dorit's profile has her tell Nell to use the
stone, and the word that she sent was for Indre. It also says that nothing shows she knows whose memory
she bought, and Nell has just told her. Mira's has her say that Joan was there, and she gives no name.
Indre's leaves out that she took the child in the stone for another Mira. The choices are independent.

## 1. Scope and method

Reviewed at `main` commit `b96439f`. The source story is primary canon, so
[the source-first policy](../governance/source_first_approvals.md) now allows a separate review of what
each linked entry claims. The story and all five entries were read in full. Every claim was checked
against the locked prose first, then the story's locked frontmatter, then the other sources below.

| Key | Source |
|-----|--------|
| S | [The Tuner of Last Lights](../../stories/short_story/the_tuner_of_last_lights/manuscript.md) |
| H | [The Halix Aftermarket](../../stories/short_story/the_halix_aftermarket/manuscript.md) |
| M | [Memory Economy](../../lore/MEMORY_ECONOMY.md) |
| PI | [Indre Lowry](../../characters/Indre_Lowry.md) |
| PM | [Mira Calvent](../../characters/Mira_Calvent.md) |
| PD | [Dorit Calvent](../../characters/Dorit_Calvent.md) |
| PN | [Nell Tamm-Harrin](../../characters/Nell_Tamm-Harrin.md) |

**Approve** means the locked text supports the claim. **Reword** means part of it is wrong, too broad, or
a verdict the story does not give. **Cut** means it should go. **Add** means the story establishes
something that the entry leaves out and later work could get wrong.

**A limit on this review.** I rebuilt S and wrote all five entries in the same working session, so
agreement between them is weak evidence.

**A second check.** Before this review was finished, a new AI reader compared every proposed sentence with the
story, without seeing the tables below. It checked about 180 sentences and reported fourteen that were
wrong, too broad, or easy to misread. All fourteen were mine. The worst had Dorit tell Nell to give Mira
the stone, which came straight from the current profile. I had already corrected one, and I corrected the
rest. On two of them the reader wanted more left open than the story's locked continuity notes allow, and
there I followed the notes.

The reader then checked the 46 sentences that had changed, with those notes in hand, and faulted six.
Four are corrected. The other two say that Mira dies frightened. The reader wanted that softened, because
the prose only implies it, but the story's locked event record says it outright, so it stays. The reader
also showed that the notes support a line about the stone that I had cut from Mira's profile, and it is
back in narrower words. The five passages changed after that second pass have not been read again.

## 2. Choice A: Indre Lowry

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Tuned stones for the dying for twenty-two years (PI:11) | S:119-120, 343, 470 | Approve. |
| "at a Remembrancer hospice" for all twenty-two (PI:11) | S:195-199, 258 | **Reword.** The text gives the years of work and not the years in this house. She trained in another one. |
| Stops "because she will not enjoy what somebody was hurt for, and so she does not find out whose memory it is" (PI:11) | S:161-165 | Reword. She decides it was another Mira's. That mistake drives the story, and the profile leaves it out. |
| "gives her real reason" when she refuses the second time (PI:11) | S:206-208, 403-407 | **Reword.** She had already told Dorit that somebody was hurt for it. What Nell gets is that the danger is not the reason. |
| Hearing; feels a stone in jaw and teeth (PI:36) | S:116-119, 149-150 | Approve, with "the bones of her face". |
| "Three times before this stone" (PI:37) | S:156 | Approve. |
| Five seconds of forty, against her own teaching (PI:38) | S:158-162 | Approve. |
| "In that house the tuner decides"; asked for the rule herself (PI:39) | S:258-259 | Approve, and say that she cannot be overruled. |
| Danger is true "but it is not why she refuses" (PI:40) | S:195-208 | Reword. Dorit asks, and Indre does tell her the other reason. |
| Has never told the dying anything that was not so; tells Mira that she is not the one being called (PI:41) | S:333-346 | Reword. The caller is Indre's mother in the courtyard talk, not the voice in the stone. |
| Does not listen to the rest of it (PI:59) | S:472-489 | Reword. She does, in the morning. |
| "I'd know" (PI:42) | S:405-407 | Approve. |
| "the story does not excuse her or rescue her" (PI:44) | None | **Cut.** This is a verdict on the story and not a fact about her. |
| Has heard that stones go quiet before they fail; the quiet is not settled (PI:45) | S:195-196, 371-374, 470-472 | Approve, and say that settling it needs the author's decision, as `agents/canon_promotion_review_agent.md` section 10 does. |
| "What she says to Dorit after the last line" is open (PI:46) | S:507-511 | Approve, and record that she reaches for the line and stops. |
| "thirty-one stones", each with a name (PI:57) | S:170 | Reword. There are thirty-one others that night. |
| Never lived anywhere with a ground | S:143-144 | **Add.** |
| The stone that let go in the house where she trained | S:195-199 | **Add.** It is why she takes the quiet for danger. |
| Does not wake Nell or tell her about the stone; does tell Mira | S:246-247, 280-281, 315-318, 362-363 | **Add.** |
| The courtyard | S:320-328, 333-336, 350-355 | **Add.** It is talk, and a later story could easily make it a stone. It works, until she says that the call was not for Mira. |
| The stone softens a tray and eats through an apron | S:167-168, 466-467 | **Add.** The danger is real, though it does not let go. |
| Opens Mira's fingers, and Mira holds on | S:371-374 | **Add.** "By force" (PI:42) is my phrase. The text gives the action. |

**Link changes.** Add `char-0043` and `char-0044` to `references`, because her invariants depend on what Dorit
and Nell do.

### Proposed text

Replace both summaries:

```yaml
summary_50: "Hospice tuner who will not use a stolen memory stone, takes it out of a dying woman's hand, and learns in the morning that it was hers."
summary_200: "Indre Lowry tunes memory stones for the dying at an unnamed Remembrancer hospice. She has done the work for twenty-two years. In story-0003 she hears that a stone sent for Mira Calvent was cut from somebody by force. She has the ring off after five seconds of forty. She will not hear the rest, because somebody was hurt for it, and she takes the child in it for another Mira. She refuses it to Mira's daughter on the line. When Mira's great-niece, Nell, puts it in Mira's hand and the note stops, Indre thinks that the stone is about to fail, and takes it out again. The note comes back. Later she admits to Nell that the danger is not the reason. Nell says that Mira would never know, and Indre says that she would. Mira dies frightened. In the morning Indre hears the stone through."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - "Her ordinary hearing is failing. She feels a stone in her jaw and the bones of her face before it turns into sound."
    - "She has never lived anywhere that had a ground. She knows the smell of grass only from other people's stones."
    - "In the house where she trained, twenty-five years ago, a cut stone was put to a dying man. It went quiet and then let go, and the room had to be walled up. That stone was the size of an egg, which she does not tell Dorit."
    - "She had heard the cut three times before this stone."
    - "She tells the novices to hear a stone through. She stops this one after five seconds of forty, and takes the child in it for another Mira."
    - "In the hospice where she works, the tuner decides whether a stone is used. She cannot be overruled, or asked for her reasons before the morning. Indre got the Remembrancers to agree to that."
    - "She tells Dorit Calvent that cut stones are not safe and, when Dorit asks for the other reason, that somebody was hurt for this one. The danger alone would not have stopped her."
    - "Dorit asks her to wake Nell Tamm-Harrin. She thinks that it can wait until the morning, and she does not tell Nell that there is a stone. Nell wakes by herself and hears of it from Dorit. Indre does tell Mira, who understands only that the answer is no."
    - "She tells Mira about the courtyard where she played as a child. It is only talk, and no stone is made of it. It calms Mira, and the room draws nearly back."
    - "In twenty-two years she has not told a dying person anything that was not so. When Mira asks whether she is the one being called in from the courtyard, Indre says no, it was her own mother calling her. Mira's panic comes back then, before the stone is in her hand."
    - "When the note stops in Mira's hand, she takes it for the quiet that comes before a stone lets go. She takes hold of Mira's wrist, opens her fingers, and takes the stone out. Mira holds on. In Indre's pocket the note begins again."
    - "Later she tells Nell that the danger is not the reason. Nell says that Mira would never know that it was somebody else's, and Indre says, \"I'd know.\""
  watchlist:
    - "She is right that the memory was stolen, and wrong about whose it was. She does not hear all of it until Mira is dead."
    - "Why the note stopped in Mira's hand is not settled. Nobody has ever told Indre what a cut stone does in the hand it came out of. A later story that settles why it stopped needs the author's decision. As Indre understands it, a cut memory does not go back."
    - "The stone does do some damage. It softens her enamel tray, and by morning it is most of the way through her apron. It does not let go."
    - "After Dorit is told what the stone was, Indre puts out her hand for the line and puts it down again. What she says next, and whether she goes on working, are open."
    - "Her age, how long she has worked in this house, and the name of the house where she trained are open."
```

Replace the body:

```markdown
# Indre Lowry

Indre Lowry tunes stones for people who are dying. She carries the ring on her belt. On the night of the story
there are thirty-one other stones on the shelf above her bench, each with a name on it.

In *The Tuner of Last Lights* she recognizes a stolen memory at once, and she does not listen to the rest of it
until Mira Calvent is dead. She is right that it was stolen.

## Post-Story Status

She has heard all forty seconds. When the story ends she is standing beside Nell Tamm-Harrin in room twelve, and
Dorit Calvent is on the line.
```

**What approval would leave open:** what she says to Dorit next, whether she goes on working, her age, how long she has worked in this house, and why the note stopped.

## 3. Choice B: Mira Calvent

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Eighty-three; four in the grass; Joan found her (PM:11, 36, 37) | S:128, 299, 450-453, 475-480 | Approve. |
| "in the same words" (PM:11) | S:221, 453-454 | Reword. She told it "the same to everybody". |
| Found on the stairs after a fall; has not told it since (PM:11) | S:460-462 | Approve, as what Nell says. |
| "says that Joan was there" (PM:11) | S:384 | **Reword.** She says "She was there" and gives no name. |
| Forty seconds, from Joan's voice to being led away (PM:38) | S:475-491 | Approve, and add that the rest of the afternoon was left to her. |
| Does not know the story when Nell asks (PM:39) | S:460-461 | Approve. |
| "Oh"; "She was just there" (PM:40) | S:367, 384 | Approve. |
| Tells Nell that she is not Joan (PM:41) | S:386-391 | Approve. |
| "She dies calling for her" (PM:11) | S:393-394, 411-412 | Reword. By the end she has no voice left. |
| Dies frightened; nineteen steps, six on the plan (PM:42) | S:251, 393-394, 411-415; the story's locked event record | Approve, and add that the room is still drawn out in the morning. |
| The man who came about the vents (PM:44) | S:454-455 | Reword. Nell names him only as somebody Mira told it to. |
| "The stone does not bring anything of her back" (PM:46) | The story's locked continuity notes | Reword to what the notes say. Nothing that was taken is given back. |
| Fall and theft "came in the same winter" (PM:45) | S:128-129, 461-462 | **Reword.** The text dates the fall. It does not date the theft. |
| "Mira Calvent had one story" (PM:55) | S:220-221 | Approve. |
| "She died just before the lights came up" (PM:62) | S:411 | Approve. |
| Joan's line was invented to stop her crying | S:455-456, 484-485 | **Add**, as Joan's own account passed on by Nell. |
| Six weeks in the room, quiet for the first month | S:129, 265-267 | **Add.** |
| Asks Dorit if she has found her yet | S:237-238 | **Add.** |

**Link changes.** Add `char-0043` to `references`, because the stone reaches Mira through Dorit.

### Proposed text

Replace both summaries:

```yaml
summary_50: "Hospice patient who dies after calling for her sister until her voice is gone. The memory of her sister finding her in a field, when she was four, has been cut out of her."
summary_200: "Mira Calvent is eighty-three when she dies at an unnamed Remembrancer hospice in story-0003. When she was four she was lost for hours in grass that was over her head, until her sister Joan came through and took her hand. She told that story to everybody, always the same way, and the two of them used to do it together at parties. She has not told it since a fall the winter before. Forty seconds of it have been cut out of her and sold: Joan calling her name, and finding her. At the hospice she is frightened at night. She says that it has got too high and that she cannot see over it, and she asks for Joan. On her last night she holds the stone for a moment, and it is taken from her. She calls for Joan until she has no voice left, and she dies frightened."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - "She dies at eighty-three. Dorit Calvent is her daughter. Joan, who has been dead eleven years, was her older sister, and Nell Tamm-Harrin is Joan's granddaughter."
    - "She was four when she was lost in the grass. She had lost a shoe, and she had given up shouting because it made the place bigger."
    - "Joan told her that she had not been lost, and that she could see the grass moving. In the stone she also says, \"I could see you the whole time,\" which Nell's version leaves out. Mira believed her. By Joan's own later account, as Nell gives it, Joan had seen nothing and said it only to stop Mira crying."
    - "The memory that was cut is forty seconds long. In it Joan calls her, finds her, and leads her away. The rest of the afternoon was left to her."
    - "By her last night she has been in room twelve for six weeks. After the first month she began to be frightened at night, and when she is frightened the room draws out."
    - "The week before she dies Dorit rings, and Mira asks her if she has found her yet. When Nell first comes and asks for the grass story, Mira does not know what she means."
    - "When she holds the stone she says \"Oh\" in an ordinary voice. She holds on when it is taken. Then she says, \"She was just there,\" and does not say who."
    - "After that she is not taken in by Nell doing Joan's voice, and tells her so."
    - "She calls for Joan until she has no voice left. The room is nineteen steps long when she dies. On the plan it is six. It is still drawn out after lights-up."
  watchlist:
    - "Who cut the memory out, when, and how are open. Nell mentions a man who came about the vents only as somebody Mira told the story to. Do not make him the thief without the author's decision."
    - "Whether the theft had anything to do with her fall, or with her illness, is not stated."
    - "Whether Mira ever knew that Joan had not seen the grass move is open."
    - "She does not get the memory back. What becomes of the stone is open."
```

Replace the body:

```markdown
# Mira Calvent

Mira Calvent had one story, and she told it at parties with her sister. She was lost in the grass, and then
she wasn't.

In *The Tuner of Last Lights* somebody has taken the second half.

## Post-Story Status

She died just before the lights came up. Her room is still drawn out, and the stone is on the bare mattress.
```

**What approval would leave open:** who cut the memory out, when and how, whether the theft had anything to do with her fall or her illness, and what becomes of the stone.

## 4. Choice C: Dorit Calvent

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Runs a canteen in a breaker's yard; the lane is shut (PD:11) | S:130-132, 188-189 | Approve. |
| A stone with her mother's name in it; only one (PD:11) | S:181, 227-229 | Approve. |
| Paid with her mother telling her a story (PD:11, 36) | S:217-223 | Approve. |
| The other tellings went "because her mother always told the same story in the same words" (PD:11) | S:220-222 | Reword. This is her own account, and "in the same words" goes past it. |
| Short papers; Indre tells her it was cut (PD:35) | S:183-187 | Approve. |
| The hurt is done; "you never touched it" (PD:37) | S:210-211, 243-244 | Approve, and record that she is sorry for whoever it was. |
| Never allowed to hear the stone (PD:38) | S:434-435 | Approve. |
| Her last line "shows that she knows which memory she sold" and not "whose memory she bought" (PD:40) | S:503-505, 510-511 | **Reword.** The first is suggested. On the second, Nell has just told her, and what is not shown is whether she took it in. |
| What she gave up does not come back, and the story "will be new to her" (PD:41) | S:510-511; the story's locked continuity notes | Reword. The notes say that she does not recover it. The rest is a guess about what happens next. |
| "The dealer and the station are not named" (PD:42) | S:187-189 | Reword. The text gives a yard and no station. |
| "for ten minutes at a time" (PD:52) | S:177-178 | Reword to "ten minutes or so". |
| Tells Nell to use the stone (PD:11) | S:362-363 | **Reword.** The word that she sends is for Indre: "you're to give it to her." Nell does it herself. |
| Not told that Mira held the stone | S:430-435, 503-505 | **Add.** The text does not show anybody telling her, and a later scene would turn on it. |

**Link changes.** Add `char-0041` and `char-0044` to `references`, because Indre refuses her and Nell acts for her.

### Proposed text

Replace both summaries:

```yaml
summary_50: "Canteen manager who sells her memory of her mother's one story to buy her mother a stone, not knowing that the stone holds the same story."
summary_200: "Dorit Calvent runs the canteen in a breaker's yard. In story-0003 her mother, Mira, is dying in a hospice that she cannot reach, because the lane is shut. She has asked a dealer for a stone with her mother's name in it, and there was only one. He wanted a memory of hers for it, and she gave him her mother telling her a story in bed. By her account it was meant to be only the one night, but her mother always told the same story in the same way, and every other telling came up with it. She still has the lamp, and her mother's mouth moving. When Indre Lowry refuses to use the stone, Dorit sends word by Mira's great-niece, Nell, that Indre is to give it to Mira, and Nell puts it in Mira's hand herself. In the morning she is told that it is the grass story, and she asks how it goes."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - "She is Mira Calvent's daughter. She runs the canteen in a breaker's yard, four hundred dinners a day."
    - "She got the stone onto the last courier through. The lane is shut to her, and she never reaches the hospice."
    - "She asked for a stone with her mother's name in it, said nicely. The dealer had to ask all round, and there was only the one."
    - "She asked the dealer why it was not dearer, and he said that it had short papers. He would not let her hear it. Indre is the one who tells her that it was cut out of somebody."
    - "She paid with one of her own memories. She remembers that there was a story, the lamp, and her mother's mouth moving, and she does not remember a word of it."
    - "She is sorry for whoever was hurt, and she wants the stone used all the same. She tells Indre that it has been done and cannot be put back, and that in the morning Indre will be able to say that she never touched it."
    - "Later the same night, as Nell Tamm-Harrin reports it, she says that Indre is to give Mira the stone. The call is not shown. Nell puts it in Mira's hand herself."
  watchlist:
    - "Her last lines suggest that she understands the grass story to be the one that she sold. Nell has just told her that the stone held Mira and Joan themselves. Whether she has taken that in is not shown."
    - "Nobody is shown telling her that Mira held the stone, or that it was taken away again."
    - "That one telling took all the others with it is her account of what happened to her. The story does not offer it as a rule about selling memories."
    - "She does not recover the story. When story-0003 ends she still cannot say how it goes, and nobody has told her yet."
    - "The dealer and the yard are not named. Do not place either at Halix without the author's decision."
    - "Whether she forgives anybody is open."
```

Replace the body:

```markdown
# Dorit Calvent

Dorit Calvent is never in the room. She is a voice on a line that opens two or three times in a night, for ten
minutes or so.

In *The Tuner of Last Lights* she wants her mother not to be frightened, and she has already paid for it.

## Post-Story Status

She has had the news from Nell, and she has been told that the memory was the grass one. The story ends on her
question.
```

**What approval would leave open:** the dealer, the yard, whether she takes in what Nell tells her, and whether she forgives anybody.

## 5. Choice D: Nell Tamm-Harrin

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| Eleven days, three ships; her gran was Mira's sister (PN:11, 35) | S:273-277, 299 | Approve. |
| Winds the bed down because Mira says that it is too high (PN:11) | S:277-278, 464 | Approve, and record that she misunderstood. |
| "Drift Clade on her father's side" (PN:35) | S:274-275; the story's locked `cross_refs` | Reword to "clade", which is the prose. The link to `fact-0004` stays. Add that she is very lightly made. |
| Met Mira perhaps a dozen times (PN:36) | S:276 | Approve. |
| "For a week it mostly works" (PN:37) | S:300-301, 386-391 | Approve. |
| "Knows the grass story by heart" (PN:38) | S:450-456 | Reword. She knows how it goes. |
| Joan "admitted to having made up the end of it" (PN:38) | S:455-456 | **Reword.** Joan said that she had not seen the grass move. The finding was real. |
| Never says the line to Mira (PN:39) | S:462-463 | Approve. |
| "She does not know what Dorit paid" (PN:41) | S:503-505 | Reword. The text does not say. Nothing shows that she knows. |
| "came because somebody ought to" (PN:51) | S:275-277 | Reword to the reason the text gives. |
| "She reads in the visitor's chair" (PN:51) | S:273 | Reword. She is asleep in it, with a book. |
| Dorit tells her about the stone; she puts it in Mira's hand (PN:11) | S:330-331, 362-363 | Approve, and put it in the invariants. |
| "You said you'd know" | S:497 | **Add.** What she thinks of Indre is open. |

**Link changes.** Add `char-0041` and `char-0043` to `references`, for the same reason.

### Proposed text

Replace both summaries:

```yaml
summary_50: "Clade great-niece who sits with Mira Calvent, puts the stone in her hand, and in the morning is the one who knows what is in it."
summary_200: "Nell Tamm-Harrin travels eleven days on three ships to sit with her great-aunt, Mira Calvent, because her gran, Joan, was Mira's sister. In story-0003 she winds the bed down every evening, because Mira says that it is too high, and she does her gran's voice when Mira asks for Joan. Dorit Calvent tells her about the stone. She puts it in Mira's hand, and Indre Lowry takes it away. She asks for it once more, and does not ask again after Indre tells her why. In the morning she asks Indre what the girl in the memory says, and tells her how the story goes. She had asked Mira for that story on her first day, and Mira had not known what she meant. So when she did Joan's voice, she left out the line about the grass."
```

Replace the `continuity` block:

```yaml
continuity:
  invariants:
    - "She is clade on her father's side, and very lightly made. Joan, her gran, was Mira's older sister."
    - "She had met Mira perhaps a dozen times before she came."
    - "All week she does Joan's voice for Mira, brisk and a little cross, and on the whole it works. After Mira has held the stone, it does not."
    - "She knows how the grass story goes. She also knows, because Joan once said so, that Joan had not seen the grass move and said it only to stop Mira crying."
    - "She never says that line to Mira. She thought that if Mira had lost it, it would only upset her."
    - "When Mira said that it was too high, Nell thought that she meant the bed."
    - "Indre does not tell her that there is a stone. Dorit does, on the line. Nell puts it in Mira's hand, and Indre takes it out again."
    - "Later she tells Indre that the stone did no harm, and that Mira would never know that it was somebody else's."
  watchlist:
    - "Nothing shows that she knows what Dorit paid for the stone. She tells Dorit that she will know the story the second she hears it."
    - "In the morning she says to Indre, \"You said you'd know.\" What she thinks of Indre after that is open."
    - "Her age, which clade her father came from, and what she reads are open."
```

Replace the body:

```markdown
# Nell Tamm-Harrin

Nell Tamm-Harrin came because her gran would have wanted to know why not. She falls asleep in the chair with a
book shut on her thumb to keep the place.

In *The Tuner of Last Lights* she knows the grass story all week, and does not know that anybody needs it.

## Post-Story Status

She is in room twelve with the ward line in her hands. She has just told Dorit Calvent that she will know the
story at once, and Dorit has asked how it goes.
```

**What approval would leave open:** her age, her clade, what she reads, and what she thinks of Indre in the end.

## 6. Choice E: Cut Note

| Claim | Evidence | Disposition |
|-------|----------|-------------|
| The name | H:248-249 | Approve. "Cut note" is used once, in story-0015. Story-0003 has the note and "the cut", and does not join the words. |
| A thin extra tone under the memory | S:147, 380-381 | Approve. |
| It is at the edge, where the memory tore | S:152-155 | Approve. |
| Polishing does not remove it | S:154-155 | Approve. |
| "Listeners call the damage 'the cut'" | S:154-156 | Reword. The text says "the trade", and what it names is something heard. |
| Shows force and not whose memory it was | S:164-165, 437-438, 493-495 | Approve. The whole story depends on the second half. |
| Silence proves nothing | H:247-249 | **Add.** Without it, a later story could use a quiet stone as proof of consent. |
| Unsteady, and bad for what is next to it | S:167-169, 466-467; M:66-68 | **Add.** |

**A rule that bears on this.** `docs/STYLE.md` section 12 says that a device does not certify sincerity,
consent, or truth unless a mechanics document establishes it. No mechanics document covers the note. I
think the definition stays inside the rule. The note is damage left in a stone by taking the memory out
by force, which `lore/MEMORY_ECONOMY.md` section 2 already describes, and two primary stories hear it.
The added sentence about silence keeps it from being used the other way round, to prove consent.

### Proposed definition

```text
The thin extra tone by which a trained listener knows that the memory in a stone was taken by force. It comes from the edge of the memory, where it tore, and it can be heard under the rest. Polishing does not remove it. The trade calls it "the cut." The note shows that the memory was forced. It does not show whose memory it was, and silence does not prove that a memory was freely given. Cut stones are unsteady, and they can damage what is next to them.
```

`canonical_source` would move to story-0003, where every detail but the name comes from, and
`first_appearance` stays The Halix Aftermarket. The source comments would give line numbers for both.

**What approval would leave open:** whether anybody but a tuner can hear it, whether it can be faked or
removed, whether a court or registry would accept it, and what a cut stone does in the hand it came out
of. The last is left out of the definition on purpose. S shows it once and gives no rule (S:369-381, 470-472).

## 7. Choice F: an addition to the Remembrancers' file

`factions/Remembrancers_of_Solace.md` is canonical and stops at story-0007. This choice adds one
paragraph at the end, and `char-0041` and `story-0003` to `cross_refs`. Nothing already in the file changes.

```markdown
*The Tuner of Last Lights* (story-0003) is set in another house of the order, which the story does not name. It is not Solace Hospice. In that house the tuner decides whether a memory stone is used, and cannot be overruled or asked for reasons before the morning. Indre Lowry, who tunes there, got the house to agree to that. Nothing shows that the order does the same anywhere else.
```

| Claim | Evidence |
|-------|----------|
| Another house of the order, unnamed | S:258; the story's locked continuity notes |
| Not Solace Hospice | The same notes; `docs/governance/provisional_profiles.md` |
| The tuner decides, and Indre got them to agree | S:258-259 |

It is optional. The file already says that Solace Hospice's practice is not a rule for the whole order,
and this says the same of the second house. Without it, a later writer could take Indre's rule for doctrine.

## 8. Dependencies and test run

`npm run report:impact -- --id <id> --include-mentions` was run for the four profiles, and names and the
term were searched by hand across the repository.

- **Dependents of the profiles:** each other and story-0003, and nothing else.
- **Uses of the term:** no story or profile links to `term-0037`. "Cut note" is in story-0015 once.
- **Governing files:** no proposed claim contradicts `bible/`, `mechanics/`, or `lore/`.
- **Nell's build** agrees with the light frames in `factions/Drift_Clades.md`.

For the test, the proposed text was applied to scratch copies of the repository.

| Copy | Result |
|------|--------|
| A, B, C, D, E, or F alone (six copies) | `lint` and `check` pass, with 0 hard failures and 0 soft warnings |
| All six | Same |
| Text of all six, with the profiles still speculative and the term still draft | Same |

## 9. Author decisions

| Choice | If approved | If deferred |
|--------|-------------|-------------|
| A | Section 2 text; `metadata.status: canonical` | Stays speculative, without her mistake |
| B | Section 3 text; `metadata.status: canonical` | Stays speculative, and still has Mira name Joan |
| C | Section 4 text; `metadata.status: canonical` | Stays speculative, and still at odds with Nell's last speech |
| D | Section 5 text; `metadata.status: canonical` | Stays speculative |
| E | Section 6 definition; `status: canonical` | Stays draft |
| F | Section 7 paragraph added to a canonical file | The order's file does not mention the second house |

Approval makes an entry primary canon within its stated limits. It would also update the provisional
register and the editorial plan, and rebuild the generated files.

## 10. Approval and implementation

On December 25, 2026, asked whether to keep story-0003 and approve this review or to retire the story,
the author answered: **"keep 0003 and approve all six"**.

| Choice | Applied |
|--------|---------|
| A | Section 2 summaries, `continuity` block, body, and link changes; `metadata.status: canonical` |
| B | Section 3 summaries, `continuity` block, body, and link change; `metadata.status: canonical` |
| C | Section 4 summaries, `continuity` block, body, and link changes; `metadata.status: canonical` |
| D | Section 5 summaries, `continuity` block, body, and link changes; `metadata.status: canonical` |
| E | Section 6 definition, `canonical_source`, and source comments; `status: canonical` |
| F | The paragraph in section 7, and `char-0041` and `story-0003` in `cross_refs` |

- The text is as proposed, and the six files are identical to the tested copies. IDs, names, tags,
  and creation dates did not change.
- `docs/governance/provisional_profiles.md` and `docs/EDITORIAL_REVISION_PLAN.md` now record the
  approvals.
- No manuscript, event, mechanics, lore, atlas, or map file changed.

Approval covers the stated limits only. The open points listed at the end of sections 2 to 6 are
still open. Why the note stopped in Mira's hand is one of them.
