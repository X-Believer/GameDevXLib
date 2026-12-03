---
title: "When porting an older project, should every ASC call InitGlobalData?"
subtitle: "The TargetData script-struct cache belongs to the process-wide GAS globals."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDEngineSubsystem::Initialize"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDEngineSubsystem.cpp · UGDEngineSubsystem::Initialize", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/GDEngineSubsystem.cpp#L7"}, {"label": "GASDocumentation.uproject · \"EngineAssociation\": \"5.3\"", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/GASDocumentation.uproject#L3"}, {"label": "README.md · concepts-asg-initglobaldata", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L116"}, {"label": "GDHeroCharacter.cpp · InitAbilityActorInfo(PS, this)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-024", "gas-1"]
interviewScenario: "A UE 5.2 TargetData tutorial is being applied to this sample. Its EngineSubsystem includes AbilitySystemGlobals.h but only calls its parent Initialize. A teammate proposes calling InitGlobalData whenever a hero is created. How would you check the premise?"
---

## Concepts

The TargetData script-struct cache belongs to the process-wide GAS globals. InitAbilityActorInfo establishes an individual ASC’s owner and avatar. Their lifetimes and failure symptoms differ, and engine version determines who initializes the globals.

## Suggested answer

First check the project’s 5.3 engine association. The README’s InitGlobalData section describes a one-time project call for UE 4.24–5.2 and automatic engine initialization from 5.3 onward. The project’s UGDEngineSubsystem::Initialize indeed calls only Super. Break in the 5.3 engine’s GetAbilitySystemGlobals and InitTargetDataScriptStructCache, then in the character’s InitAbilityActorInfo. Observe the first access to globals and two successive hero spawns. If the global cache is ready but one hero has the wrong avatar, trace that hero’s actor-info setup.

## Follow-up

If the same plugin must support 5.2, which layer would own its one-time setup and how would you verify it across map changes?
