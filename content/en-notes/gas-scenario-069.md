---
title: "Two effects share a cooldown tag. Why does the icon select the longer timer?"
subtitle: "A tag query can return multiple active effects."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UAsyncTaskCooldownChanged::GetCooldownRemainingForTag"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskCooldownChanged.cpp · UAsyncTaskCooldownChanged::GetCooldownRemainingForTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L105"}, {"label": "AsyncTaskCooldownChanged.cpp · GrantedTags.GetByIndex(0)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L69"}, {"label": "AsyncTaskCooldownChanged.cpp · DurationAndTimeRemaining[BestIdx].Value", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L128"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-068", "gas-scenario-070", "gas-11"]
interviewScenario: "An ability and a level device apply independent effects granting the same cooldown tag. The owner expects the most recently applied effect's timer, but the widget displays a different remaining time and duration. Is that network delay or selection logic?"
---

## Concepts

A tag query can return multiple active effects. Most recently applied, longest original duration and most time remaining are different policies. Both displayed numbers must come from the selected entry.

## Suggested answer

GetCooldownRemainingForTag collects remaining-time/duration pairs and selects the row with the largest remaining time. On authority give the older A six seconds left out of ten and newer B four out of five. Expect about six and ten. In another run with A at two out of ten and B at four out of five, expect four and five. Repeat on the owner and record arrival times. Also check the added-effect callback: it builds the query from GrantedTags.GetByIndex(0), which can be a different tag when several are granted.

## Follow-up

What identity would the UI need if it should display only the cooldown from one particular device?
