---
title: "Following a shot through UGDGA_FireGun"
subtitle: "Trace the firing ability from activation to projectile spawn. At which steps does server authority matter?"
kind: "面试题"
year: ""
group: "项目追问"
categories: ["engine","gas","source"]
keywords: "GAS UE5.3 UGDGA_FireGun server authority Ability Task montage projectile SetByCaller Data.Damage"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label": "Firing ability", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"}, {"label": "Projectile base class", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp"}, {"label": "Custom montage and event task", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp"}, {"label": "Epic's guide to Ability Tasks", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-tasks-in-unreal-engine?application_version=5.3"}]
related: ["gas-5","gas-10"]
---

## Interview answer

`UGDGA_FireGun` uses `InstancedPerActor`. On its successful activation path it calls `CommitAbility` and chooses a firing montage for hip fire or aiming down sights. The custom `UGDAT_PlayMontageAndWaitForEvent` task listens for animation callbacks and Gameplay Events. In C++, the ability binds the callbacks, then calls `ReadyForActivation()` to start the task.

When `Event.Montage.SpawnProjectile` arrives, only the server computes the muzzle transform, builds the outgoing Gameplay Effect spec carrying `Data.Damage`, and spawns a projectile. The projectile's C++ base class enables replication and has a projectile movement component. To establish how a hit actually applies the effect, follow the configured projectile Blueprint and GE assets beyond the C++ spawn path. [Projectile base class](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp)

## Reading the code

The camera provides the aiming direction and the muzzle provides the projectile origin. The code constructs an endpoint from the camera boom's location and the follow camera's forward vector. The resulting muzzle rotation points toward that endpoint. Near a wall the camera and muzzle can see different things, so test obstruction along the actual projectile path.

`SpawnActorDeferred` gives the ability a chance to assign the damage spec and range before `FinishSpawning` completes construction. Replication then lets the server-created actor appear on relevant clients. Predictively spawning a local projectile would require additional game code.

```cpp
FVector Start = Hero->GetGunComponent()->GetSocketLocation(FName("Muzzle")); // Start at the muzzle.
FVector End = Hero->GetCameraBoom()->GetComponentLocation() +
              Hero->GetFollowCamera()->GetForwardVector() * Range;             // Use the camera's forward direction to choose an aim point.
FRotator Rotation = UKismetMathLibrary::FindLookAtRotation(Start, End);        // Point the muzzle toward that point.

FGameplayEffectSpecHandle DamageEffectSpecHandle =
    MakeOutgoingGameplayEffectSpec(DamageGameplayEffect, GetAbilityLevel());
DamageEffectSpecHandle.Data.Get()->SetSetByCallerMagnitude(
    FGameplayTag::RequestGameplayTag(FName("Data.Damage")), Damage);           // Damage carried by this shot's spec.

AGDProjectile* Projectile = GetWorld()->SpawnActorDeferred<AGDProjectile>(
    ProjectileClass, MuzzleTransform, GetOwningActorFromActorInfo(), Hero,
    ESpawnActorCollisionHandlingMethod::AlwaysSpawn);
Projectile->DamageEffectSpecHandle = DamageEffectSpecHandle; // Assign the spec before finishing the spawn.
Projectile->Range = Range;
Projectile->FinishSpawning(MuzzleTransform);
```

Ending the ability also has several paths. Both normal blend-out and completion dispatch to `OnCompleted`, so the ability can end before the montage visually finishes. Interruption and cancellation dispatch to `OnCancelled`. The explicit `Event.Montage.EndAbility` event can end it early too. The task receives `bStopWhenAbilityEnds=false`, allowing the montage to keep playing. The failed-commit and failed-cast paths are examined in interview question 10. [Firing ability](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp) · [Custom montage and event task](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp)

## Follow-up

If the reticle sees past an obstacle but the muzzle is behind it, what should the player see and which collision result should count?

## Source code and references

[Firing ability](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp) · [Projectile base class](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp) · [Custom montage and event task](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp) · [Epic's guide to Ability Tasks](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-tasks-in-unreal-engine?application_version=5.3)
