---
title: "How Many Decisions Does a Single Door Require from a Game Designer?"
subtitle: "Read Liz England's \"The Door Problem\" and write down the player's expectations regarding the door as an acceptance case for a two-player level."
kind: "文章精读"
group: "游戏设计"
categories: ["design", "authors"]
sourceAuthors: ["Liz England"]
status: "原文精读"
keywords: "Collaborative Game Design = Level Design. State Machine = State Machine. Cross-Disciplinary = Cross-Disciplinary. Level Design = Level Design. Locking the Door = Locking the Door. Readability = Readability. The Door Problem = The Door Problem."
related: ["gdc-2008", "gdc-2009"]
sources: [{"label": "Liz England · The Door Problem of Game Design · Published in Game Developer", "url": "https://www.gamedeveloper.com/design/-quot-the-door-problem-quot-of-game-design"}]
---

Place two identical-looking doors in a corridor—one that opens and one that serves purely as scenery. If players are meant to tell them apart before walking right up to them, level design, art, animation, and code have to align on each door's purpose first. Liz England uses this completely ordinary object to break down what a game designer actually does.

<span id="when-the-player-stands-in-front-of-the-door-they-are-already-making-a-decision" aria-hidden="true"></span>

## A Door Communicates Its Rules Before Anyone Opens It

The moment a player stands in front of a door, they are already making decisions. Within a game, a door might act as static scenery, an immediately usable passage, an objective waiting to be unlocked, or a dedicated spawn point for enemies. Visually, the exact same narrow gap might nudge one player to go look for a key, while causing another to spend five minutes trying to force open a non-logical wall.

When production notes simply state that "the door can be opened and closed," level designers, artists, and programmers can easily build components that make total sense in isolation yet feel confusing when combined. England organizes her original piece across two levels. The first half moves outward from whether players can recognize a door's function to questions about the space behind it, cooperative companions, and level-loading boundaries. The second half asks different disciplines to describe that exact same door: animation needs clear action specs, AI requires explicit traversal conditions, network programmers need synchronized states, and QA will deliberately stand in the doorway, die there, and reload save files. By the end, players might not even notice the door at all—everyday interactions feel effortless precisely when dozens of earlier decisions align behind the scenes. [The Door Problem and The Other Door Problems](https://www.gamedeveloper.com/design/-quot-the-door-problem-quot-of-game-design)

<span id="the-specific-choices-for-a-cooperative-level" aria-hidden="true"></span>

## Threshold Trade-Offs in a Cooperative Level

Putting a door into a cooperative scenario immediately forces concrete rule decisions. Imagine two players working together: the first pushes open a shelter door while the second stays outside to revive a downed teammate. If the system treats "first player arrives" as the sole trigger to close and lock the door, that cooperative rescue will split the squad in half.

Before discussing how the door animation plays out, designers must decide whether reviving a teammate falls within the intended pacing of the encounter. If the rule states that all still-usable team members must enter before the door seals, then edge cases like disconnections, downed states, and teleportation must also be explicitly defined as counting—or not counting—toward the state transition conditions.

| Testing scenarios | What should be observed |
| --- | --- |
| The door is locked, and the key is in the next room. | Can players who have not read the UI text distinguish between "can be opened later" and "pure decoration"? |
| Two people each requested to turn on the switch from either side of the door | When does the collision on both screens change, and do the sound effects repeat? |
| The player falls over the threshold as the door begins to close | Can the rescue still be completed? Can teammates understand why the door is stopping? |
| One person remains in the old area, while the other triggers the uninstallation. | Can the old surfaces and collisions be safely retained, or are explanatory reassembly rules necessary? |

<span id="ue-greybox-experiment" aria-hidden="true"></span>

## Testing Rules, Presentation, and Timing in a UE Greybox Experiment

To validate these decisions early, we propose building two versions of the same Unreal Engine greybox map. The first version relies solely on the door's material to communicate interactivity, while the second adds readable handles, locks, and clear interaction feedback.

During playtests, hide all UI hint text and ask first-time testers to state aloud what the door can do right now and what they should do next, then record their actual inputs. Afterward, launch dual clients to run through the four scenarios listed in the table above, tagging every failure according to whether it stems from underlying rules, visual and audio presentation, or timing constraints. This setup is proposed strictly as an experimental framework, using the tabled scenarios to verify your team's specific implementation.
