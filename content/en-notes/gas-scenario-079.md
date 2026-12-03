---
title: "Why does a remote hero’s overhead bar use the local controller?"
subtitle: "The observing viewport, owning player of the widget, observed hero, and ASC owner can be different objects."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation InitializeFloatingStatusBar"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · InitializeFloatingStatusBar", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L121"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-078", "gas-scenario-080", "gas-7"]
interviewScenario: "A client can see its opponent, but the overhead bar disappears. Replacing the check with IsLocallyControlled on the displayed hero leaves only the local hero’s bar. What is wrong with that check?"
---

## Concepts

The observing viewport, owning player of the widget, observed hero, and ASC owner can be different objects. Combining their identities can exclude every remote hero.

## Suggested answer

InitializeFloatingStatusBar waits for the observed hero’s ASC, creates a widget with this world’s local controller, and attaches it to the observed hero’s component. Log viewport availability, widget class, target ASC validity, and the component’s widget. Retain the split between the observer that creates the view and the target that supplies its data. Test both perspectives with separate clients and a headless server.

## Follow-up

Which observers will be missed if a split-screen implementation hardcodes controller zero?
