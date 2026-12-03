---
title: "Controller turning differs at 30 and 120 FPS after an input remap"
subtitle: "Mouse motion supplies deltas, while stick deflection represents a sustained turn rate."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::TurnRate"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultInput.ini · AxisName=\"TurnRate\",Scale=1.000000,Key=Gamepad_RightX", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultInput.ini#L143"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::TurnRate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L70"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::Turn(float Value)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L214"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-064", "gas-scenario-066", "gas-11"]
interviewScenario: "Hold the right stick for one second on two clients with the same sensitivity but different frame caps. They turn by different amounts, while the mouse feels normal. How would you isolate a local input error from remote presentation?"
---

## Concepts

Mouse motion supplies deltas, while stick deflection represents a sustained turn rate. Integrating the latter over elapsed time keeps a fixed-duration turn consistent.

## Suggested answer

DefaultInput.ini sends MouseX to Turn and the right stick's X axis to TurnRate. Turn passes the value through. TurnRate multiplies it by BaseTurnRate and DeltaTimeSeconds. Record the mapping, samples, frame deltas and accumulated control yaw on each owning client before comparing a remote observer's view. Test constant stick deflection for one second and equal total mouse travel separately to catch a remap that routes both to one handler.

## Follow-up

If both frame caps give the same owner-side angle but the observer sees steps, where would you measure next?
