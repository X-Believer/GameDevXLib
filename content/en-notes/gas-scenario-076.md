---
title: "Why does a newly created HUD show zero after health has arrived?"
subtitle: "A subscription usually describes future changes."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation CreateHUD HealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · CreateHUD", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11"}, {"label": "GDPlayerState.cpp · HealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L151"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-077", "gas-7"]
interviewScenario: "The client already has 85/100 in PlayerState when its HUD first appears, yet the bar starts at zero. How do you separate replication from UI initialization?"
---

## Concepts

A subscription usually describes future changes. A snapshot initializes a newly attached view. Valid replicated state and a valid rendered value are separate checks.

## Suggested answer

Log the local controller, PlayerState, and sampled health in CreateHUD, then record the UMG binding and first-paint times. The sample pushes initial values after AddToViewport, while HealthChanged delegates live HUD updates to Blueprint. If the value resets to zero, check whether Blueprint construction overwrites 85. In a test, deliver state before creating the widget, then deal ten damage. The bar should show 85 and then 75.

![The widget starts with a state snapshot and then follows attribute change events.](/labs/gas-scenarios/hud-updates.svg)

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L39-L44).

```cpp
// A newly created widget receives the current snapshot and then follows change events.
UIHUDWidget->AddToViewport();

// Set attributes
UIHUDWidget->SetCurrentHealth(PS->GetHealth());
UIHUDWidget->SetMaxHealth(PS->GetMaxHealth());
UIHUDWidget->SetHealthPercentage(PS->GetHealth() / FMath::Max<float>(PS->GetMaxHealth(), 1.f));
```

## Follow-up

How would you prevent a stale snapshot from overwriting a change that arrives during binding?
