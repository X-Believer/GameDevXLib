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

A Rogue level requests positions for pickups at startup and for monsters on a timer. When the timer fires, the EQS debugger marks a sensible position, but a pickup appears. The Environment Query System has supplied a world position. Follow that timed request through its completion handler to see whether it reads the monster table or the pickup class array.

## Draw one arrow from each request

In the pinned implementation, `StartPlay` launches `PowerupSpawnQuery` and binds it to `OnQueryCompleted`, which reads the monster table and requests a monster asset. The periodic bot path launches `SpawnBotQuery` and binds it to `OnPowerupSpawnQueryCompleted`, which chooses from the power-up classes. Both queries can succeed while their consumers interpret the results for the opposite purpose. [Power-up query at startup](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L37-L50) · [Periodic bot query and delegate](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L89-L106) · [Callback that reads the monster table](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L109-L137) · [Callback that spawns power-ups](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L179-L222)

Names help you notice this wiring but do not establish it. Likewise, a successful-query log says only that the environment query produced a usable result. A map that never triggers one of the two requests can show only half of the mix-up.

## Carry the diagnostic across the callback

For each request, log the query asset, intended purpose, bound completion function and class eventually spawned. Use one configured monster and one power-up, then observe startup and the next bot timer separately. A mismatched consumer points to the binding. Once the right class spawns, an unexpected position points back to query generation and scoring.

## Where to follow along

Lecture 12, lesson 3 covers the EQS template at 04:21; lesson 4 covers completion at 09:29. Lecture 18, lesson 1 covers power-up positions at 07:41. The source links point to Shuyang Xing’s learning commit `be43c84`.
