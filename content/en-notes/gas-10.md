---
title: "Reviewing a firing ability in C++"
subtitle: "Which failure paths in the sample deserve attention first, and what would a successful fix change?"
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

Start with two control-flow errors visible in the source. When `CommitAbility` fails, `UGDGA_FireGun::ActivateAbility` calls `EndAbility` and then falls through to the code that creates and activates a montage task. Similarly, if the cast to `AGDHeroCharacter` fails in `EventReceived`, execution continues toward `Hero->GetGunComponent()`. Return immediately after ending the ability on each failure path.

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
