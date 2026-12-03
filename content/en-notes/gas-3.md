---
title: "How do Gameplay Tags represent character state?"
subtitle: "How do tags, effects and abilities work together to block activation or cancel an ability that is already running?"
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

A boolean works well for a single flag. For states such as stunned, dead, or aiming down sights, several systems may grant a state, query it, or react when it clears. Hierarchical Gameplay Tags give those systems a shared vocabulary. A Gameplay Effect can grant a tag for its lifetime, and a Gameplay Ability can declare which tags block activation. The server still decides authoritative outcomes such as applying damage and granting abilities.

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
