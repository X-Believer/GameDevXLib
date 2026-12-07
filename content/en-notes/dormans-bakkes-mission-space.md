---
title: "Why Can a Connected Dungeon Map Still Be Unbeatable?"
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

The level generator has linked the entrance, chests, locked doors, and the exit into a single network. In the engine's debug view, there are no isolated islands, yet the player becomes permanently stuck in the second room: the key required to unlock the door has been placed directly behind that very door. While the map satisfies geometric connectivity, the mission logic lacks any valid next step that can be executed first.

Regarding source materials: Chapter 10 of *Game Mechanics: Advanced Game Design* covers missions and game spaces in its table of contents, whereas this archive entry examines the 2011 paper *Generating Missions and Spaces for Adaptable Play Experiences* by co-authors Joris Dormans and Sander Bakkes (print pages 216–228). All figure numbers referenced below belong to this paper. [University Publishing Records](https://research.hva.nl/en/publications/3927e1cc-d020-4ee0-b634-a2b86cfd95a7)[full paper](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf)[Publisher's Catalog](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

<span id="what-must-be-done-first-and-where-is-the-door-answer-two-types-of-questions" aria-hidden="true"></span>

## Mission Dependencies and Spatial Layouts Answer Two Different Questions

The paper begins by dissecting the Forest Temple from *The Legend of Zelda: Twilight Princess*. While exploring rooms, players may first encounter an obstacle they cannot pass yet, returning only after acquiring the necessary ability. Spatially, the player loops around the dungeon; in terms of mission dependencies, however, progression moves steadily forward. If a design document leaves behind only a list of rooms with coordinates, both sequences are compressed into a single table, making it difficult for designers to tell whether a detour was intentionally crafted. Conversely, knowing only the order in which items are acquired and used makes it impossible to judge whether revisiting an area forces the player to backtrack across empty ground. [Figure 1 presents a comparison between tasks and spaces.](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=4)

To separate these two layers, the authors first rewrite a mission graph using transformation rules, expanding a single objective into multiple tasks with explicit preconditions, and then convert that mission structure into a spatial layout. Applying different shape rules later in the pipeline allows the same underlying structure to take the form of organic caves or more structured artificial rooms. Visual aesthetics and room geometry can vary freely, provided that conditions such as "being able to reach the key's location" remain valid in the final layout. [Figure 8–15](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=7)[Two spatial results, Figures 18–19](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=9)

<span id="without-entering-the-engine-try-a-keyed-traversal-first" aria-hidden="true"></span>

## Before Opening the Engine, Try a Keyed Traversal on Paper

Before implementing a generator in code, we can trace the logic using a four-room paper prototype designed for this archive. The layout consists of an entrance connected to a central courtyard; from the courtyard, a standard doorway leads west to a storage room, while a locked door leads north to the exit.

In the first configuration, place the key in the western storage room and use a token for the player and a card for the key to step through the graph. When the token reaches the courtyard for the first time, the northern locked door is impassable; the player must head west to collect the key card and return to the courtyard, at which point the north door can be opened. Next, move the key into the northern exit room. The map still has the exact same four rooms and three connections, yet neither the first visit to the courtyard nor any subsequent return provides the player with a key, leaving the level unsolvable.

When translating this paper exercise into an automated verifier, the search state must track at least "current room location" and "whether a key is held." Marking visited nodes solely by room ID will cause the verifier to misjudge even the first solvable layout, because the player returning to the courtyard possesses a new capability. Once a project introduces consumable one-time keys, one-way doors, or switches that alter terrain geometry, those corresponding variables must also be added to the search state. Note that this verifier design is an engineering derivation from this archive, whereas the paper itself focuses on how to generate such structures.

<span id="what-stage-has-the-prototype-reached" aria-hidden="true"></span>

## How Far Has the Prototype Reached?

At the end of the paper, Table I distinguishes the implementation status of each proposed component. The generation of missions and spaces has reached the prototype stage, while techniques for adapting content based on player models vary in their degree of completion. [Table I and Conclusions](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=13)

When using this approach as a reference for production projects, teams can first test a single mission graph against two different sets of spatial rules to verify that core preconditions hold across layouts, before deciding which rule set to select based on player behavior. Such automated checks can support the claim that "the generator preserves preconditions," while determining whether the resulting levels actually improve the play experience for specific player types requires a separate round of player-facing validation.
