---
title: "Why the Japanese Localization of Word Game Had to Treat Translation as a New Level"
subtitle: "Read the interview with Team9 and the Japanese localization team. Break down the text into sentences with clear structure, movable components, and sentences that make sense even after processing."
kind: "开发者访谈"
group: "Nintendo · Indie World"
year: "2025"
categories: ["industry", "design"]
sourceAuthors: ["Nintendo"]
interviewees: ["Team9", "Flyhigh Works"]
keywords: "Text Game, Text-based Gaming, Team9 Flyhigh Works, Nintendo Localization, Chinese Characters, Level Testing"
status: "开发与本地化访谈对读"
sources: [{"label": "Original Interview with Nintendo Japan · Team9 and Flyhigh Works", "url": "https://www.nintendo.com/jp/topics/article/ed6f532f-c51d-419a-b5f6-b649ce44e672", "interview": {"format": "Public Interview Text", "guest": "Team9 / Flyhigh Works"}}]
---

In Team9's *Word Game*, written characters do more than convey meaning and pronunciation—they are laid directly onto the map where the protagonist walks, occupying physical space on screen and sometimes serving as objects to be moved, split, or combined. Confronted with a design that binds text to spatial mechanics, Flyhigh Works, the team handling the Japanese localization, could not focus solely on fluent phrasing; they also had to preserve the physical footprint and interactive logic of every character.

<span id="even-if-the-sentences-are-coherent-the-mechanism-may-still-malfunction" aria-hidden="true"></span>

## Coherent Sentences Can Still Break Level Mechanics

When localizing standard game menus, adding two extra characters to a translated line usually just tightens the layout or forces an awkward line break. In *Word Game*, however, the protagonist stands right next to the text to manipulate it, meaning extra character tiles can alter collision boundaries and change which spaces the player can actually reach.

Team9 noted in an interview with Nintendo that they built the game's visual art directly out of square Chinese characters. Following up on that design, Flyhigh Works explained that because the Japanese localization had to balance character counts against sentence meaning, the team tried to keep many Japanese lines within two characters of the original length. That two-character margin served as a practical project guideline rather than a rigid guarantee—each playable level still had to be tested to see whether the terrain could actually accommodate the wording. [Questions and answers regarding word count and layout in interviews](https://www.nintendo.com/jp/topics/article/ed6f532f-c51d-419a-b5f6-b649ce44e672)

<span id="a-pair-of-separable-chinese-characters-requiring-two-readings" aria-hidden="true"></span>

## Separable Characters Must Survive Two Distinct Readings

Beyond strict length limits, the game's character-splitting mechanic introduces a structural puzzle of its own. The Japanese localization team illustrated this with the character 波 (*nami*, wave): removing the water radical on the left leaves 皮 (*kawa*, skin/bark), which remains a valid standalone character, giving the level's puzzle mechanism a workable candidate pair.

Yet shortlisting character pairs that survive a structural split only clears the first hurdle. Translators must then place both the original and resulting characters back into the surrounding sentence and read each version aloud to verify that both make sense. Proving a tile can be manipulated is not enough; the post-split line still has to communicate to the player why the surrounding world changed in response. [Japanese team's component pairing examples](https://www.nintendo.com/jp/topics/article/ed6f532f-c51d-419a-b5f6-b649ce44e672)

<span id="provide-a-practical-test-case-for-translation-evaluation" aria-hidden="true"></span>

## Delivering Actionable Level Test Cases for Translation QA

To prevent lines that look spotless in a standalone spreadsheet from breaking spatial puzzles in-game, we recommend saving two small diagrams alongside a sequence of actions for each key level during localization evaluation. The first diagram should mark the player's starting tile before the action, the target character, and the initial walkable spaces, while the second illustrates the new path that opens up once the action is completed.

With those assets in hand, evaluators who are fluent in the target language—but unfamiliar with the original source text—should first read both the before and after sentences aloud, then walk through the designated path following the action sequence. If both sentences sound natural yet the player cannot reach or interact with the target tile properly, the issue lies in spatial arrangement and character length; conversely, if the path is navigable but the reader cannot explain why the environment changed, the wording needs adjustment. This kind of structured feedback directly tells both the level designer and the translator which step requires joint revision.
