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
interviewScenario: "Map a controller button to a legacy Input Action named Blink. The ability still uses Ability3 as its AbilityInputID, with only the enum's editor DisplayName changed to Blink. The hardware input arrives and the normal ability never starts. Why can the confirmation action use a different name?"
---

## Concepts

In this UE 5.3 sample the legacy input system maps physical controls to action names. For normal abilities the ASC then matches the action to the real EGDAbilityInputID member name, and looks for a granted spec with that input ID. DisplayName supplies the editor's label.

## Suggested answer

Compare DefaultInput.ini, the enum declaration and the AbilityInputID used for grant. One fix keeps Ability3 as the enum member and the action name. Renaming the identifier requires changing the action and ability configuration too, then binding again. The project explicitly passes ConfirmTarget and CancelTarget along with their enum values in FGameplayAbilityInputBinds, so those two action names can differ.

Map the same physical button to the Ability3 action as a control experiment. Then change the physical control while preserving the action name and spec input ID. That verifies a hardware remap separately from the ASC binding.

## Follow-up

If only the physical key changes from Q to a gamepad button, does the ability input ID need to change?
