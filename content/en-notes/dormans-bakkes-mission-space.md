---
title: "How can a dungeon be impossible to finish when every room is connected?"
subtitle: "By examining the order in which Dormans and Bakkes obtained the keys, we can determine which room leads to the next one."
kind: "文章精读"
group: "《Game Mechanics》第十章主题延伸 · 作者论文"
categories: ["books", "design"]
sourceAuthors: ["Joris Dormans", "Sander Bakkes"]
keywords: ["Task Map", "spatial graph", "programmed levels", "Graphic Text Method", "Shape Grammar", "The Legend of Zelda", "accessibility", "Missions and Game Spaces"]
status: "机构库完整作者论文研读"
sources: [{"label": "Amsterdam University of Applied Sciences · Thesis and Publication Information", "url": "https://research.hva.nl/en/publications/3927e1cc-d020-4ee0-b634-a2b86cfd95a7"}, {"label": "University Institution Library · IEEE Final Published Version", "url": "https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf"}, {"label": "Pearson · Chapter Ten Title and Table of Contents", "url": "https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273"}]
related: ["gdc-2008-portal"]
---

The level generator connects the entrance, chests, locked doors, and exits together. There are no islands in the debug view, but the player is trapped in a second room: the key needed to open the door is precisely placed behind the door. The map is geometrically connected, but none of the tasks have a next step that can be executed first.

**Material Relationships.** The table of contents in Chapter 10 of *Game Mechanics: Advanced Game Design* includes tasks and game spaces. The actual study in this article is based on the 2011 paper *Generating Missions and Spaces for Adaptable Play Experiences* by co-authors Joris Dormans and Sander Bakkes, pages 216–228. The figure numbers below refer to this paper. [University Publishing Records](https://research.hva.nl/en/publications/3927e1cc-d020-4ee0-b634-a2b86cfd95a7) · [full paper](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf) · [Publisher's Catalog](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

## "What must be done first?" and "Where is the door?" answer two types of questions

The paper first dissects the Forest Temple in The Legend of Zelda: Twilight Princess. In the room, players may first encounter an obstacle that cannot be passed yet; after obtaining the ability, they can return. Players navigate around the space, but progress is hindered by task dependencies. If only a series of rooms with coordinates are provided, both sequences are compressed into one table, making it difficult for designers to discern whether the detours are intentionally arranged. Conversely, if only the order in which items are used is known, it is impossible to determine whether revisiting certain areas will result in additional wasted travel. [Figure 1 presents a comparison between tasks and spaces.](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=4)

The author first transforms the task diagram using rules, breaking down a single task into multiple tasks with preconditions. Then, the task structure is converted into a spatial arrangement. Subsequent variations in shape rules allow similar structures to form naturally shaped caves or more organized artificial rooms. The aesthetics and shapes can be varied; however, conditions such as "being able to reach the key location" must still be met in the final layout. [Figure 8–15](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=7) · [Two spatial results, Figures 18–19](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=9)

## Without entering the engine, try a keyed traversal first.

The paper level of this archive consists of four rooms. The entrance leads to a central courtyard, which extends northward through a locked door to an exit. To the west is a regular storage room. First, place the key in the storage room and use a chess piece and a key card to move through the map: when passing through the courtyard for the first time, the north door is blocked, but it can be accessed again upon returning. Move the key to the exit; now, there are four rooms and three connections. At this point, the player cannot access the courtyard on their first visit or upon returning without the key.

When writing the verifier for this exercise, it is necessary to record at least "room location" and "whether a key is held" in the search state. If only room numbers are used to mark visited areas, even the first layout may be misjudged: players who return to the courtyard may possess new abilities. After introducing one-time keys, one-way doors, or switches that can change the terrain, corresponding states also need to be included in the checks. This verifier is derived from this archive; the paper focuses on how to generate these structures.

## What stage has the prototype reached?

At the end of the paper, Table I distinguishes between different implementation states. The generation of tasks and spaces has progressed to the prototype stage, with varying levels of completion for technologies adapted based on the player model. When using this as a reference for projects, it is possible to first verify whether the same task is valid using two sets of spatial rules, and then consider which set of rules to adopt based on player behavior. Such testing can support the claim that "the generator retains the preconditions." Whether this improves the actual experience for certain types of players still requires another validation with players in mind. [Table I and Conclusions](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=13)
