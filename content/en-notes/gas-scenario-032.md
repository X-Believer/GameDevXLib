---
title: "Why is firing blocked while another skill is winding down?"
subtitle: "Ability tags describe an ability."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · ActivationBlockedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L19"}, {"label": "GDGA_FireGun.cpp · ActivationOwnedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L17"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-031", "gas-scenario-033", "gas-9"]
interviewScenario: "An added skill owns a child of Ability.Skill. Movement works but firing does not activate. Which tag sets matter?"
---

## Concepts

Ability tags describe an ability. Activation-owned tags are granted while active, and activation-blocked tags are tested on activation. A parent query can match child tags.

## Suggested answer

The firing constructor uses Ability.Skill.Ability1 in both its ability and activation-owned tags, and blocks activation on Ability.Skill. Capture the ASC’s actual owned tags at denial, then trace who granted each one and when it should be released. Putting a classification tag on another ability alone does not grant it to the actor. Compare classification only, a genuinely owned child, and the same child after removal.

## Follow-up

If reload is the only action that should exclude firing, how would you narrow the block without serializing all skills?
