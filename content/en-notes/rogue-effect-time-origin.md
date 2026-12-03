---
title: "Which burn countdown should a teammate see when joining late?"
subtitle: "A replicated start time and a server clock let late observers show the remaining part of an effect."
kind: "课程对读"
group: "ActionRoguelike · 持续效果"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE Gameplay effect duration TimeStarted GameState GetServerWorldTimeSeconds timer replication"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Duration and periodic timers", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L13-L29"}, {"label": "Clock used to display remaining time", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L51-L60"}, {"label": "Where starting an action writes TimeStarted", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L24"}, {"label": "Replicating the start timestamp", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L65-L72"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

The server starts an eight-second burn at time 100. A teammate sees it at 103. Starting another eight-second countdown on arrival would leave the label visible three seconds too long. The useful shared fact is the effect's start time.

## Calculate remaining time from a common origin

The implementation uses separate timers for expiration and periodic work. For display it takes `TimeStarted + Duration`, subtracts the GameState's estimate of server world time, and clamps the result to zero or above. Without a GameState it returns the full duration. A reading at server time 103 should show five seconds in the example; after 108 it should show zero. [Duration and periodic timers](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L13-L29) · [Clock used to display remaining time](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L51-L60)

`TimeStarted` is replicated. The learning implementation also writes local world time inside an authority check and again immediately after that check. A client reaching the start path could therefore overwrite the timestamp. If the UI jumps, log which machine last wrote the field and when before blaming the server clock. [Where starting an action writes TimeStarted](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L24) · [Replicating the start timestamp](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L65-L72)

## Include a late observer

Open the panel at the start and halfway through the burn, then have a client join during the effect. Record the raw start timestamp, estimated server time, displayed remainder and whether the effect is still active. These observations distinguish an effect that ends on schedule from a label that only just started counting down.

## Where to follow along

Lecture 18, lesson 2 covers starting effects at 12:31. Lecture 25, lesson 3 covers server time at 03:00. The source links point to Shuyang Xing’s learning commit `be43c84`.
