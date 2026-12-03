---
title: "Why should a shot just after releasing aim use the hip-fire animation?"
subtitle: "Animation selection depends on the effective state."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation FireIronsightsMontage"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · FireIronsightsMontage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L37"}, {"label": "GDGA_FireGun.cpp · State.AimDownSights.Removal", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L35"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-032", "gas-scenario-034", "gas-9"]
interviewScenario: "State.AimDownSights and its Removal child are visible together. What happens if you test the first condition alone?"
---

## Concepts

Animation selection depends on the effective state. Hierarchical matching and a transitional removal tag affect what a single tag query appears to say.

## Suggested answer

The ability defaults to FireHipMontage. It picks FireIronsightsMontage only if ADS matches and State.AimDownSights.Removal does not. Record both queries and the asset chosen at the decision point. Fire while steadily aiming, during removal, and after removal. The transition should not briefly select the aimed animation again.

## Follow-up

If the decisions match but a remote player sees the wrong pose, which side’s selected montage would you compare next?
