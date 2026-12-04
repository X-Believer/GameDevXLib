---
title: "When even doors can speak in Caves of Qud, which words can trip up an item description?"
subtitle: "The IGF interview with Jason Grinblat and Brian Bucklew explores the issue of component combinations in writing. The world moves, and sentences must also be adaptable to different contexts."
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2025"
categories: ["industry", "design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Jason Grinblat", "Brian Bucklew"]
keywords: "Caves of Qud: Program-generated Combination Systems, Interactive Narratives, Item Descriptions, World States, Village Generation, GDC"
status: "IGF 系列文字访谈专题研读 · 组件与叙述，附往届 GDC 村庄生成演讲"
sources: [{"label": "Developer Interview · Module Composition, Handwritten Narrative, and Biological Description", "url": "https://www.gamedeveloper.com/design/encouraging-player-creativity-in-caves-of-qud", "interview": {"format": "Public Interview Text", "guest": "Jason Grinblat / Brian Bucklew"}}, {"label": "GDC Official · End-to-End Procedural Generation in Caves of Qud", "url": "https://www.youtube.com/watch?v=jV-DZqdKlnE"}, {"label": "GDC Vault · 2019 Village Generation Presentation and Speakers", "url": "https://www.gdcvault.com/play/1025914"}]
---

## When a door becomes intelligent

Caves of Qud sends a role-playing character through a far-future landscape. A creature or object examined in one place may appear again during a conversation or after it moves. The producer uses a door to illustrate how modular behaviors combine. Think about when a player reads a description and which facts the sentence can still stand behind by then.

Producer Jason Grinblat uses a door as an example. A door itself carries the experiences of separation and control over access; if the system can also make it a communicative, transactional, and even playable conscious entity, players can easily envision new uses for the combination of these two elements. Assembling components is just the first step; each part must also possess a personality that is recognizable to players. [Developer Q&A on Component Design](https://www.gamedeveloper.com/design/encouraging-player-creativity-in-caves-of-qud)

## Writing "standing at the street corner in uniform" implies making two state commitments

Grinblat stated that when writing descriptions of creatures, he avoids mentioning attributes such as clothing and location, which can change during gameplay. The game also retains handwritten character descriptions, tasks, and dialogue, providing a stable reference for the program content. By combining these elements, the author can describe the unique textures and behaviors of creatures, while leaving "what they wear and where they are" to the actual state of the game. For more information on how the team created the village, one can refer to another speech by the two developers at the 2019 GDC. [Responses to the interview regarding biological descriptions](https://www.gamedeveloper.com/design/encouraging-player-creativity-in-caves-of-qud) · [Official Village Generation Presentation](https://www.youtube.com/watch?v=jV-DZqdKlnE)

## Using a "moving checklist" to review copywriting

Write three descriptions of creatures that can appear in shops, outdoors, and player teams. Then, move the characters, replace their equipment, change their factions, and mark the places where the descriptions become false. Variable attributes can be handled by runtime generation, or rewritten as features that remain valid across scenarios. Finally, compare whether the rewritten descriptions are still equally specific; a sentence that is always true and applies to all creatures is also difficult to make a memorable character stand out.
