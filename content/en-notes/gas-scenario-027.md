---
title: "Why do two instances of the same ammo AttributeSet still share the wrong magazine?"
subtitle: "A gameplay attribute identifies a property of an AttributeSet class."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::GetGunComponent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · concepts-as-design-itemattributes-attributeset", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L38"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::GetGunComponent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L150"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-026", "gas-scenario-028", "gas-9"]
interviewScenario: "Design review: two weapon instances contribute separate AmmoSets of the same class to one ASC. How would a GE choose its destination?"
---

## Concepts

A gameplay attribute identifies a property of an AttributeSet class. Holding two objects in an array does not give attribute lookup an inventory-slot selector.

## Suggested answer

The README documents selection of the first matching instance by class. Inspect both pointers and the item referenced by the spec, then apply the same attribute modification to each intended weapon and compare the actual destination. For duplicate weapons, an item field can hold the independent clip, with one character set for shared reserves by ammo type. The local GD firing ability only uses the character’s gun component. A duplicate-weapon inventory would be an extension.

## Follow-up

If only one weapon of each type is allowed, what in-flight updates still matter on removal?
