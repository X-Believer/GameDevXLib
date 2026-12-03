---
title: "Why does replay sometimes inherit an earlier sprint state?"
subtitle: "Clear removes prior state from a pooled move, SetMoveFor captures current intent, and compression and replay must read the correct historical record."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation FGDSavedMove::Clear"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · FGDSavedMove::Clear", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L95"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-091", "gas-scenario-093", "gas-7"]
interviewScenario: "After a rapid sprint and stop, a reused saved move appears to contain the sprint bit. How do you distinguish stale pooled data, encoding, and replay mistakes?"
---

## Concepts

Clear removes prior state from a pooled move, SetMoveFor captures current intent, and compression and replay must read the correct historical record.

## Suggested answer

Log both flags and move IDs after Clear, after SetMoveFor, and in GetCompressedFlags. The sample explicitly clears both booleans. If capture and flags agree, check whether server decoding and correction replay read the same move. The custom PrepMoveFor block is empty, so new data outside compressed flags needs a restoration path and a correction test.

## Follow-up

Where must a new floating-point movement parameter be saved and restored if it does not fit a flag?
