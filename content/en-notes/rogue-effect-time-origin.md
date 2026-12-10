---
title: "What Second Should a Late-Joining Teammate’s Burn Countdown Start From?"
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

Consider a common multiplayer scenario: the server applies an eight-second burn effect at timestamp 100, and a teammate only receives that state update at timestamp 103. If the client spins up a fresh eight-second local countdown the moment the packet arrives, the on-screen indicator will linger three seconds longer than the actual gameplay effect. Preventing this mismatch requires synchronizing a single shared fact—when the effect actually began—rather than having every client run an identical local timer from arrival.

<span id="calculate-remaining-time-from-a-common-origin" aria-hidden="true"></span>

## Derive Remaining Display Time from a Common Origin

Referencing pinned commit be43c84 from Shuyang Xing's personal study repository, `URogueActionEffect` sets up its duration timer when `Duration` is greater than 0, invoking `StopAction` upon expiration, while the periodic timer loops `ExecutePeriodEffect` when `Period` is greater than 0. It is worth noting that this serves as a periodic logic callback rather than a UI floating-text event, and not every periodic effect should be strictly equated with damage. On the UI side, `GetTimeRemaining` does not read the remaining time from the local timer: when a valid `GameState` is available, it calculates `TimeStarted` + `Duration` minus `GetServerWorldTimeSeconds()`, clamping the result at 0 via `FMath::Max`; it only falls back to returning `Duration` when `GameState` is unavailable. Following the previous scenario where the server triggers an 8-second effect at 100 seconds, reading the value at 103 seconds yields an expected remaining time of 5 seconds, dropping to 0 at 108 seconds and beyond. These figures represent expected outcomes derived from the replicated start timestamp and estimated server time, rather than empirical results reproduced in live testing. [Duration and periodic timers](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L13-L29) · [Clock used to display remaining time](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L51-L60)

Tracing further up into the parent class `URogueAction` reveals that `TimeStarted` is marked for network replication. In this pinned commit, `StartAction_Implementation` first assigns `TimeStarted = GetWorld()->TimeSeconds` inside the `GetOwningComponent()->GetOwnerRole() == ROLE_Authority` check, and then unconditionally executes the exact same assignment immediately after exiting that conditional block. From a static code analysis perspective, if a client also enters this startup path, its local World time could potentially race against the authoritative start time replicated from the server—though this remains a static risk assessment rather than a confirmed race condition or reproduced bug. Consequently, when troubleshooting sudden jumps in countdown UI, the sound approach is to log which machine last wrote to `TimeStarted` and when, distinguishing network property updates from local startup execution instead of immediately blaming server clock drift. [Where starting an action writes TimeStarted](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L24) · [Replicating the start timestamp](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L65-L72)

<span id="include-a-late-observer" aria-hidden="true"></span>

## Test Coverage for Late Observers

Verifying that this calculation holds up requires testing beyond the moment an effect is first applied. A thorough check involves opening the status panel right as the burn starts, opening it again halfway through the duration, and having an additional client join mid-effect. Throughout these steps, record the raw `TimeStarted` timestamp, the estimated server time, the remainder shown on the UI, and whether the gameplay effect itself is still active. Keeping the raw timestamp inspection separate from the display readout is what exposes bugs where the underlying effect expires right on schedule while the UI label has only just begun counting down from eight.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Where to Follow Along in the Course and Source

To inspect these mechanics directly alongside the original study materials, check the course captions at Lecture 18, lesson 2 (12:31) for starting effects, and Lecture 25, lesson 3 (03:00) for retrieving server time. The corresponding implementation details can be cross-referenced directly in Shuyang Xing’s learning commit `be43c84`.
