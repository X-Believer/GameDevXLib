---
title: "An old respawn timer destroys a hero who has already been revived"
subtitle: "A controller captured by a timer and the pawn it possesses when the timer fires have different lifetimes."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGASDocumentationGameMode::HeroDied OldSpectatorPawn"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GASDocumentationGameMode.cpp · AGASDocumentationGameMode::HeroDied", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24"}, {"label": "GASDocumentationGameMode.cpp · APawn* OldSpectatorPawn = Controller->GetPawn()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L75"}, {"label": "GASDocumentationGameMode.cpp · OldSpectatorPawn->Destroy()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L77"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-065", "gas-scenario-067", "gas-11"]
interviewScenario: "Add an administrative early revive. The player possesses a new pawn after two seconds, then gets replaced again at five seconds. How would you prove a stale server callback is responsible?"
---

## Concepts

A controller captured by a timer and the pawn it possesses when the timer fires have different lifetimes. A valid death request can become stale during a new life.

## Suggested answer

Log the pawn held by the same `Controller` at three points. When `HeroDied` schedules the timer, the controller holds spectator A. Two seconds later the added early-revive path gives it hero B. At five seconds the old `RespawnHero` calls `Controller->GetPawn()`, which now returns B. The callback unpossesses and destroys that pawn without checking whether it is the original spectator.

Store a cancellable timer handle per controller to cancel the schedule on an early revive. The callback can also verify the expected spectator and life ID. Test repeat death requests and players leaving or being revived early to see whether callbacks can still affect a later life.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-066-en.svg" width="960" height="320" loading="lazy" decoding="async" alt="The controller starts with spectator A, takes hero B at two seconds, and the old callback looks up and destroys B at five seconds.">
  <figcaption>The timer stores the controller and queries its current pawn when it runs.</figcaption>
</figure>

## Follow-up

Even if the early-revive path clears a timer, what identity should the callback verify for itself?
