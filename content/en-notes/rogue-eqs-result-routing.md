---
title: "The enemy spawn query succeeded. Why did it produce a pickup?"
subtitle: "An EQS query can return the right location and still feed the wrong spawn callback."
kind: "课程对读"
group: "ActionRoguelike · 环境查询"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "Unreal EQS GameMode spawn query delegate completion callback routing"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Power-up query at startup", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L37-L50"}, {"label": "Periodic bot query and delegate", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L89-L106"}, {"label": "Callback that reads the monster table", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L109-L137"}, {"label": "Callback that spawns power-ups", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L179-L222"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

The EQS debugger marks a convincing spawn point, yet the wrong kind of object appears. The query selects a place. The completion callback chooses what to do with it. Changing location scores can leave the actual fault untouched.

The Rogue sample has two actions that need locations. At startup it requests positions for pickups, and on a timer it requests positions for monsters. Unreal’s Environment Query System (EQS) returns positions found by those queries. The code that receives each result decides which class to spawn. If the debug markers show plausible coordinates but a pickup appears on the monster timer, follow the timed request into its completion handler. Identifying whether it reads the monster table or the array of pickup classes gives you an explanation for the wrong spawn type.

## Draw one arrow from each request

In the pinned implementation, `StartPlay` launches `PowerupSpawnQuery` and binds it to `OnQueryCompleted`, which reads the monster table and requests a monster asset. The periodic bot path launches `SpawnBotQuery` and binds it to `OnPowerupSpawnQueryCompleted`, which chooses from the power-up classes. Both queries can succeed while their consumers interpret the results for the opposite purpose. [Power-up query at startup](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L37-L50) · [Periodic bot query and delegate](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L89-L106) · [Callback that reads the monster table](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L109-L137) · [Callback that spawns power-ups](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L179-L222)

Names help you notice this wiring but do not establish it. Likewise, a successful-query log says only that the environment query produced a usable result. A map that never triggers one of the two requests can show only half of the mix-up.

## Carry the diagnostic across the callback

For each request, log the query asset, intended purpose, bound completion function and class eventually spawned. Use one configured monster and one power-up, then observe startup and the next bot timer separately. A mismatched consumer points to the binding. Once the right class spawns, an unexpected position points back to query generation and scoring.

## Where to follow along

Lecture 12, lesson 3 covers the EQS template at 04:21; lesson 4 covers completion at 09:29. Lecture 18, lesson 1 covers power-up positions at 07:41. The source links point to Shuyang Xing’s learning commit `be43c84`.
