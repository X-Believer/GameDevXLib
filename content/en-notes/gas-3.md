---
title: "How do Gameplay Tags represent character state?"
subtitle: "A hero is stunned while preparing to fire. An effect keeps that state active, during which some abilities stop or cannot start. Use that sequence to explain the roles of effects, abilities and Gameplay Tags."
kind: "面试题"
year: ""
group: "基础概念"
categories: ["engine","gas"]
keywords: "GAS UE5.3 Gameplay Tags State.Debuff.Stun ActivationBlockedTags CancelAbilities"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label": "Firing ability", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"}, {"label": "Base character", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp"}, {"label": "Sample guide to Gameplay Tags", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-gt"}, {"label": "Epic's guide to using Gameplay Abilities", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-abilities-in-unreal-engine?application_version=5.3"}]
---

## Interview answer

Start with the source of the state. A gameplay effect (GE) can grant State.Debuff.Stun to the Ability System Component (ASC) for as long as the effect is active. When the tag arrives, the project can choose which running gameplay abilities (GAs) to cancel. Another press of Fire then goes through the activation rules, which inspect whether the ASC still owns stun. These are three points in time: the effect granting the state, cancellation of existing activity and a new activation check.

Tags give those systems a shared state they can query. If effects A and B both grant stun, ending A can leave B's contribution in place. A boolean solution would need to track which sources set it and which have expired. State queries still work alongside the authority rules for applying damage or granting an ability.

In the UE 5.3 sample, `UGDGameplayAbility` includes the stun tag in `ActivationBlockedTags`. A newly stunned player also needs a way to interrupt abilities that are already running. `AGDPlayerState::StunTagChanged` handles the transition from no stun to a positive stun count. It calls `CancelAbilities` for abilities matching `Ability`, excluding those marked `Ability.NotCanceledByStun`. The character's death path likewise cancels abilities and adds `State.Dead`. [Base ability defaults](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L9-L17) · [Player stun callback](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L390-L401)

## Reading the code

`AbilityTags` describes the ability itself. `ActivationOwnedTags` lists tags added to the ASC while that ability is active. `ActivationBlockedTags` describes tags on the ASC that prevent this ability from starting. Here the fire ability owns `Ability.Skill.Ability1` while active. That child can match a query for the parent `Ability.Skill`; check whether the particular query you use asks for an exact match.

The excerpt combines setup and montage selection from `GDGA_FireGun.cpp`.

```cpp
FGameplayTag Ability1Tag = FGameplayTag::RequestGameplayTag(FName("Ability.Skill.Ability1"));
AbilityTags.AddTag(Ability1Tag);          // Identify the ability.
ActivationOwnedTags.AddTag(Ability1Tag); // The ASC owns this tag while the ability is active.
ActivationBlockedTags.AddTag(
    FGameplayTag::RequestGameplayTag(FName("Ability.Skill"))); // A matching tag on the ASC blocks activation.

if (GetAbilitySystemComponentFromActorInfo()->HasMatchingGameplayTag(
        FGameplayTag::RequestGameplayTag(FName("State.AimDownSights"))))
{
    MontageToPlay = FireIronsightsMontage; // The full condition also checks the Removal tag.
}
```

The actual montage test requires both the presence of `State.AimDownSights` and the absence of `State.AimDownSights.Removal`. To check stacked stuns, apply two independent sources, then let one expire. The other source should keep the character stunned. Clearing the shared count by hand would erase that distinction.

## Follow-up

Where would you block a fresh attempt to fire, and where would you interrupt a shot already underway? Which tag transitions would you expect as two stuns overlap and expire?

## Source code and references

[Firing ability](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp) · [Base character](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp) · [Sample guide to Gameplay Tags](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-gt) · [Epic's guide to using Gameplay Abilities](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-abilities-in-unreal-engine?application_version=5.3)
