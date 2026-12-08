---
title: "Why Keep the Loading Overlay Up After the Map Loads?"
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

Picture a player selecting Start in FrontendUI and seeing the loading screen appear. The map package finishes loading quickly, yet the first player controller is still getting ready. Pulling the overlay back at that moment can expose a world that does not respond to input. To untangle that gap, you can intentionally slow down controller setup and log map completion, controller readiness, and overlay removal as separate timestamps.

<span id="which-condition-is-still-pending" aria-hidden="true"></span>
## Pinpointing Which Readiness Condition Is Still Pending

Before updating its loading flag, the course project checks the GameInstance associated with the map callback, then tests the map-transition flags, whether a world exists, whether BeginPlay has occurred, and whether the first player controller exists. Assigning a distinct value to each waiting reason makes the check well suited for diagnostics. Even so, this definition only asks for the first controller; a game that also requires a local Pawn to be possessed or save data to finish applying needs its own readiness condition. [Handling map transitions for the owning instance](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L68-L87) · [Readiness checks and delayed removal](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242)

Once every hard requirement passes, the project re-enables world rendering and starts measuring additional waiting time against the platform clock from that point on. The branch labeled "waiting for texture streaming" actually compares elapsed seconds rather than checking whether every texture resource truly resides in memory. A timed mask offers a steady visual transition, though whether it covers all low-quality textures on slow devices has to be tested in practice, and the update function backs off when earlier engine preloaded images are still active. [Display, Remove, and Preload Handover](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L130-L184) [Ready Check and Delayed Removal](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242)

A common situation to watch for is when the post-load map callback is logged while the screen remains on the loading view. Recording whether the world has begun play, whether a first controller exists, and when the extra wait actually begins helps separate each stage's duration. If a project also requires the player to possess a pawn first, logging that moment too makes it easier to compare against the earlier readiness condition used in the course.

<span id="measure-fast-loading-and-slow-initialization-separately" aria-hidden="true"></span>
## Measuring Fast Loads and Slow Initialization Separately

One practical way to test is to observe additional waiting times on a very small empty map first, then move to a test level and record the moment when the controller is obtained later. Both runs should log the map post-callback, the last readiness condition being met, and the overlay being removed. If the delay in the second run happens before the controller is generated, shortening the final wait time will not fix that part of the overhead.

<span id="read-position" aria-hidden="true"></span>
## Subtitle Timestamps and Source Reference

For reference, the English subtitles cover display policy in Chapter 09, Lesson 009 at 01:47, readiness conditions in Lesson 010 at 04:06, and removal handling in Lesson 012 at 01:09. The source code is pinned to commit 26541ff in Shuyang Xing's learning repository.
