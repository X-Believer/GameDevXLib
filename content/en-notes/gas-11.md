---
title: "Why does reattaching a HUD make one attribute change refresh it twice?"
subtitle: "The same panel is removed and reattached. One heal now triggers two UI callbacks. How can you distinguish two surviving listener proxies from a single proxy registered twice for the same attribute?"
kind: "面试题"
group: "项目追问"
categories: ["engine", "gas", "source"]
keywords: ["GAS", "GASDocumentation", "UMG", "HUD", "attribute listeners", "duplicate bindings", "duplicate callbacks", "NativeConstruct", "NativeDestruct", "AsyncTaskAttributeChanged", "AddUObject", "RemoveAll", "EndTask", "garbage collection", "ASC", "UI"]
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "项目源码与 PIE 实测"
related: ["gas-2", "gas-4", "gas-7"]
sources: [{"label": "GASDocumentation · Attribute listeners and HUD cleanup in the README", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-changes"}, {"label": "GASDocumentation · Creating, forwarding and ending attribute-change listeners", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp"}, {"label": "GASDocumentation · How the controller creates and initializes the HUD", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11-L56"}, {"label": "Epic · UE 5.3 multicast delegates and weak UObject references", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/multicast-delegates-in-unreal-engine?application_version=5.3"}, {"label": "Epic · UE 5.3 UserWidget Construct and Destruct", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/UserWidget?application_version=5.3#unreal.UserWidget.construct"}]
---

## Interview question

A player sees one heal above the character's head, but the HUD plays the healing animation twice. A recent UI change lets the same panel leave and re-enter the viewport. A teammate suggests sending attribute-change notifications only on the server. Where would you count events first? How would you distinguish a panel with two listener proxies from one proxy subscribed twice to the same attribute?

## A possible answer

Change the attribute exactly once. Put one counter on the ASC's attribute-change delegate and another in the widget's receiving function. If the first counter reports one event and the second reports two, the duplication occurs between them. Log the panel object, proxy object, attribute name, and each viewport entry and exit. If two distinct proxies forward the same change to the same panel, the old subscription is still live. If the callbacks already arrive twice on the first opening and only one proxy exists, inspect the attribute array passed when the proxy was created. [Project attribute-change node](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L6-L62)

The local directory is named GASShooter, but this example comes from **tranek/GASDocumentation**. Its controller checks the saved `UIHUDWidget` before creating the HUD. After creating it, the controller also writes initial display values such as current health and mana. Two visual updates alone cannot distinguish initialization, duplicate panels and duplicate broadcasts. The README says that the original HUD ends its asynchronous listeners in the widget's Destruct event. The independent test below deliberately changes that wiring to see which observations distinguish the cases. [HUD creation and initial refresh](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11-L56) · [HUD usage in the README](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-changes)

## A single change passes through two delegates

Each call to `ListenForAttributeChange` uses `NewObject` to create a new proxy. It registers a proxy member function with the ASC's delegate for the specified attribute. When the attribute changes, that function forwards the old and new values to the widget through the proxy's own `OnAttributeChanged` dynamic multicast delegate. A single panel can therefore receive the same change through both proxy A and proxy B. The excerpt shows the loop in the project's array overload. The comments were added for this article. [Registration loop](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23-L40) · [Proxy forwarding](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L59-L62)

```cpp
for (FGameplayAttribute Attribute : Attributes)
{
    // Each array entry adds a binding from the ASC to the current proxy.
    // If Health appears twice, the widget receives two forwarded events even when it subscribes to the proxy only once.
    AbilitySystemComponent->GetGameplayAttributeValueChangeDelegate(Attribute)
        .AddUObject(WaitForAttributeChangedTask, &UAsyncTaskAttributeChanged::AttributeChanged);
}
```

`EndTask` calls `RemoveAll(this)` on the delegates for the recorded attributes. Here, `this` is the proxy that receives the ASC notification. Calling it on A removes all bindings to A from that delegate. Calling it on B leaves A's bindings in place. Unreal's `AddUObject` uses a weak reference, so the ASC delegate cannot keep the proxy alive on the widget's behalf. [Project EndTask implementation](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L43-L57) · [Epic on multicast delegates](https://dev.epicgames.com/documentation/en-us/unreal-engine/multicast-delegates-in-unreal-engine?application_version=5.3)

## Attach and remove the same widget twice

This independent, single-player PIE test compiled the project's original attribute proxy unchanged in UE 5.3.2. Each run used the same real `UUserWidget`, first adding it to the viewport, removing it, adding it again and removing it again. After the corresponding `NativeConstruct` or `NativeDestruct` had actually fired, the test increased an attribute by 1. An independent observer on the ASC received **1 notification** in every cell. The table counts calls to the panel's receiver. Two independent editor launches produced the same results. [Epic on repeated Construct events](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/UserWidget?application_version=5.3#unreal.UserWidget.construct)

| Panel subscription policy | Open | Remove | Reopen | Remove again | All proxies ended |
| --- | ---: | ---: | ---: | ---: | ---: |
| Create one proxy on each open and end it on each removal | 1 | 0 | 1 | 0 | 0 |
| Keep the first proxy on removal, then end only the newest one | 1 | 1 | 2 | 1 | 0 |
| Use one proxy with the same attribute twice in its array and end it on every removal | 2 | 0 | 2 | 0 | 0 |

In the second row, the clue is **1 callback after the first removal**. The experiment deliberately keeps the panel and the old proxy alive, so both proxies can forward events when the panel reopens. Ending only the newest proxy leaves the old one active. In the third row, duplication starts on the first opening and disappears on removal. Counting widget instances would miss that bug. Inspect the input array and deduplicate its attributes before creating the proxy. Both rows report 2 on reopening, yet they require different fixes.

## What should the panel own, and when should it let go?

If the panel should listen only while it is in the viewport, use a `UPROPERTY` on the widget to retain its current proxy. End the old subscription before starting a new one, and call the same stop function during teardown. The example below handles one attribute. Pass the current ASC and health attribute to the start function. The widget declares `OnHealthChanged` as a `UFUNCTION()` with the same signature as the project's dynamic delegate.

```cpp
// Store this as a widget member so teardown can find the right proxy and the garbage collector can see the reference.
UPROPERTY(Transient)
TObjectPtr<UAsyncTaskAttributeChanged> HealthWatch;

void UMyHud::StopHealthWatch()
{
    if (IsValid(HealthWatch.Get()))
        HealthWatch->EndTask();  // Stop listening on the same proxy that owns the binding.
    HealthWatch = nullptr;
}

void UMyHud::StartHealthWatch(UAbilitySystemComponent* ASC, FGameplayAttribute Health)
{
    StopHealthWatch();           // Release the old source before rebuilding the panel or switching to another ASC.
    HealthWatch = UAsyncTaskAttributeChanged::ListenForAttributeChange(ASC, Health);
    if (IsValid(HealthWatch.Get()))
        HealthWatch->OnAttributeChanged.AddDynamic(this, &UMyHud::OnHealthChanged);
}

void UMyHud::NativeDestruct()
{
    StopHealthWatch();
    Super::NativeDestruct();
}
```

A final test created another valid proxy and retained only a `TWeakObjectPtr`. The pointer was valid before an explicit garbage collection and invalid afterward. The README's instruction to end the task manually addresses a different decision: when should the UI stop receiving notifications? If the project still holds a strong reference to an obsolete proxy, garbage collection cannot make that decision. Conversely, a proxy that should keep listening needs an owner that will keep it alive. This experiment called `RemoveFromParent` and waited for Destruct. Setting the panel's visibility to Hidden is a separate test case. [Project README](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-changes) · [Epic on Destruct](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/UserWidget?application_version=5.3#unreal.UserWidget.destruct)

## Follow-up: will a single proxy field also handle armor stacks?

Count the effect instances to which the proxy itself subscribes. In addition to observing effects added to or removed from the ASC, the project's `UAsyncTaskEffectStackChanged` registers a stack-change delegate for every `ActiveHandle` with a matching tag. Its `ActiveEffectHandle` member is overwritten with each new match. If two distinct handles can match at once, the last handle alone cannot identify every binding to remove. One approach is to keep the delegate handle returned by each native registration, indexed by effect handle. Clean up the corresponding records on effect removal and proxy shutdown, first checking that the effect's delegate still exists. This conclusion comes from reading the stack proxy's source. The measured table above covers the attribute proxy. [Bindings for matching effect handles](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L41-L55) · [Stack proxy EndTask](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L24-L39)

Unzip the test project and build the Win64 / Development Editor target `HudProbeEditor`. Open `HudProbe.uproject` in UE 5.3.2 and run `GameDevX.HudSubscriptions` under Automation in Session Frontend. Filter for `LogTemp: Display: HUDPROBE` to see raw attribute notifications, panel callbacks, live proxies and attachment counts. [Download the standalone test project (ZIP)](/labs/ue53-hud-listeners-repro.zip)
