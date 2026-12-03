---
title: "Why is the bar stale after max health increases?"
subtitle: "A percentage is derived from two inputs."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation MaxHealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · MaxHealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L152"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-079", "gas-scenario-081", "gas-7"]
interviewScenario: "Max health rises from 100 to 200, while the final current value remains 50. The label shows 50/200, but the main HUD remains half full. Which paths would you examine?"
---

## Concepts

A percentage is derived from two inputs. Changing the denominator must invalidate the display. The overhead bar and the main HUD consume updates differently.

## Suggested answer

MaxHealthChanged recomputes the overhead percentage but only calls SetMaxHealth on the main HUD. CreateHUD pushes an initial percentage. Subsequent behavior depends on the UMG implementation. Trace both setters, then have the main HUD recompute from both current values when either input changes. Assert that the final 50/200 bar is one quarter full.

## Follow-up

How would you avoid flashing a false full-health state when updates arrive separately?
