---
title: "Can move combining swallow a short ADS tap?"
subtitle: "Combining adjacent saved moves saves bandwidth, but changes that affect simulation must survive."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation CanCombineWith"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · CanCombineWith", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L120"}, {"label": "GDCharacterMovementComponent.cpp · CanCombineWith", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L120"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-090", "gas-scenario-092", "gas-7"]
interviewScenario: "After a bandwidth optimization, pressing and immediately releasing ADS sometimes leaves no slowed segment on the server. How would you prove a lost combination boundary?"
---

## Concepts

Combining adjacent saved moves saves bandwidth, but changes that affect simulation must survive. Compare the actual records rather than assumptions about frame timing.

## Suggested answer

Compare moves at capture and send. CanCombineWith tries to reject sprint and ADS changes, but the sample casts &NewMove, the address of the smart pointer object, to FGDSavedMove*. Inspect the actual move via NewMove.Get(), establish the custom-type contract, and keep Super’s other constraints. Test entering ADS, leaving it, and consecutive moves with no change.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L123-L126).

```cpp
// A sprint transition should block merging. Review the pointer extraction here before porting this code.
if (SavedRequestToStartSprinting != ((FGDSavedMove*)&NewMove)->SavedRequestToStartSprinting)
{
    return false;
}
```

## Follow-up

If disabling all combinations hides the symptom, how do you verify the boundary fix restores normal bandwidth?
