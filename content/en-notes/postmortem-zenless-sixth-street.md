---
title: "Why Did the Early Blockout of Sixth Street in Zenless Zone Zero Make a Corner Shop Feel Like a Sports Hall?"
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

<span id="even-a-single-street-can-be-a-main-menu" aria-hidden="true"></span>

## Laying Out a Main Menu as a Lived-In Street

During the development of *Zenless Zone Zero* from its initial playable demo to the early testing stages, the author was responsible for designing the early version of Sixth Street. Surrounding the video store, this neighborhood had to serve a dual purpose: functioning both as an everyday living space for the characters and as the central hub where players access various game features.

To organize these spatial and functional connections, the author first gathered entrance requirements from system design colleagues, then used bubble diagrams to map out distances, sequences, and sightlines. When two shops were frequently visited back-to-back, players needed to spot the second storefront the moment they exited the first; if story characters were meant to appear along the route, the layout also had to reserve appropriate pockets of space for those encounters. [Early level designers' postmortems](https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-)

<span id="what-would-happen-if-the-same-set-of-characters-shots-and-controls-were-transferred-to-a-different-neighborhood" aria-hidden="true"></span>

## Scale Distortion When Combat Proportions Meet Everyday Streets

In combat arenas, players move at high speeds with their eyes locked onto incoming threats. When the exact same spatial dimensions were carried over to Sixth Street, however, the shift in pacing exposed a stark contrast: players naturally slow down or stop at a storefront, immediately measuring the doorway, ceiling, and surrounding characters against their real-world counterparts.

This sudden shift in visual reference made the corner shop in the early blockout feel as oversized as a sports hall. After aligning with the team, the author reached a clear conclusion: the neighborhood required its own dedicated scale metrics and a bespoke set of 3Cs (Character, Camera, Controls), integrating character behavior with tailored camera and control systems to suit a slower pace (notably, the original interview did not specify exact adjustments to character model dimensions or specific technical parameters). [Scale adjustment and subsequent revisions](https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-)

<span id="show-two-failures-to-yourself" aria-hidden="true"></span>

## Separating Navigation Cost from Reference Misalignment

To diagnose both layout flow and scale issues during the blockout phase, designers can set up three sequential targets—the entrance, the counter, and the next shop—and run a two-part check:

1. **Measure navigation cost**: Turn on task prompts and guide the player to complete two tasks in succession, recording the time elapsed from leaving the counter to spotting the next entrance.
2. **Identify reference misalignment**: Turn off all prompts, have the player pause at the entrance for ten seconds, and ask them to point out any object that looks disproportionate relative to the character.

Each test isolates a distinct type of failure. If a route already flows smoothly while a door handle looks as large as a basketball, simply shortening the distance between shops will only fix the wrong problem.
