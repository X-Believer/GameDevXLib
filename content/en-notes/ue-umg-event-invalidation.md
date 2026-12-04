---
title: "Who keeps refreshing the health bar while the character stands still?"
subtitle: "Following the GAS delegation, HUD initialization, and Slate caching, we separately handle data polling, layout failures, and repainting."
kind: "教程精读"
group: "Epic Games"
categories: ["engine", "source", "authors"]
sourceAuthors: ["Epic Games", "Dan Kestranek"]
keywords: "Slate UMG HUD Invalidation Retainer Panel Slate Insights Volatile Property Binding: Health Bar, Event-Driven GetGameplayAttributeValueChangeDelegate, AsyncTaskAttributeChanged"
status: "全文与源码对照"
related: ["ue-gameplay-timer-cadence", "ue-primary-assets-bundles", "looman-framework-lifetime"]
sources: [{"label": "Epic · Optimization Guidelines for UMG（UE 5.3）", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3"}, {"label": "Epic · Slate Insights（UE 5.3）", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/slate-insights-in-unreal-engine?application_version=5.3"}, {"label": "GASDocumentation · Attribute Subscription and Callbacks for PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L144-L195"}, {"label": "GASDocumentation · CreateHUD", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11-L57"}, {"label": "GASDocumentation · Blueprint Listening Tasks and Unbinding", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23-L62"}]
---

The corner HUD and a bar floating over an actor can both display health. In GASDocumentation, initialization, attribute changes and the actual draw go through different parts of the UI. If a trace shows work while the actor stands still, find the widget first. Record when it reads health, when its layout changes and when it draws. Each event can cost time and calls for a different point of inspection.

## First, determine which layer is working.

A static health bar may still perform three functions. UMG's traditional property binding will repeatedly retrieve values from game objects. After the control text or size is changed, Slate may need to recalculate the layout. Even if the layout remains unchanged, controls whose drawing data changes may still need to be redrawn. Observing that a value retrieval function is called "every frame" confirms only the first point. Directly applying caching to the entire HUD is difficult to explain why the value retrieval function is still running. [Epic's Event Updates and Invalidation Guidelines](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

The blood bar can be broken down into three requirements. The bottom frame and text labels should remain static for a long time, allowing Slate to reuse the already prepared information. When the health value changes, both the progress bar and the numerical value need to be updated effectively. If the flashing is triggered every frame to change the layout, it will also cause surrounding components to repeat their layout. By making the flashing only a visual effect that changes the material, the animation calculations can be delegated to the GPU. However, when deploying on mobile devices, the cost of filling and transparent overlays still needs to be evaluated. [Epic's Explanation of Animation CPU Costs and Layout](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

## Track the changes in life within the project

`AGDPlayerController::CreateHUD` checks the local controller and PlayerState. After creating the interface, it immediately sets the current health, maximum health, and percentage. Subsequent events only occur when the properties change. If this step is missed during the initial display, the interface may remain at the designer's default values. Below is an excerpt from the project's initialization. [CreateHUD Source Code](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L25-L47)

```cpp
// Initialize the two values used by the text box.
UIHUDWidget->SetCurrentHealth(PS->GetHealth());
UIHUDWidget->SetMaxHealth(PS->GetMaxHealth());
// The example sets a minimum denominator of 1 to avoid division by zero during initialization.
UIHUDWidget->SetHealthPercentage(
    PS->GetHealth() / FMath::Max<float>(PS->GetMaxHealth(), 1.f));
```

Along with subsequent updates, you will encounter two health bars on the screen. The `BeginPlay` method of the PlayerState registers delegates for Health and MaxHealth with the ASC. The `HealthChanged` callback updates the floating bar at the character's head in C++. The source code comments point to the local HUD's current health value being updated by an asynchronous node in the blueprint. The `UAsyncTaskAttributeChanged` attribute changes are broadcast to the blueprint, and the `EndTask` method is responsible for unsubscribing. The maximum health callback also calls the HUD's `SetMaxHealth` method. Therefore, seeing the floating health bars changed in C++ does not allow us to determine whether the local HUD is refreshed based solely on this breakpoint. [Division of Labor between Floating Bars and Local HUD](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L169-L221) · [Broadcasting and Unsubscribing of Asynchronous Tasks](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23-L62)

## Choosing the right cache boundary

| Behavior of Controls | Approaches that can be tried | The cost of simultaneous observation |
| --- | --- | --- |
| Decorative frames and fixed labels remain unchanged over time | Allow relatively static subtrees to use Invalidation Box, or evaluate global Invalidation | Caching consumes memory, and changes in parent size may still cause subtree failures |
| Frame-by-frame change of a local visual element | Limit changes to this element, evaluating only those marked as Volatile. | This element still needs to be repainted. Setting the entire tree as Volatile will expand the scope of work. |
| Acceptable low update rate for complex decorations | The Retainer Panel draws sub-trees onto the texture, allowing control over the refresh rate. | One more rendering target, and the display changes may wait until the next refresh. |

It is also necessary to consider the moment of the control tree's construction. Hiding a complex detail page may still incur the cost of constructing and managing its child controls. A frequently visible health bar can be created when the HUD is in use, while a character's biography page, which is only viewed occasionally, can be created upon first opening. If each row of properties contains a Canvas Panel, it is important to check the hierarchy and occlusion to ensure they are properly arranged. Then, consider arranging them vertically or horizontally. This approach allows for separate handling of the construction peak of the menu when it is opened, as well as its ongoing overhead after it is opened. [Epic's Guide to Loading, Layout, and Caching Decisions](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

After moving updates to a change notification, test three cases. Idle for ten seconds and count the reads. Apply one hit and check which widgets update. Close and recreate the HUD to see whether it starts from the current health. If the third case fails, fix initial state before spending time on rendering caches.

## Conduct a round of experiments to distinguish the causes

By separately recording the number of calls during idle periods, the updates to controls when they change, and the actual time per frame, it is possible to determine which changes eliminated polling and which reduced rendering costs.

1. First, only one health bar needs to be modified. Version A uses the traditional blueprint method to read the health value. Version B reads the value once at initialization and listens for changes in Health and MaxHealth. The listening is terminated when the interface is closed, and the current value is reread when the interface is reopened. Both versions use the same style, window size, and source of updates.
2. Count the number of function calls and actual control writes separately. Maintain the test character's health constant for ten seconds, then change the current value with the test input, individually change the upper limit, and reopen the interface after changing the value during the hidden period. Focus on whether the change in the upper limit can recalculate the proportion, whether it returns to the correct first frame after reopening, and whether a single change will trigger multiple times due to repeated subscriptions.
3. Enable the Slate Insights plugin. In the Standalone Game, use `-trace=slate` to start the game, and open the generated trace. In the **Slate Frame View**, select a frame with changes and the previous and subsequent static frames. Record the reasons for invalidation and the controls that appeared during the update. If the number of bound calls has decreased but the layout still fails repeatedly, disable size animations, dynamic text, and outer containers one by one, and identify the trigger. Then compare the game thread frame time before and after the changes. Without sampling records, it is not possible to infer how many milliseconds have been saved based on the number of controls. [Epic's harvesting steps and flag explanations](https://dev.epicgames.com/documentation/en-us/unreal-engine/slate-insights-in-unreal-engine?application_version=5.3)
