---
title: "How does a stun affect abilities, movement and players who join late?"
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

Assuming the character has been stunned twice, the first effect expires first. The interviewer asks: Can the character move at this point? What happens to any skills that are already being cast? Can another player who just entered the room see the visual effects above their head? There are three independent decisions involved here. After reading the three guides on naming, registering, and applying Unreal Directives, you can find in the UE 5.3 GASDocumentation examples who is responsible for each decision. [Gameplay Tags Series Entrance](https://unrealdirective.com/resources/gameplay-tags/)

## From dictionaries to actual counts on characters

The sample configuration registers `State.Debuff.Stun`, along with `Ability.NotCanceledByStun` and `GameplayCue.Shared.Stun`. These are used for character states, exceptions for canceling actions, and audio/visual feedback. Registering these allows the editor and C++ to reference the same names. During runtime, the system still needs to grant the state to the target. If this term appears in the dictionary, it is necessary to check the target's ASC to see if this state exists, who granted it, and when it was removed. [Sample Tag Configuration](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini) · [Epic Tag Dictionary](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-tags-in-unreal-engine)

The hierarchy will affect any subsequent additions. If the debugging panel is queried by `State.Debuff`, it can observe the subordinate effect of dizziness. If a rule only targets dizziness, the leaf node being queried and the matching method should be specified. The naming convention for Unreal Directives can serve as a team agreement. Epic allows any number of levels separated by dots, so "around three levels" is a value based on readability. [Naming and Hierarchical Recommendations in Guides](https://unrealdirective.com/resources/gameplay-tags/best-practices/) · [Epic's Hierarchical Definition](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-tags-in-unreal-engine)

## Rules for three consumers

| Questions to be answered on the spot | Where to find information in the project | Conclusions drawn from the source code |
| --- | --- | --- |
| Now I want to create a new skill | `UGDGameplayAbility` constructor | The base class adds stun to the activation condition for blocking. Whether an attack can be initiated depends on the configuration of the specific abilities used. |
| The skill has already begun, followed by a stun effect. | `AGDPlayerState::StunTagChanged` | An active skill whose matching is canceled by a request with a positive count, with a separate exception set provided. |
| How fast can it move currently | `UGDCharacterMovementComponent::GetMaxSpeed` | After detecting that the character is in a dizzy state, the value returns to zero. This result comes from the query of the state by the movement component. |

The excerpt from the article on game development or design is as follows: For semantic focus, the sentences establishing the two containers above are omitted, with the annotations provided by this archive.

```cpp
// AbilityTagsToCancel contains Ability, and AbilityTagsToIgnore contains Ability.NotCanceledByStun.
// This call acts on active abilities. A later activation attempt checks that ability's activation requirements separately.
AbilitySystemComponent->CancelAbilities(&AbilityTagsToCancel, &AbilityTagsToIgnore);
```

Reading “stun does not cancel this ability” as “this ability can also start while stunned” would miss the first row of the table. To diagnose stacking, write down the four target counts first: `0 → 1 → 2 → 1 → 0` The sample listener is listening to `NewOrRemoved` The observation point is at the boundary where the tag appears and disappears completely. If the actual Gameplay Effect has a stacking strategy that allows the same grant to be applied twice, it is not necessary for the log to show 2 occurrences. It is important to record both the active effect, the tag count, and the maximum speed at the same time, in order to determine which rule causes the recovery. [Skill Base Class](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp) · [PlayerState](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp) · [Movement Component](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp)

## In which event should the effects be added to the late-joining client?

The application page for the Unreal Directive describes `WhileActive` as a frame-by-frame event during the duration. The Epic's UE 5.3 enumeration document provides more precise triggering conditions: the client first observes a Cue with a duration that is already active. Joining mid-duration is exactly this situation. `OnActive` corresponds to the client seeing the instance become active, while `Removed` corresponds to the duration Cue being removed. When implementing a top-loop effect, you can check whether the instance exists when it is first observed to be active, create it only once, and clean it up when it is removed. [Unreal Directive Cue Event Table](https://unrealdirective.com/resources/gameplay-tags/patterns/) · [Epic's UE 5.3 Event Definition](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayCueEvent?application_version=5.3)

Reproducible experiments involve having the server apply a sufficiently long duration of effects configured with continuous cues, followed by the addition of a second client. Record the names of events, targets, and times received by both clients, and count the number of cyclic instances created on each side. Predict which moments the late participant lacks, and then compare with the logs. This section provides the source code derivation and experimental conditions; the results under specific network configurations will be confirmed by this PIE log. [Continue with the GAS tag interview questions](/notes/gas-3/)
