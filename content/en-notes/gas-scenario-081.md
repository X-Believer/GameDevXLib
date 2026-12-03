---
title: "What would you fix first when an overhead health bar receives NaN?"
subtitle: "Division by zero is a presentation boundary."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · SetHealthPercentage(Health / GetMaxHealth())", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L180"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-080", "gas-scenario-082", "gas-7"]
interviewScenario: "Max health is initialized one frame late and a current-health callback arrives first. The overhead bar flickers or receives NaN. How would you make the display and simulation robust?"
---

## Concepts

Division by zero is a presentation boundary. Max-health validity also belongs to the data model. Presentation guards cover every ratio path while initialization or attribute rules establish the game invariant.

## Suggested answer

CreateHUD protects its first ratio with Max(max,1), while the PlayerState overhead bar divides directly. Log both raw values and the setter invoked, then use a consistent empty or zero state for invalid ratios and reject nonfinite output. Define whether max health may be zero in game state. Test zero max, late max, and health actually falling to zero as separate cases.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L179-L181).

```cpp
// This floating-bar update divides directly by MaxHealth. The HUD initialization path applies a guard.
{
    HeroFloatingStatusBar->SetHealthPercentage(Health / GetMaxHealth());
}
```

## Follow-up

If zero means this unit has no health pool, should the UI hide the bar or show an empty one?
