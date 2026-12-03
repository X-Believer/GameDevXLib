---
title: "Why start with the widget class when a minion name goes missing?"
subtitle: "The overhead component, widget class, and data fed to the widget are distinct layers."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDMinionCharacter.cpp · SetCharacterName(CharacterName)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L72"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-087", "gas-scenario-089", "gas-7"]
interviewScenario: "A remote client sees the minion and the hero’s overhead bar, but the minion’s name is missing. A branch also moved the enemy widget asset. How would you separate the two issues?"
---

## Concepts

The overhead component, widget class, and data fed to the widget are distinct layers. A hard-coded asset path can stop resolving after a move or during cooking.

## Suggested answer

The minion uses StaticLoadClass with a concrete asset path and logs a failure. BeginPlay creates a widget when there is a local controller and valid class, associates it with the component, and sets CharacterName. Check the resolved class first, then trace the Blueprint name setter. Retest the moved asset in a packaged client and separately test an empty name.

## Follow-up

If opposing teams see different aliases for the same minion, where should the presentation obtain that data?
