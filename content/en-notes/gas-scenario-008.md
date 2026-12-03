---
title: "Rebuilding the input component silences every ability on the same pawn"
subtitle: "A boolean records that binding succeeded at some point."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::BindASCInput ASCInputBound true"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::BindASCInput", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L313"}, {"label": "GDHeroCharacter.cpp · ASCInputBound = true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L321"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-007", "gas-scenario-009", "gas-1"]
interviewScenario: "A rebinding feature creates a new InputComponent and calls SetupPlayerInputComponent again on the same character. Axes work and the ASC is valid, but ability bindings are gone. How would you test the guard?"
---

## Concepts

A boolean records that binding succeeded at some point. It carries no identity for the input component on which the bindings were installed.

## Suggested answer

Log the component address and ASCInputBound on the first bind and after replacement. The successful first call sets the guard on the character. The second skips the GAS bind while SetupPlayerInputComponent still registers axes. If replacement is supported, track the bound component and manage rebinding when its identity changes. Count notifications for two calls with the same component and for one replacement to catch duplicate handlers.

## Follow-up

What can go wrong if every call simply resets ASCInputBound to false?
