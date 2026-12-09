---
title: "When One Elimination Triggers Multiple Awards, Which HUD Callout Should Show First?"
subtitle: "Represent simultaneous award conditions as bits, then let the presentation queue decide when each award appears."
kind: "课程对读"
group: "FPSMultiplayer · 战斗播报"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Bitmask ENUM_CLASS_FLAGS UI FIFO Titles Medals"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Server-side cumulative multiple conditions", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L49-L71"}, {"label": "Decoding from low to high", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117"}, {"label": "Consume the broadcast queue in sequence", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L120-L137"}, {"label": "Using type query to perform back-to-back queueing", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192"}, {"label": "Stephen Ulibarri · Course Public Catalog", "url": "https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

<span id="a-package-can-contain-multiple-items-but-a-frame-can-only-contain-one-item" aria-hidden="true"></span>
## Unpacking Bitmask Rewards and Queuing Presentations

Imagine a player lands an elimination that falls inside a rapid-kill window while also pushing their current life's total past a streak threshold. In that situation, the server can keep multiple awards in the same result by setting one bit per satisfied condition. After processing conditions in sequence and summarizing them, the server sends the result to the winning player, and once the client receives the flags, the presentation queue determines which notification the player sees first. [Server-side cumulative multiple conditions](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L49-L71)

> The recipient is the attacker credited with that elimination. The server calls `Client_SpecialElim` on the attacker's PlayerState as the match is being played.

On the client side, code checks each bit of the 16-bit data, unpacks the set flags into individual items, and uses each item to look up icons and text in the presentation table. The display queue then pulls elements out one by one via a timer. Any rewards that arrive while an item is being processed simply join the queue, while scores are already broadcast before items enter the queue. [Decoding from low to high](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117) [Consume the broadcast queue in sequence](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L120-L137) [Using type query to perform back-to-back queueing](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192)

<span id="verify-the-design-by-comparing-two-consecutive-events" aria-hidden="true"></span>
## Presentation Priority, Lookup Entries, and Sequential Checks

This structure carries an implicit ordering rule within a single message: display runs from the lowest set bit to the highest. If interaction requirements call for the rarest award to appear first, changing enum bit values would alter protocol meaning, so sorting by an explicit presentation priority after decoding is the cleaner path. Adding a new flag also requires adding matching presentation data, since the current lookup expects the entry to exist. [Decoding low bits first](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117) [Looking up award presentation before enqueueing](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192)

<span id="read-position" aria-hidden="true"></span>
## Verification Scenarios and Reference Anchors

To check how the flow behaves under pressure, hypothetical event sequences can be tested step by step. For instance, one settlement can produce two items at once while a third arrives during the first animation, where expected scores should update promptly and all three notifications should appear in queue order. Repeating the check with the same flag combinations helps verify whether duplicate rewards are shown sequentially or merged, which should follow interaction requirements rather than having a later message overwrite an earlier one. In the course captions and repository reference, bit operations appear in Chapter 09, Lesson 008 at 05:20, presentation data in Lesson 017 at 04:03, and decoding in Lesson 019 at 04:09, with the source pinned to commit eb646e5 in Shuyang Xing's learning repository.
