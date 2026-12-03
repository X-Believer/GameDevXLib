---
title: "Why did a corner shop look like a stadium in the early Sixth Street greybox?"
subtitle: "Following the level designers who participated in the early prototypes, we measured three dimensions of a neighborhood: how fast the characters can run, how far players can see, and how long it takes to complete two tasks."
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2024"
categories: ["industry", "design"]
sourceAuthors: ["liuxinyan0227"]
keywords: "Zenless Zone Zero, Six Minutes Street, Early Prototype, Level Greybox, Hub, Spatial Scale, Character Camera Control, 3C."
status: "开发成员复盘专题研读"
sources: [{"label": "Game Developer Authorized Publication · Functions, The Metrics Issue, The Art Accident", "url": "https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-"}, {"label": "Original manuscript published by the author", "url": "https://medium.com/@liuxinyan0227/level-design-postmortem-sixth-street-zenless-zone-zero-56cfde7b497e"}]
---

## Even a single street can be a main menu

The author was involved in the creation of Zenless Zone Zero from its initial playable demo to the early testing stages. For the early version of Six Street, which he was responsible for, the areas around the video stores served as both the living spaces for characters and the starting points for accessing various functions. He first gathered ideas for entrances with his system design colleagues and then used bubble diagrams to discuss distances, sequences, and visual relationships. If two stores were frequently used consecutively, players should be able to find the second store upon leaving the first one; if they encountered story characters along the way, appropriate space should be reserved for these encounters. [Early level designers' postmortems](https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-)

## What would happen if the same set of characters, shots, and controls were transferred to a different neighborhood?

The author tried to adopt the scale of high-speed combat areas. During battles, players focus on threats in motion; while shopping, people stop at the entrance, and storefronts and ceilings become a reference for everyday life. Thus, the space for high-speed actions in battles seems surprisingly large compared to shopping scenarios. The team then adjusted the combination of characters, cameras, and controls accordingly. After entering the art stage, the early layout underwent significant changes, and the author made efforts to maintain the important relationships between functions. This postmortem explains the early plans and should not be considered as an official size chart for the district. [Scale adjustment and subsequent revisions](https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-)

## Show two failures to yourself

Place targets at three locations: the entrance, the counter, and the next store. First, guide the player to perform two tasks in succession using task prompts, and record the time it takes from leaving the counter to seeing the next entrance. Then, remove the prompts and let the player pause at the entrance for ten seconds, indicating which item appears abnormal relative to the character. The first test is to measure the navigation cost, while the second test involves finding a reference point that is displaced. If the route is smooth but the door handle is as large as a basketball, reducing the distance between stores will only solve the issue of displacement.
