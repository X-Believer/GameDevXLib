---
title: "How should firing feel with 120 ms of network latency?"
subtitle: "How would you make a shot feel responsive while keeping the server authoritative over hits and damage?"
kind: "面试题"
year: ""
group: "场景题"
categories: ["engine","gas"]
keywords: "GAS UE5.3 latency firing local prediction PredictionKey prediction window projectile replication"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label": "Firing ability", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"}, {"label": "Sample guide to prediction", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-p"}, {"label": "Epic's overview of GAS and its networking model", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system?application_version=5.3"}]
related: ["gas-8","gdc-2017-overwatch","fiedler-snapshot-interpolation"]
---

## Interview answer

Separate the moment the player receives feedback from the moment the server confirms the shot. A locally predicted ability can start eligible work immediately. Animation, reticle movement and sound can acknowledge the input while the server checks activation, cost, hits and damage. A local hit indicator is evidence of what the shooter saw; the server still determines the result.

The sample spawns its projectile only in a `ROLE_Authority` branch after an animation event. Its source explicitly leaves projectile prediction unimplemented. A client may already be playing the animation while it waits for the replicated projectile to appear.

## Reading the code

A prediction key links supported predicted actions to server confirmation or rejection. Its initial prediction window belongs to ability activation. The animation event is asynchronous, so code receiving it cannot assume that the original window is still valid. GAS also does not automatically roll back an ordinary actor spawned by game code. [Prediction windows in the sample guide](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-p-windows)

The server branch in `GDGA_FireGun.cpp` begins as follows.

```cpp
// The sample spawns the projectile on the server. It implements no predicted projectile.
if (GetOwningActorFromActorInfo()->GetLocalRole() == ROLE_Authority &&
    EventTag == FGameplayTag::RequestGameplayTag(FName("Event.Montage.SpawnProjectile")))
{
    // Both the outgoing spec and the deferred actor spawn are created in this authority branch.
    FGameplayEffectSpecHandle DamageEffectSpecHandle =
        MakeOutgoingGameplayEffectSpec(DamageGameplayEffect, GetAbilityLevel());
    // The following code writes Data.Damage to the spec and gives it to the projectile.
}
```

One possible extension is a cosmetic local projectile. Match it to the server projectile on confirmation, or correct its trajectory when they disagree. Only the authoritative hit should resolve damage. Test with both latency and packet loss. Record the time to first visible feedback, whether a duplicate projectile is visible, and how many damage applications the target receives.

## Follow-up

If the client shows a hit and the server reports a miss, how should the tracer and hit indicator change? Which work can a prediction key reconcile, and which checks still belong on the server?

## Source code and references

[Firing ability](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp) · [Sample guide to prediction](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-p) · [Epic's overview of GAS and its networking model](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system?application_version=5.3)
