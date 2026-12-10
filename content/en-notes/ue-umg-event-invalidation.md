---
title: "Who Is Still Refreshing the Health Bar When the Character Stands Still?"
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

Imagine a scenario where a character stands still with unchanged health, yet UI-related work still shows up in the trace—our first move should be identifying exactly which widget is running. Before taking actual measurements, we shouldn't assume there is a busy, standalone UI thread, nor should we jump to treating the Game Thread as a confirmed bottleneck. A scene can simultaneously contain a local HUD and floating health bars above other characters, and within the GASDocumentation architecture, initialization, attribute-change responses, and actual rendering are handled by separate components. To pinpoint the cause accurately, we need to record health reads, layout updates, and repaints separately, letting the evidence for each guide our investigation.

<span id="first-determine-which-layer-is-working" aria-hidden="true"></span>
## Breaking Down the Three Layers of Idle Overhead

A health bar that looks completely frozen on screen can still be performing three kinds of work under the hood. First, UMG's traditional property binding repeatedly polls game objects for values every frame. Second, whenever widget text or dimensions change, Slate may need to recalculate layout across surrounding elements. Third, even when layout stays intact, widgets whose draw data changes still require redrawing. Observing that a getter function runs every frame confirms only the first layer of cost; slapping a render cache onto the entire HUD at that point does nothing to explain why the getter is still firing. [Epic's Event Updates and Invalidation Guidelines](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

To stop unnecessary work cleanly, split the health bar's requirements into three parts. Background frames and static text labels remain unchanged over long periods, making them ideal candidates for Slate to cache and reuse precomputed layout and draw data. When health actually changes, the progress bar and numeric readout each need a single valid update. As for low-health warning flashes, driving them by altering widget size or padding every frame forces neighboring components to re-layout repeatedly. Turning that flash into a material-only visual effect shifts the animation math to the GPU, though deploying to mobile devices still requires evaluating pixel fill rate and translucent overdraw costs. [Epic's Explanation of Animation CPU Costs and Layout](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

<span id="track-the-changes-in-life-within-the-project" aria-hidden="true"></span>
## Tracing a Health Update Through GASDocumentation

Following an attribute lifecycle through the codebase clarifies where each responsibility lives. In `AGDPlayerController::CreateHUD`, the code verifies the local controller and `PlayerState`, creates the HUD widget, and immediately populates current health, maximum health, and health percentage. Because subsequent update events fire only when attributes actually change, skipping this initial assignment leaves the interface stuck on its designer defaults. Below is the initialization excerpt from the project: [CreateHUD Source Code](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L25-L47)

```cpp
// Initialize the two values used by the text box.
UIHUDWidget->SetCurrentHealth(PS->GetHealth());
UIHUDWidget->SetMaxHealth(PS->GetMaxHealth());
// The example sets a minimum denominator of 1 to avoid division by zero during initialization.
UIHUDWidget->SetHealthPercentage(
    PS->GetHealth() / FMath::Max<float>(PS->GetMaxHealth(), 1.f));
```

Tracing subsequent runtime updates reveals two separate paths feeding the two health bars on screen. During `BeginPlay`, `PlayerState` registers attribute change delegates for `Health` and `MaxHealth` with the Ability System Component (ASC). The `HealthChanged` callback updates the floating bar above the character's head directly in C++, whereas source code comments point the local HUD's current health updates to an asynchronous Blueprint node. Specifically, `UAsyncTaskAttributeChanged` broadcasts ASC attribute changes to Blueprints and relies on `EndTask` to unsubscribe when cleaned up, while the max health callback also invokes `SetMaxHealth` on the HUD. Consequently, hitting a C++ breakpoint that updates the floating overhead bar does not prove on its own that the local HUD has refreshed. [Division of Labor between Floating Bars and Local HUD](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L169-L221) · [Broadcasting and Unsubscribing of Asynchronous Tasks](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23-L62)

<span id="choosing-the-right-cache-boundary" aria-hidden="true"></span>
## Choosing Cache Boundaries and Construction Timing

Once data flow is clear, define caching boundaries based on how each widget behaves while keeping an eye on the trade-offs introduced by caching.

| Widget behavior | Possible approach | Trade-off to check |
| --- | --- | --- |
| Decorative frames and fixed labels remain unchanged | Use an Invalidation Box for a relatively static subtree, or evaluate global Invalidation | Caching uses memory; changes to parent dimensions can still invalidate the subtree |
| One local visual element changes every frame | Confine changes to that element and evaluate marking only it as Volatile | The element still needs repainting; making the entire tree Volatile expands the work |
| Complex decoration can tolerate a lower update rate | A Retainer Panel renders the subtree to a texture and allows control over its refresh cadence | An additional render target is required; visible changes may wait until the next refresh |

Beyond runtime draw caching, when and how deeply a widget tree is constructed also shapes performance. Hiding a complex details page still incurs the construction and memory overhead of its child widgets if they are instantiated upfront. Keep always-visible elements like the health bar tied to HUD creation, while deferring rarely viewed screens—such as a character biography page—until the user opens them for the first time. For container layout, if every attribute row wraps its contents in a separate `Canvas Panel`, verify whether those hierarchy layers and overlapping bounds are genuinely needed before testing lighter vertical or horizontal boxes. Separating these concerns isolates the one-time construction spike of opening a menu from its ongoing rendering cost once open. [Epic's Guide to Loading, Layout, and Caching Decisions](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

After migrating updates from frame polling to change notifications, validate three lifecycle scenarios before tuning render caches:
1. **Idle for ten seconds**: Keep the character stationary and confirm that getter read counts drop sharply.
2. **Apply a single hit**: Trigger one health change and verify that only the affected bar and readout refresh.
3. **Close and recreate the HUD**: Destroy and rebuild the widget to confirm it initializes from the character's current live health.

If the third check fails, the code likely listens for change events while missing the initial value assignment upon creation. Fix initial state synchronization before investing time in render caching.

<span id="conduct-a-round-of-experiments-to-distinguish-the-causes" aria-hidden="true"></span>
## Running an Experiment That Isolates Root Causes

Recording idle getter calls, actual widget writes on change, and per-frame execution time separately makes it possible to tell which change eliminated polling and which reduced rendering overhead.

1. **Isolate a single health bar**: Modify only one health bar for comparison. Version A keeps traditional Blueprint property bindings to read health. Version B reads health once at initialization, listens for `Health` and `MaxHealth` changes, terminates the listener when the widget closes, and rereads current values when reopened. Keep visual styling, window resolution, and update sources identical across both versions.
2. **Separate read counts from write counts**: Instrument getter function calls and actual widget writes independently. Hold the test character's health steady for ten seconds, then use test inputs to modify current health, modify max health on its own, and alter values while the widget is hidden before reopening it. Check specifically whether max health changes recalculate the fill ratio, whether reopening restores an accurate first frame, and whether duplicate subscriptions cause a single change to fire multiple times.
3. **Inspect invalidations with Slate Insights**: Enable the `Slate Insights` plugin, launch Standalone Game with `-trace=slate`, and open the captured trace. In `Slate Frame View`, inspect a frame where health changes alongside the static frames right before and after it, logging every invalidation reason and every widget listed under `Update`. If binding calls have dropped yet layout continues invalidating repeatedly, disable size animations, dynamic text, and outer containers one by one to pinpoint the trigger. Finally, compare game-thread frame times before and after the changes—without actual trace samples, never estimate milliseconds saved simply by counting widgets. [Epic's harvesting steps and flag explanations](https://dev.epicgames.com/documentation/en-us/unreal-engine/slate-insights-in-unreal-engine?application_version=5.3)
