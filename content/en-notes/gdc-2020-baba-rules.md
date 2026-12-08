---
title: "How Does Baba Is You Read Two Rules from Connected Word Tiles?"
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

This archive is based on Arvi Teikari of Hempuli's remote GDC 2020 talk, "Reading the Rules of 'Baba Is You'." It follows the English machine captions of the recording from the introduction at 00:07 to the thanks at 1:03:37, cross-checked against the 23-page slide deck for on-screen word layouts, with the later examples covering the game's letter tiles. [event sessions](https://gdcvault.com/play/1026628/Reading-the-Rules-of-Baba) · [English Orthography](https://dklassic.github.io/GDC-transcript/?v=Jf5O8S5GiOo) · [lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf)

<span id="the-wall-blocks-the-flag-so-we-can-try-to-move-the-word-wall" aria-hidden="true"></span>

## Starting from Visible Rules: Breaking Barriers and Swapping Control

The theme of the 2017 Nordic Game Jam led Teikari to think about negation in logic. He first imagined ice melting on contact with lava unless the player used word blocks to negate that property; when building the prototype, he went a step further and made both the lava's heat and the ice's ability to melt explicit, movable rules, so players could see from the start which words explained the scene and test moving one to see if the effect disappeared. [Recording starts at 07:55](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=475s) · [Lecture Notes Page 5](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=5)

In the demo, a wall forms a ring around the flag. Breaking the rule that gives the wall its blocking property lets a character walk through, while a rule out of reach can point toward another approach: giving the wall player control instead, so it keeps blocking movement while the player moves the wall itself into the flag. Both solutions end with a controlled object touching an object that grants a win, so writing down "who needs to touch whom" first helps explain why changing which object is controlled can solve the puzzle. [Recording 11:46–15:15](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=706s) · [Pages 6–7 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=6)

<span id="with-two-sentences-placed-side-by-side-where-did-the-beginning-of-the-second-sentence-go" aria-hidden="true"></span>

## Adjacent Tiles and Rule Conflicts: Three Checks and Negation Priority

Objects and word tiles share the same grid, and pushing a tile can leave words in lines, crossing, or as half a sentence while the engine still has to read the new arrangement and answer whether the stone ahead can be pushed. On pages 12–14 of the slide deck, Teikari breaks this process into three checks. [Video recording: 23:08–32:41](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=1388s) · [Pages 12–14 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=12)

| check | What should be retained | What does the speaker's example illustrate? |
| --- | --- | --- |
| Are they connected spatially? | Read consecutive chunks from the possible beginning at the right or down. The basic rule is at least three words; segments shorter than three words can be excluded. | When two three-word sentences are placed together, a longer candidate will be generated first. At this point, there is no need to understand each word individually. |
| Does the part of speech match? | Examine the preceding parts of a sentence based on nouns, verbs, adjectives, etc. | Words indicating the nature of player control are followed by "stone". The old sentence ends here. "Stone" is still eligible to be the beginning of a new sentence; if "is" or "can be pushed" follows, then the second rule comes into play. |
| Does this verb accept this word? | Determine which subsequent items a specific verb can combine with, and then add the valid results to the rule table. | `Flag Has Win` To pass the word class order test, the specific verb requires an object as the subsequent element. By replacing the last word with an object word representing the character, this test can be passed. |

This set of examples is useful for reviewing puzzle feedback. If the program ignores the second sentence, players can see a character move while a stone cannot be pushed even when both word groups are aligned; adding a teaching hint that "stones can be pushed" does not explain the behavior, whereas checking whether "stone" is treated as a sentence start again and whether parsed rules enter the stone's query table pinpoints the specific step. [Video recording starts at 29:23](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=1763s)

Even when two sentences are valid, they may not take effect at the same time. In the speaker's example, one statement on the board grants control to a character and another explicitly negates that control; once parsed, negation takes priority and invalidates the positive statement. Choosing "whichever statement is found first" instead could flip the outcome just by moving one sentence's position on the board, whereas prioritizing negation lets players reason from word meanings and verify their reading through invalidation markers. [Video 33:24–35:10](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2004s) · [Page 15 of the Lecture Notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=15)

<span id="why-can-and-sometimes-be-separated-and-sometimes-must-remain-together" aria-hidden="true"></span>

## Conditions and Rule Structure: From Lua Table Layouts to Three Parts

Splitting "both the character and the stone are controlled by the player" into two simple rules for separate queries works, but splitting "the character is controlled only when standing on grass and flowers simultaneously" into separate rules for grass and flowers would alter the puzzle and let a character on grass alone pass. To support such conditions, Teikari once stored Lua tables by word order on the board, using three-term and five-term layouts for plain and conditional sentences, which required callers reading a verb to check the layout first before taking the second or fourth term. [Video Recording 37:50–45:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2270s) · [Page 17 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=17)

Later he divided a rule into three parts: the basic relation keeps the object, verb, and complement; conditions are stored as a list where each condition has its own parameter table, allowing "grass and flowers in the same position" and "not in the same position with other elements" to hold two parameters and zero parameters respectively; and the IDs of the board tiles forming the rule are saved as well, so activation knows which specific tiles should change color or emit particles. For level designers, these references let players see internal rule activation verified on screen. [Video Recording 46:00–50:06](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2760s) · [Pages 18–19 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=18)

<span id="what-new-terms-can-be-interesting-and-how-can-they-expand-certain-commitments" aria-hidden="true"></span>

## Letter Tiles and Authoring Scope: Multiple Readings and Editor Trade-Offs

Letter tiles allow the same stretch of board to have more than one valid reading. The speaker gives the case of four letters spelling WALL where the last three also spell ALL, meaning an arrangement attached to a blocking property must account for each valid reading; Teikari accepted that cost because letting players break apart and remake words extends the game's core premise. For IF, which attaches a whole sentence after another, he made a different trade-off in the talk: existing prefixes, position conditions, and facing directions can also appear on either side of a condition, multiplying combinations far beyond adding a single button. [Video Recording 52:47–55:14](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3167s) · [Video recording: 1:01:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3689s)

This trade-off also depends on who creates the levels. When designing puzzles alone, a creator can control which words appear and where players can reach them; during the talk he was building a level editor, and handing those tools to players means combinations the author avoided can show up in shared levels. The discussion reflects the design boundaries he faced in 2020 rather than what later versions support. [Video Recording 57:31–1:01:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3451s) · [Page 22 of the lecture notes](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=22)

<span id="in-the-white-box-expose-a-bug-through-a-single-movement" aria-hidden="true"></span>

## Grid White-Box Exercise: Exposing a Bug in One Move

Below is a paper or Unreal grid exercise designed here using only control and pushability, two ordinary objects, and movable word tiles. After each push, list the recognized rules and have another observer predict the next move.

1. Place "stone, is, push" and "flag, is, player" across six consecutive cells, write down the two active rules and the three tiles each uses, then remove the verb from the second sentence and check whether the first rule still applies on its own.
2. Add a condition requiring a controlled object to share its cell with two specified ground types, test three cells containing only the first type, only the second type, and both together with control expected only on the third, and if all three trigger control, inspect how condition arguments are grouped.
3. Return the basic rules and conditions to their original places and note which tiles should now be highlighted; if rule effects changed while highlighting still matches the prior state, check which board instance the active records reference, and use all three sets of records to explain to an interviewer where the flow moves from spatial layout to verifiable gameplay.
