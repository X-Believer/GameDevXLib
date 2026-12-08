---
title: "Debugging EQS in Unreal Engine's Rogue Sample: Right Location, Wrong Spawned Class"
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

Picture this debugging scenario: the bot spawn timer fires on schedule, and the EQS Debugger confirms that the generated items and winning world location are completely valid, yet a powerup item spawns in the level instead of an enemy bot. In Unreal Engine's Environment Query System (EQS), a query is strictly responsible for evaluating and delivering spatial locations or actor references; what actually consumes that location is determined entirely by the completion callback bound to the query instance.



## Draw one arrow from each request

This post examines commit `be43c84` from Shuyang Xing's learning repository to dissect this exact cross-wiring bug. In that commit, the two asynchronous spawning pipelines inside the GameMode had their delegates swapped: during `StartPlay`, the system dispatched PowerupSpawnQuery to locate pickup spots, but bound its completion delegate to `OnQueryCompleted`—a handler that reads the monster data table and requests asynchronous loading for bot assets. Conversely, the periodic bot-spawning timer path dispatched `SpawnBotQuery` while binding `OnPowerupSpawnQueryCompleted`, which picks an actor class from the powerup array and spawns it. Because both EQS queries are spatially valid on their own, success logs only confirm that valid coordinates were returned, masking the semantic mismatch. Even trickier, if a test map has not yet exercised both the initial startup path and the recurring timer path, only half of the symptom surfaces at runtime, easily sending troubleshooting in the wrong direction. [Power-up query at startup](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L37-L50) · [Periodic bot query and delegate](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L89-L106) · [Callback that reads the monster table](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L109-L137) · [Callback that spawns power-ups](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L179-L222)



## Carry the diagnostic across the callback

To isolate this cleanly, split your diagnostics across two distinct moments in time using a shared correlation identifier. First, at the exact moment a query request is submitted, log a correlated request ID alongside the EQS template asset, its intended gameplay purpose, and the name of the bound completion callback. Second, inside the callback—and after any required asynchronous asset loading completes—log the final resolved `UClass` once the concrete class to spawn is actually known, tagging the entry with that same request ID. For verification, use a minimal test map configured with strictly one enemy class and one powerup class, observing the log pairs separately at match start and upon the next bot spawn timer tick.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Triage and where to follow along

As a rule of thumb for triage, whenever the spawned class crosses gameplay roles, inspect the delegate bindings before touching any query assets; only circle back to EQS generators, context points, and scoring tests when the spawned class is correct but the physical placement is wrong. To review the original implementation context in the course material, refer to three key timestamps: Lecture 12, Section 03 at 04:21 (EQS template setup), Lecture 12, Section 04 at 09:29 (completion callback binding), and Lecture 18, Section 01 at 07:41 (powerup placement queries).
