---
title: "How Does a Stun Affect Abilities, Movement, and Late-Joining Players?"
subtitle: "From the Unreal Directive's Gameplay Tags guide, I learned about the three consumers of GASDocumentation. I also compared this with Epic's event definitions to assess performance consistency."
kind: "教程精读"
group: "Gameplay Tags"
categories: ["authors", "engine", "source"]
sourceAuthors: ["Unreal Directive", "Epic Games", "Dan Kestranek"]
status: "全文与源码对照"
keywords: ["Gameplay Tags", "Unreal Directive", "State.Debuff.Stun", "ActivationBlockedTags", "WhileActive", "NewOrRemoved", "dizziness", "Tag Hierarchy"]
related: ["gas-3", "gas-7", "lyra-pawn-init-states"]
sources: [{"label": "Unreal Directive · Tag Naming, Hierarchy, and Team Conventions", "url": "https://unrealdirective.com/resources/gameplay-tags/best-practices/"}, {"label": "Unreal Directive · Register Tags in Configuration, Data Tables, and C++", "url": "https://unrealdirective.com/resources/gameplay-tags/setup/"}, {"label": "Unreal Directive · Application in GAS, Input, and Animation", "url": "https://unrealdirective.com/resources/gameplay-tags/patterns/"}, {"label": "Epic · UE 5.3 GameplayCueEvent Event Semantics", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayCueEvent?application_version=5.3"}, {"label": "GASDocumentation · Role-Tag Event Handling", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L390"}]
---

Imagine a character gets hit by two consecutive stun effects, and the first one expires while the second remains active. If an interviewer asks three follow-up questions—Can the character move right now? What happens to an ability already being cast? Can another player who just joined the room see the overhead visual effect?—each question points to a separate decision within the Gameplay Ability System (GAS). By reviewing Unreal Directive's guides on tag naming, registration, and application, we can trace through the UE 5.3 GASDocumentation sample to see exactly which system handles each decision. [Gameplay Tags Series Entrance](https://unrealdirective.com/resources/gameplay-tags/)

<span id="from-dictionaries-to-actual-counts-on-characters" aria-hidden="true"></span>

## From Tag Registration to Actual Runtime Counts

In its configuration, the GASDocumentation sample registers `State.Debuff.Stun`, `Ability.NotCanceledByStun`, and `GameplayCue.Shared.Stun` to handle character states, ability cancellation exceptions, and audiovisual feedback, respectively. Registering these tags simply allows the editor and C++ code to reference the same identifiers; at runtime, a system still needs to actively grant the state to the target. Seeing the tag in the dictionary is only the first step—you still need to inspect the target's AbilitySystemComponent (ASC) to confirm whether the state is currently active, which source granted it, and when it gets removed. [Sample Tag Configuration](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini) [Epic Tag Dictionary](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-tags-in-unreal-engine)

Tag hierarchy also shapes how future additions behave. If a debugging panel queries by the parent tag `State.Debuff`, it will automatically observe the subordinate stun state. Conversely, if a gameplay rule should only apply to stuns, you must specify the exact leaf node and matching method in your query. While Unreal Directive's naming guidelines serve as a solid team convention, Epic technically supports any number of dot-separated levels, making the "around three levels" guideline a practical rule of thumb for readability rather than a hard engine limit. [Naming and Hierarchical Recommendations in Guides](https://unrealdirective.com/resources/gameplay-tags/best-practices/) [Epic's Hierarchical Definition](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-tags-in-unreal-engine)

<span id="rules-for-three-consumers" aria-hidden="true"></span>

## Tracing Rules and Stack Counts Across Consumers

To clarify how a stun governs abilities and movement, we need to examine how different consumers handle activation blocking, active ability interruption, and tag count transitions:

| Questions to be answered on the spot | Where to find information in the project | Conclusions drawn from the source code |
| --- | --- | --- |
| Now I want to create a new skill | `UGDGameplayAbility` constructor | The base class adds stun to the activation condition for blocking. Whether an attack can be initiated depends on the configuration of the specific abilities used. |
| The skill has already begun, followed by a stun effect. | `AGDPlayerState::StunTagChanged` | An active skill whose matching is canceled by a request with a positive count, with a separate exception set provided. |
| How fast can it move currently | `UGDCharacterMovementComponent::GetMaxSpeed` | After detecting that the character is in a dizzy state, the value returns to zero. This result comes from the query of the state by the movement component. |

The following excerpt from the project highlights the interruption call. To keep the focus on semantics, the statements initializing the two tag containers above have been omitted, and the inline comments are provided by this archive:

```cpp
// AbilityTagsToCancel contains Ability, and AbilityTagsToIgnore contains Ability.NotCanceledByStun.
// This call acts on active abilities. A later activation attempt checks that ability's activation requirements separately.
AbilitySystemComponent->CancelAbilities(&AbilityTagsToCancel, &AbilityTagsToIgnore);
```

A common pitfall is misreading "stun does not cancel this ability" (`Ability.NotCanceledByStun`) as "this ability can also be started while stunned," which overlooks the activation blocking rules noted in the first row of the table above. When diagnosing stacked stuns, start by mapping out the four target tag count transitions on paper: `0 → 1 → 2 → 1 → 0`. Because the sample listens to `NewOrRemoved`, its observation points sit strictly at the boundaries where the tag first appears and where it disappears completely. Keep in mind that if the Gameplay Effect's stacking policy shares a single grant across two applications, the count `2` might never appear in your logs. Recording active effects, tag counts, and maximum movement speed simultaneously is essential to pinpoint which rule actually triggers movement recovery. [Skill Base Class](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp) [PlayerState](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp) [Movement Component](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp)

<span id="in-which-event-should-the-effects-be-added-to-the-late-joining-client" aria-hidden="true"></span>

## Late-Joining Clients and Duration Cue Verification

Whether a late-joining player sees the overhead effect depends on handling the right Gameplay Cue event. While Unreal Directive's application page describes `WhileActive` as a per-frame event during an effect's duration, Epic's UE 5.3 enum documentation specifies a more precise trigger condition: the client first observes a duration-based Cue that is already active. Joining a match mid-duration fits this condition exactly. By contrast, `OnActive` fires only when a client witnesses the initial activation firsthand, and `Removed` fires when the duration Cue ends. When building a looping overhead effect, you can check whether the visual instance already exists upon first observing the active state, spawn it only once, and clean it up upon removal. [Unreal Directive Cue Event Table](https://unrealdirective.com/resources/gameplay-tags/patterns/) [Epic's UE 5.3 Event Definition](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayCueEvent?application_version=5.3)

You can verify this behavior with a reproducible test: have the server apply a long-duration effect configured with a persistent Cue, and then connect a second client mid-effect. Log the event names, targets, and timestamps received by both clients, and count how many looping instances each client spawns. By predicting which initial activation moment the late-joining client misses based on the source code derivation, you can confirm the exact runtime behavior under your specific network configuration using the PIE logs. [Continue with the GAS tag interview questions](/notes/gas-3/)
