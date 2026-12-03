---
title: "One elimination earns three awards. Which one should the HUD show first?"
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

A single elimination can result in both rapid consecutive scores and a break of consecutive wins. When expressed using a single mutually exclusive type, one feedback must be sacrificed. The project places each condition in different binary bits, allowing multiple results to be retained at one time; such additional data is transmitted separately.

## A package can contain multiple items, but a frame can only contain one item.

The settlement process processes multiple conditions in sequence, and after summarization, the results are sent to the winning players. The client checks each 16-bit data bit, unpacks the set flags into individual items, and then uses each item to display icons and text. The display queue retrieves elements in sequence through a timer. Any rewards received during processing are simply queued up, while the scores are already broadcast before being added to the queue. [Server-side cumulative multiple conditions](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L49-L71) [Decoding from low to high](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117) [Consume the broadcast queue in sequence](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L120-L137) [Using type query to perform back-to-back queueing](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192)

The implementation makes the display order within one message run from the lowest bit to the highest. If the rarest award should appear first, changing enum bit values would also change the meaning of the protocol. Instead, decode the flags and sort by an explicit presentation priority. When adding a flag, add the corresponding presentation data too: the current lookup expects the entry to exist. [Decoding low bits first](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117) · [Looking up award presentation before enqueueing](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192)

## Verify the design by comparing two consecutive events

Let a single settlement generate two items at the same time, and then introduce a third item during the first animation. The expected scores should be updated in a timely manner, with all three notifications appearing in sequence. Review the combinations of the same flags to determine whether the system displays them sequentially or combines duplicate rewards; this should be determined by the interactive requirements, not by the last message overriding the previous one.

## read position

Chapter 09 covers bit operations in Lesson 008 at 05:20, presentation data in Lesson 017 at 04:03 and decoding in Lesson 019 at 04:09. The source is pinned to eb646e5 in Shuyang Xing's learning repository.
