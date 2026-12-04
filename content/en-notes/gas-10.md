---
title: "Reviewing a firing ability in C++"
subtitle: "Review the firing ability. Reproduce a failed commit that still creates a task, then inspect an invalid hero reference and a damage target that is not a character. Prioritize fixes by the effects you can verify."
kind: "面试题"
year: ""
group: "项目追问"
categories: ["engine","gas","source"]
keywords: "GAS UE5.3 code review null pointer CommitAbility EndAbility deferred spawn attribute set"
sourceAuthors: ["Dan Kestranek"]
status: "源码对读"
sources: [{"label": "Firing ability", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"}, {"label": "Target attribute set", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp"}]
---

## Interview answer

Start with two control-flow findings. In ActivateAbility a failed CommitAbility calls EndAbility, then execution still reaches montage selection and task creation. Force a commit failure, observe the factory call and verify that an early return removes it. In EventReceived, a failed cast from avatar to Hero also ends the ability. Return from that callback before the next statement attempts to read the muzzle from Hero.

Next check the target and asset assumptions. The earlier TargetCharacter guard in PostGameplayEffectExecute protects only its own block. A later call to IsAlive can still receive a null pointer. Decide which avatars may take damage before choosing between a target restriction and separating health updates from character-specific reactions. A missing effect spec, failed deferred spawn and invalid animation or task configuration deserve tests next. Force those failures and verify that execution exits before writing health, creating a live actor or leaving a subscription.

There is a separate target-side issue. `PostGameplayEffectExecute` checks `TargetCharacter` before reading its previous alive state, then calls `TargetCharacter->IsAlive()` again outside that guarded block. Either establish a valid target contract or handle an unsupported target before dereferencing it.

## Reading the code

`EndAbility` ends a GAS ability's lifecycle. C++ continues with the next statement unless control flow explicitly leaves the function. Read all the way to the next task activation, pointer use or actor spawn. The following excerpts preserve the original failure paths.

```cpp
if (!CommitAbility(Handle, ActorInfo, ActivationInfo))
{
    EndAbility(CurrentSpecHandle, CurrentActorInfo, CurrentActivationInfo, true, true);
    // No return here. The function continues toward montage-task creation and activation.
}

AGDHeroCharacter* Hero = Cast<AGDHeroCharacter>(GetAvatarActorFromActorInfo());
if (!Hero)
{
    EndAbility(CurrentSpecHandle, CurrentActorInfo, CurrentActivationInfo, true, true);
    // No return here. The next access through Hero can dereference a null pointer.
}

if (!TargetCharacter->IsAlive()) // The preceding pointer check only guarded a different block.
{
    // Only commented-out logging remains here. A later branch handles rewards after SetHealth.
}
```

Next inspect the assumptions behind `DamageEffectSpecHandle.Data.Get()`, the result of `SpawnActorDeferred`, and the configured montage and task. The code shows where these values are used. Whether a given configuration can violate each assumption must be established separately.

Commit timing matters here too. A successful `CommitAbility` may already have applied a cost or cooldown. Calling `EndAbility` later does not automatically refund either. Decide which resources to check before committing, and what should happen if a subsequent operation fails.

## Follow-up

Try an ordinary insufficient-cost case and an unsuitable avatar class. In each case, check that no unintended montage or projectile is created and that the ability ends once. Then cover a missing effect or projectile configuration and a successful shot. Do the resulting costs and cooldowns match the policy you chose?

## Source code and references

[Firing ability](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp) · [Target attribute set](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp)
