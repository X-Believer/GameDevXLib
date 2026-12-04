---
title: "How can Baba Is You read two rules from one line of word tiles?"
subtitle: "A failed attempt at disassembling the design of a boxing game with Arvi Teikari, examining how conditional words, letters, and the level editor affect the design costs of the game."
kind: "GDC 精读"
group: "GDC 2020"
year: "2020"
categories: ["gdc", "design"]
keywords: ["Baba Is You", "Baba is you", "Arvi Teikari", "Hempuli", "Tetris", "Puzzle design", "Rule parsing", "conditional words", "Lua", "Level Editor", "Game Jam"]
speakers: ["Arvi Teikari"]
status: "全场转录精读"
related: ["gdc-2020", "gdc-2008-portal", "gdc-2012-decisions"]
sources: [{"label": "GDC Vault · Sessions, Speakers, and Videos", "url": "https://gdcvault.com/play/1026628/Reading-the-Rules-of-Baba"}, {"label": "GDC · Full recordings available for time-based playback", "url": "https://www.youtube.com/watch?v=Jf5O8S5GiOo"}, {"label": "GDC · Arvi Teikari's 23-page lecture notes", "url": "https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf"}, {"label": "Machine-translated English version of the same video recording", "url": "https://dklassic.github.io/GDC-transcript/?v=Jf5O8S5GiOo"}]
---

**Reading scope.** Arvi Teikari of Hempuli delivered this talk remotely at GDC 2020. The study follows the recording’s English machine captions from his introduction at 00:07 to the thanks at 1:03:37, and checks the word layouts against the 23-page slide deck. The later examples include the game’s letter tiles. [event sessions](https://gdcvault.com/play/1026628/Reading-the-Rules-of-Baba) · [English Orthography](https://dklassic.github.io/GDC-transcript/?v=Jf5O8S5GiOo) · [lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf)

## The wall blocks the flag, so we can try to move the word "wall".

The 2017 Nordic Game Jam theme got Teikari thinking about negation. He pictured ice that melted on contact with lava unless the player used word blocks to negate that property. In the prototype, he made both the lava’s heat and the ice’s ability to melt explicit, movable rules. Players could see which words described the scene they were trying to change. [Recording starts at 07:55](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=475s) · [Lecture Notes Page 5](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=5)

In the demo, a wall rings the flag. Break the rule that makes the wall stop movement and a character can walk through. If that rule is out of reach, give the wall the player’s controls instead. It retains its blocking property, but you can move the wall itself into the flag. Either way, a controlled object touches one that grants a win. The designer has to consider what players can both reach and rewrite. [Recording 11:46–15:15](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=706s) · [Pages 6–7 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=6)

## With two sentences placed side by side, where did the beginning of the second sentence go?

Objects and words occupy the same grid. Words can form lines, cross, or leave half a sentence after a push. The engine still has to answer whether the stone in front of the player can be pushed now. Pages 12–14 trace three checks from the new layout to that answer. [Video recording: 23:08–32:41](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=1388s) · [Pages 12–14 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=12)

| check | What should be retained | What does the speaker's example illustrate? |
| --- | --- | --- |
| Are they connected spatially? | Read consecutive chunks from the possible beginning at the right or down. The basic rule is at least three words; segments shorter than three words can be excluded. | When two three-word sentences are placed together, a longer candidate will be generated first. At this point, there is no need to understand each word individually. |
| Does the part of speech match? | Examine the preceding parts of a sentence based on nouns, verbs, adjectives, etc. | Words indicating the nature of player control are followed by "stone". The old sentence ends here. "Stone" is still eligible to be the beginning of a new sentence; if "is" or "can be pushed" follows, then the second rule comes into play. |
| Does this verb accept this word? | Determine which subsequent items a specific verb can combine with, and then add the valid results to the rule table. | `Flag Has Win` To pass the word class order test, the specific verb requires an object as the subsequent element. By replacing the last word with an object word representing the character, this test can be passed. |

This set of examples is worth reviewing for puzzle-solving feedback. If the program ignores the second sentence, players will see that characters can move, but stones cannot be pushed, even though both sentences are clearly aligned. Adding a teaching hint stating "stones can be pushed" does not explain this phenomenon. First, check if the word "stones" is treated as the beginning of a sentence again. Then, by analyzing the rules, see if they enter the stone-related query table, thereby pinpointing the specific issue that needs addressing. [Video recording starts at 29:23](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=1763s)

Even if both statements are legal, they may not take effect simultaneously. For example, one statement on the chessboard gives control to a character, while another explicitly denies this control. After analysis, the negative statement takes precedence, rendering the positive statement ineffective. If we choose to "use whichever statement comes first," simply moving one sentence's position on the chessboard can reverse the outcome. The former design allows players to reason from the meaning of the statements and confirm their judgments based on the invalidation markers. [Video 33:24–35:10](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2004s) · [Page 15 of the Lecture Notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=15)

## Why can "and" sometimes be separated, and sometimes must remain together?

Split the statement "Both the character and the stone are controlled by the player" into two simple rules, each of which can be queried separately. However, if a rule states that "the character is controlled only when standing on grass and flowers simultaneously," splitting it into "controlled when standing on grass" and "controlled when standing on flowers" would change the puzzle. A character standing solely on grass would still be allowed to proceed. To accommodate this condition, Teikari once stored Lua tables in a word-order based layout, with ordinary sentences and conditional sentences using either a three-term or five-term layout. Similarly, when reading verbs, the caller must first determine the layout before deciding whether to take the second or fourth term. [Video Recording 37:50–45:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2270s) · [Page 17 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=17)

He later divided a rule into three parts. The basic relationships retained the object, verb, and object complement. The conditions were stored as lists, with each condition having its own set of parameters. Thus, conditions like "grass and flowers in the same position" and "not in the same position with other elements" could have two or zero parameters respectively. Additionally, the IDs of the chessboard blocks that made up the rule were also saved. When the rule was activated, the game would know which specific blocks should change color or emit particles. For level designers, these references allowed the activation of internal rules to be verified by the players themselves. [Video Recording 46:00–50:06](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2760s) · [Pages 18–19 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=18)

## What new terms can be interesting, and how can they expand certain commitments?

Letter tiles can give the same stretch of board several valid readings. Four letters can spell WALL, while the last three also spell ALL. If a statement gives a blocking property to that run of letters, the implementation has to account for each reading. Teikari accepted the work because letting players take words apart and remake them extends what they can do to the rules. [Video Recording 52:47–55:14](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3167s) · [Video recording: 1:01:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3689s)

This choice also depends on who is creating the levels. When designing puzzles, one can control which words appear and from which positions players can interact with them. During his presentation, he was working on a level editor. After giving these tools to players, combinations that the author avoided himself may also appear in other shared levels. What is discussed here are the design boundaries he faced in 2020, and it cannot be assumed that later versions will support all the words mentioned. [Video Recording 57:31–1:01:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3451s) · [Page 22 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=22)

## In the white box, expose a bug through a single movement

Make a small paper or Unreal grid with two objects, movable word tiles, and two properties: control and pushability. After a push, list the rules you recognize and let someone else predict the outcome of the next move.

1. Arrange "stone, is, can be pushed" and "flag, is, player" into six consecutive cells. Write down two valid rules and the three words used in each rule. Remove the verb in the second sentence, and check if the first sentence can still be valid independently.
2. Require a controlled object to share its cell with both types of ground. Set up three tests, with the first type, the second type, and both together. Control should be granted only in the third cell. If all three work, check how the condition arguments are grouped.
3. Replace the basic rules and conditions with their original states, and copy down the text that should be highlighted now. If the effects of the rules have changed, and the text remains highlighted as before, determine which instance on the board the effective records refer to. Use these three sets of records to explain to the interviewer where the process has shifted from spatial layout to a verifiable gameplay.
