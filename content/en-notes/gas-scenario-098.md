---
title: "How would you prove damage numbers cause the FPS drop during a burst?"
subtitle: "Rules and transient presentation have different costs."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ShowDamageNumber_Implementation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · ShowDamageNumber_Implementation", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L64"}, {"label": "GDPlayerController.cpp · DamageText->RegisterComponent()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L69"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-097", "gas-scenario-099", "gas-7"]
interviewScenario: "Client frame time rises when many minions take hits and damage numbers are enabled. Server resolution remains stable. How do you isolate the cost?"
---

## Concepts

Rules and transient presentation have different costs. Allocation, component registration, attachment, and UMG drawing can all occur along this client path.

## Suggested answer

ShowDamageNumber_Implementation creates, registers, attaches, and updates a component for each call. Replay identical hits with and without numbers, record client Insights timings and component counts, and separate registration from rendering cost. If allocation dominates, test a bounded pool or a short aggregation window per target. Reset animation, text, and target pointers and handle destroyed targets on return.

## Follow-up

How would you keep critical feedback and the real damage total legible when aggregating hits?
