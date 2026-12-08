---
title: "Why Signs of the Sojourner Lets a Failed Conversation Count Toward the Journey"
subtitle: "Echodog Games turns communication into collaborative actions, using sets and subsequent relationships to resolve misunderstandings, encouraging players to get along with what they have said."
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2021"
categories: ["industry", "design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Dyala Kattan-Wright", "Holly Rothrock", "Zach Vinless"]
keywords: "Signs of the Sojourner Echodog: Dialogue System, Cards, Relationships, Narrative Branches, Failure Progress"
status: "IGF 系列原创访谈专题研读 · 对话结果与叙事规模"
sources: [{"label": "Echodog Games · Dialogue Collaboration, Subsequent States, and Branch Size", "url": "https://www.gamedeveloper.com/design/creating-conversations-from-card-game-mechanics-in-i-signs-of-the-sojourner-i-", "interview": {"format": "Public Interview Text", "guest": "Dyala Kattan-Wright / Holly Rothrock / Zach Vinless"}}]
---

In *Signs of the Sojourner*, you travel with a caravan away from home, bringing the people you meet and the stories you gather back to your family shop. Whenever you strike up a conversation with a new companion, both sides take turns playing symbol-bearing cards, attempting to link matching icons side by side. Whether your next remark connects depends both on what you hold in your hand and on the opening left by the card your partner just laid down. Looking closely at this core loop makes it clear why the developers chose not to treat the end of a single conversation like a graded test.

<span id="remove-talking-about-winning-this-person-from-the-task-objectives" aria-hidden="true"></span>
## Moving Past "Winning" the Talk to Let Friction Drive the Story

When dialogue hits a wall in conventional narrative games, a retry prompt often nudges players into hunting for a single, system-approved right answer. The developers at Echodog wanted conversations to feel genuinely capable of both cooperation and friction. If a failed exchange immediately triggered a do-over, players would treat a misunderstanding as a mechanical mistake rather than a narrative beat. Instead, the team let the story keep moving, allowing the cumulative weight of past interactions to reshape character relationships and deck compositions over time. Having to cross paths with someone again after saying the wrong thing gives the next encounter an entirely different emotional charge. [The development team discusses why dialogue can continue to progress](https://www.gamedeveloper.com/design/creating-conversations-from-card-game-mechanics-in-i-signs-of-the-sojourner-i-)

<span id="let-important-consequences-have-an-impact-without-requiring-every-card-to-have-a-unique-line-of-dialogue" aria-hidden="true"></span>
## Prioritizing Overall Compatibility Over Card-by-Card Scripting

Giving past conversations weight does not require writing bespoke dialogue branches for every minor card permutation. In *Signs of the Sojourner*, certain characters alter a line during a later reunion to acknowledge how an earlier exchange went or what you did afterward, while other storylines conclude right where the cards stop. The team initially explored tracking whichever symbol appeared most frequently and tying narrative outcomes directly to that count, before shifting their focus to whether the exchange felt compatible overall. From the developers' perspective, players were already projecting real conversational dynamics onto the abstract card play; writing custom responses for every slight variation would have bloated the script while leaving many of those lines with very little impact. [Answers to the question about the number of narrative combinations in interviews](https://www.gamedeveloper.com/design/creating-conversations-from-card-game-mechanics-in-i-signs-of-the-sojourner-i-)

<span id="measure-once-for-subsequent-encounters-rather-than-just-feedback-at-the-moment" aria-hidden="true"></span>
## Testing Follow-Up Encounters Instead of Just Immediate Feedback

For developers building similar relational systems, evaluating narrative clarity works best when testing shifts from in-the-moment card reactions to subsequent meetings across different locations. One practical approach is to write two scenes set in separate places: let the first end in a misunderstanding, then use just a single line of dialogue and one player choice in the second to reflect what the other person took away from that earlier friction. Afterward, ask playtesters why they shifted their approach in the second meeting and what they would play differently if they could revisit the first. If players can articulate the connection between the two encounters, a restrained follow-up is likely doing its job—whereas if they only recall the scoring mechanics of individual cards, it is worth re-examining how the script and card displays communicate relationship shifts.
