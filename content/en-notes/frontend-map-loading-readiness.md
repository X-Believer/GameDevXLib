---
title: "Why keep the loading screen up after the map has finished loading?"
subtitle: "Separate the map callback, first-controller readiness and a delay measured in real time."
kind: "课程对读"
group: "FrontendUI · 加载画面"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "LoadingScreen Tick GameInstance Streaming PreLoadMap BeginPlay"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Handle map switching based on the instance to which it belongs", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L68-L87"}, {"label": "Display, Remove, and Preload Handover", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L130-L184"}, {"label": "Ready Check and Delayed Removal", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

A player chooses Start in FrontendUI and sees the loading screen. The map package finishes loading quickly, but the first player controller may still be getting ready. Hiding the overlay at that point can reveal a world that does not respond to input. Slow down controller setup and log map completion, controller readiness and overlay removal separately.

## Which condition is still pending?

The course project checks the GameInstance associated with the map callback before updating its loading flag. It then tests the map-transition flags, whether a world exists, whether BeginPlay has occurred and whether the first player controller exists. Each reason for waiting gets its own value, which makes it suitable for diagnostics. This definition requires only the first controller. A game that must also possess a local Pawn or finish applying a save needs its own readiness condition. [Handling map transitions for the owning instance](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L68-L87) · [Readiness checks and delayed removal](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242)

When all hard requirements are met, the project re-enables world rendering, and additional waiting time is calculated using the platform clock from that moment. The branch labeled "waiting for texture streaming" actually compares the number of seconds elapsed; it does not check whether each texture resource actually resides there. The timing mask ensures a stable visual transition, and it needs to be tested whether it can cover all low-quality textures on slow devices. When earlier engine preloaded images are still active, the update function will avoid them. [Display, Remove, and Preload Handover](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L130-L184) [Ready Check and Delayed Removal](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242)

Suppose the post-load map callback is logged but the loading screen remains. Record whether the world has begun play, whether a first controller exists, and when the extra wait actually starts. A project in which the player must already possess a pawn should also record possession. Comparing those events shows which part belongs to application setup and which part belongs to the presentation buffer.

## Measure fast loading and slow initialization separately

First, observe additional waiting times using a very small empty map. Then, record the moment when the controller is obtained later in the test level. Both times, record the map post-callback, the last readiness condition being met, and the mask being removed. If the delay during the second test occurs before the controller is generated, shortening the final waiting time will not resolve this issue.

## read position

Chapter 09 covers display policy in Lesson 009 at 01:47, readiness conditions in Lesson 010 at 04:06 and removal handling in Lesson 012 at 01:09. The source is pinned to 26541ff in Shuyang Xing's learning repository.
