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
interviewScenario: "The hero holds Aim, releases it and fires immediately. At that moment, the ASC matches both State.AimDownSights and State.AimDownSights.Removal. Which animation should the sample choose, and how would you prove it?"
---

## Concepts

Hip fire and aiming use different montages. The ability consults the ASC to choose one. HasMatchingGameplayTag uses the tag hierarchy, so a query for the parent aiming tag alone cannot distinguish active aim from a state that includes a removal child.

## Suggested answer

FireGun starts with FireHipMontage. It switches to FireIronsightsMontage only if the aiming query matches and State.AimDownSights.Removal does not. Both queries are true in the described frame, so the hip-fire default stays in place.

Log both query results plus the selected asset at the branch. Compare sustained aim, release with removal still present and fully cleared aim. This distinguishes a questionable tag read or asset assignment from a conclusion based only on the button state.

## Follow-up

If the decisions match but a remote player sees the wrong pose, which side’s selected montage would you compare next?
