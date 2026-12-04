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
interviewScenario: "A local rebinding flow replaces the InputComponent for the same Pawn and calls SetupPlayerInputComponent again. Movement works, but actions wired through the ASC no longer fire. Why does ASCInputBound still report a successful bind?"
---

## Concepts

Movement bindings and ability bindings are installed on a specific InputComponent. ASCInputBound records whether the ability bindings were successfully installed at some point. The flag and the component have different lifetimes when the component can be rebuilt.

## Suggested answer

Both SetupPlayerInputComponent and OnRep_PlayerState can call BindASCInput. The first call with a valid ASC and input component installs bindings and sets ASCInputBound. After replacement, movement is installed on the new object while the true flag skips the ASC step. For a rebuildable component, track the specific object used last time and retire any old bindings as needed before wiring the new one.

Log the component identifier, flag and number of installed ability bindings at Setup and BindASCInput. Call twice with the same component, then with a replacement. Each active object should get exactly one set. Keeping the old component alive for the test helps detect duplicate callbacks.

## Follow-up

What can go wrong if every call simply resets ASCInputBound to false?
