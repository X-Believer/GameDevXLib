---
title: "How many design decisions are hiding in a single door?"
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

Liz England explains game design through a familiar object. When a player approaches a door, the level, art, animation and code have to agree about what happens. Start with the player's question about getting through, then follow that one door into the jobs the team has to do.

Liz England explains game design through a familiar object. When a player approaches a door, the level, art, animation and code have to agree about what happens. Start with the player's question about getting through, then follow that one door into the jobs the team has to do.

## When the player stands in front of the door, they are already making a decision.

A door can be a prop, a passage that can be used directly, a target waiting to be unlocked, or a feature specifically designed for enemies to appear through. Similarly, a narrow gap in art design can lead players to search for keys, or it can require them to spend five minutes trying to break a non-logical wall. If the production notes only state that "the door can be opened and closed," it becomes easy for the level design, art team, and programming to create something reasonable on their own, but which can be difficult to understand when combined.

England is organized in two levels. In the first half, it explores whether players can recognize the purpose of the door, and then delves into the space behind the door, cooperative companions, and loading boundaries. In the second half, different professionals describe the same door: animation requires actions, AI needs passage conditions, network programmers require consistent states, QA will be at the door, there are deaths, and there is the option to reload the save file. At the end, players may not even notice the door. Daily operations seem natural, possibly as a result of numerous choices that align with each other. [The Door Problem and The Other Door Problems](https://www.gamedeveloper.com/design/-quot-the-door-problem-quot-of-game-design)

## The specific choices for a cooperative level

Two individuals collaborate: the first person pushes open the shelter door, while the second person helps a fallen teammate up from the ground. If only the "first person arriving" is considered as the condition for locking the door, this cooperative action would break the team. It is necessary to determine whether the rescue process is allowed by the design rules before discussing the door animation. If it is stipulated that all still-usable team members must enter, then whether disconnection, falling, and teleportation are also considered as reaching should be included in the state transition conditions.

| Testing scenarios | What should be observed |
| --- | --- |
| The door is locked, and the key is in the next room. | Can players who have not read the UI text distinguish between "can be opened later" and "pure decoration"? |
| Two people each requested to turn on the switch from either side of the door | When does the collision on both screens change, and do the sound effects repeat? |
| The player falls over the threshold as the door begins to close | Can the rescue still be completed? Can teammates understand why the door is stopping? |
| One person remains in the old area, while the other triggers the uninstallation. | Can the old surfaces and collisions be safely retained, or are explanatory reassembly rules necessary? |

## UE Greybox Experiment

Using the same greybox diagram for two versions: the first version focuses on conveying interactivity through the material of the door alone, while the second version includes readable handles, locks, and operation feedback. Hide the hint text, and ask first-time testers to state "What this door can do now, and what should it do next." Then record the actual operations. Subsequently, launch both clients and simulate four scenarios, noting whether failures are due to rules, performance issues, or timing constraints. Here, only experiments are proposed; the scenarios in the table are used to verify the implementation.
