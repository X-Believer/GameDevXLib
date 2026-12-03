---
title: "A renamed input action never activates the selected gamepad skill"
subtitle: "This sample uses legacy input actions and an enum."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation FGameplayAbilityInputBinds The does not"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultInput.ini · ActionName=\"Ability3\"", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultInput.ini#L131"}, {"label": "GDHeroCharacter.cpp · FGameplayAbilityInputBinds", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L318"}, {"label": "README.md · The `DisplayName` does not matter.", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L1776"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-006", "gas-scenario-008", "gas-1"]
interviewScenario: "A designer names a normal action Blink, keeps the enum member Ability3 and changes only its display name to Blink. The physical button works, yet the ability never activates. Why can the confirm action have two different names?"
---

## Concepts

This sample uses legacy input actions and an enum. Normal ability bindings use the enum member name. Confirm and cancel have explicit mappings in the binding parameters.

## Suggested answer

Compare the actual ActionName in DefaultInput.ini with the enum identifier, then inspect the AbilityInputID used at grant time. BindASCInput supplies the strings ConfirmTarget and CancelTarget alongside their distinct numeric Confirm and Cancel slots. For the new action, map the button to Ability3 or change the enum member, action and ability configuration together and rebind.

## Follow-up

If only the physical key changes from Q to a gamepad button, does the ability input ID need to change?
