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

Follow `MaxHealthChanged` to each widget. The overhead bar recomputes `GetHealth / MaxHealth` in that callback. The main HUD receives `SetMaxHealth`. Its creation path sets the initial percentage, but keeping it current depends on the UMG implementation.

Log what both setters receive and confirm that 200 reaches the main HUD. Have the widget update the percentage from its latest values whenever either input changes. Assert two separate results at the end: the label reads 50/200 and the bar is at 0.25.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-080-en.svg" width="960" height="320" loading="lazy" decoding="async" alt="Current health is 50 in both views. The bar is half full at a maximum of 100, and one quarter full at 200.">
  <figcaption>The example gives final value pairs of 50/100 and 50/200. Check the numeric label and the fill in the same test.</figcaption>
</figure>

## Follow-up

How would you avoid flashing a false full-health state when updates arrive separately?
