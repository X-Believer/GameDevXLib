---
title: "Two actions bind J during target lock. Which one gets the input?"
subtitle: "Comparing the input levels 0 and 3 of Throne, we will check the valid key combinations, Triggered callbacks, and the recovery after exiting the lock-up in UE 5.3.2."
kind: "教程精读"
group: "UE 输入与交互"
categories: ["engine", "source", "authors"]
keywords: ["Enhanced Input", "enhanced input", "Unreal Directive", "Tezenari", "Throne", "Target Lock", "Input Mapping Context", "bConsumeInput", "QueryKeysMappedToAction", "RemoveMappingContext", "ClearAllMappings", "Hold", "Triggered", "PIE"]
sourceAuthors: ["Tezenari", "Epic Games"]
status: "全文与 PIE 实测"
related: ["unreal-directive", "lyra-pawn-init-states", "directive-tags-in-practice"]
sources: [{"label": "Tezenari · Enhanced Input: What you need to know", "url": "https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/"}, {"label": "Epic · UE 5.3 Enhanced Input", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine?application_version=5.3"}, {"label": "Throne · Fixed Submission · Basic Context for Character Installation", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Characters/ThroneHeroCharacter.cpp#L97-L113"}, {"label": "Throne · Fixed Submission · Installation and Removal of Locked Context", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/AbilitySystem/Abilities/HeroGameplayAbility_TargetLock.cpp#L238-L259"}]
---

Suppose an action game uses the keyboard key J for interaction; it is typically used for basic interactions, and when locking on a target, it is used to switch targets. If you set the priority of locking the context high, the switching action will be delayed according to requirements. When a player presses J, will there be no reaction for basic interactions or target switching? This small issue requires two decisions: first, which key combinations are currently active, and second, which trigger condition is met by this particular input.

## Where to obtain and return the Throne input

Throne's UE 5.3 project has two installation points that deserve separate tracking. In `SetupPlayerInputComponent`, the default mapping context is added to the local player subsystem with a priority of **0**. The lock ability first calls `TryLockOnTarget`, and only after success does it install the lock on movement and input. The priority of the lock context is **3**. `EndAbility` first resets the lock on movement and input, and then performs subsequent cleanup. When resetting the input, the source code passes the previously used `TargetLockMappingContext` directly to `RemoveMappingContext`. [Basic Context for Character Installation](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Characters/ThroneHeroCharacter.cpp#L97-L113) · [Start and End of Ability](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/AbilitySystem/Abilities/HeroGameplayAbility_TargetLock.cpp#L20-L38) · [Addition and removal of locking layers](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/AbilitySystem/Abilities/HeroGameplayAbility_TargetLock.cpp#L238-L259)

From this code, it can be determined who is responsible for managing the lifecycle of the locking layer. Specific physical keys, whether they are consumed, and triggers depend on the mapping and action assets. The J, K, and long-press rules are separately constructed by this archive to help visualize the results of this division of labor. The fixed submissions in Throne are only used to verify the project call paths.

## From an action asset to a callback

Tezenari explains the combination of actions, context, and the local player subsystem. An Input Action represents what the player wants to do. Input Mapping Context (IMC) connects a key to an action, and you can also configure triggers for that mapping. The local player subsystem manages the context that the player is currently using. The priority is passed to `AddMappingContext`, and the consumption property `bConsumeInput` is located above the action. Epic's UE 5.3 documentation further distinguishes between `Triggered`, being evaluated, and having met the requirements. [Explanation of Context and Priority of Unreal Directive](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#add-mapping-context) · [Consumption attributes of actions](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#consume-input) · [Trigger Status in Epic UE 5.3](https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine?application_version=5.3)

This determines where the debugging tool should be placed. `QueryKeysMappedToAction` in 5.3.2 reads the valid mapping that has been rebuilt for this player. It can answer the question "Does J still have a chance to input this action?" To answer "Whether this press passes the condition," it is also necessary to bind the corresponding events and count them. Directly using `InjectInputForAction` to specify the action skips the step of determining "which key corresponds to which action." The editor also allows using `showdebug enhancedinput` to check the current state of the action. [Example of Tezenari's Action Injection](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#inject-input-for-action) · [Enter the debugging view](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#showdebug-enhancedinput)

## Eight layer switches, each operated by J and K

This site has created an independent UE 5.3.2 single-player PIE project. The basic action mappings for J and K are included, with the locking action only mapped to J. The basic actions always consume input; initially, both are triggered upon edge input. Each line waits for the default mappings to be recreated, then sequentially sends J's press and release events to the `APlayerController::InputKey` of this player, followed by K's press and release events. These two sets of counts are independent. K is used to determine which key is not conflicting. The table below comes from two independent editor processes, and both obtained the same 24 original records.

| sequential operations performed on this player | Reconstructed J mapping | Tap J's Triggered Callback | Tap on K's Triggered Callback |
| --- | --- | --- | --- |
| Basic Layer Only 0 | basics | Foundation 1 time | Foundation 1 time |
| Overlay Lock Layer 3, locking action consumption | lock | Locked 1 time | Foundation 1 time |
| The priority of the locking layer has been lowered to −1, but the basic actions are still processed. | basics | Foundation 1 time | Foundation 1 time |
| Lock layer back to 3, disable the consumption of the locking action | base, lock | Each one once | Foundation 1 time |
| Switch to the priority 3 long-press lock layer, resume consumption. Threshold: 10 seconds. | lock | Both are 0 times | Foundation 1 time |
| Remove Locking Layer by Long Press Only | basics | Foundation 1 time | Foundation 1 time |
| Clear all local player mapping contexts | None | Both are 0 times | Both are 0 times |
| Explicit reinstallation to base layer 0 | basics | Foundation 1 time | Foundation 1 time |

Long-press that line to separate the two decisions. The report shows that J is mapped to a locking action, but a `Triggered` callback was not triggered upon a light press. High-priority, resource-consuming regular mappings were excluded during reconstruction, as J had low priority. Subsequently, the time was insufficient, and the locking action did not reach the trigger threshold. Even if it did not trigger, the basic action would not be reattached to this light press. At this point, K can still trigger the basic action, indicating that the basic context is still active. This set of measurements only counts `Triggered` events, and does not assert the number of `Started` or `Canceled` events.

## Who is responsible for restoring basic operations after exiting the lock?

The controller example in Unreal Directive provides a function that can be easily copied and abused. The caller can pass in a set of contexts and `bClearPrevious`. This parameter is enabled by default, and the example first clears the current collection, then adds each item passed in with a priority of 0. If the caller actually has a complete set of input presets, this is a clear replacement. If a temporary locker only knows their IMC, using this function as an exit button will clear even basic operations. Lines 6 to 8 of the experiment show the recovery steps required for each operation. [Tezenari's Controller Example](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#enhanced-input-local-player-subsystem-1) · [Targeted removal](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#remove-mapping-context) · [Clear the current collection](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#clear-all-mappings)

The following is a reusable approach that can be utilized in projects. The calling point already has the current local player's subsystem and a valid locking context, allowing the same asset to be used for entry and exit.

```cpp
void SetLockControls(UEnhancedInputLocalPlayerSubsystem& Input,
                     const UInputMappingContext* LockContext,
                     bool bLocked)
{
    if (bLocked)
    {
        // Add the locking context for this player. Each action's consumption setting determines which keys it takes over.
        Input.AddMappingContext(LockContext, 3);
    }
    else
    {
        // Remove only the layer this ability installed. The base layer can keep its other bindings during the lock.
        Input.RemoveMappingContext(LockContext);
    }
}
```

When troubleshooting the issue where the character loses all controls after exiting, first check if the basic action's non-conflicting key K is still valid in the mapping. If K is also missing, check whether the player's collection has been cleared, and who should be reinstalled as the basic layer. If K is still present but J is missing, examine the high-priority context of the same key. If J is still mapped to the expected action, then check which event is being listened for, and whether the trigger threshold has been reached. This sequence can help separate the three seemingly similar faults.

## Replicate by oneself

Unzip the experimental project and build `InputProbeEditor` using UE 5.3.2 (Win64 / Development Editor). Open `InputProbe.uproject`. Run `GameDevX.InputContexts` on the Session Frontend's Automation page, and filter the raw logs using the filter `LogTemp: Display: IMC`. For each group, first print the two pairs of boolean values queried, then the number of callbacks for J and K, with the order being "basic" and "locked" respectively. You can adjust the long-press threshold to shorten it, extend the automatic press phase, and update the expected values. Observe the results to see if the number of lockouts becomes one when the condition is met. If you want to count the long-press action only once after the threshold is reached, you need to enable the `bIsOneShot` option for Hold. [Download the standalone experiment project (ZIP)](/labs/ue53-input-contexts-repro.zip)

The experiment tested the logical key input for local player controllers, without testing physical keyboards, Slate/UMG focus, identical priorities, or combination keys. The mapping for chords in version 5.3.2 is handled separately. The conclusions regarding consumer behavior are limited to regular keys here. Default context changes can be delayed until the end of the frame; the engine allows PIE to continue running frames before each query and input. [Explanation for the Reconstruction of Unreal Directive](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#request-rebuild-control-mappings)
