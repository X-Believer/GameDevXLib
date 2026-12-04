---
title: "Does a passing health check tell you whether a hosted server can finish the match?"
subtitle: "The sample's health and termination callbacks reveal what the host can observe and what remains inside the match."
kind: "课程对读"
group: "Dedicated Servers · 运行监测"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "GameLift OnHealthCheck OnTerminate ProcessEnding lifecycle health logs"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Termination and health callbacks", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L96-L108"}, {"label": "Log paths registered by the process", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}, {"label": "AWS GameLift Servers process lifecycle", "url": "https://docs.aws.amazon.com/gameliftservers/latest/developerguide/gamelift-sdk-interactions.html"}]
---

GameLift reports a healthy server process, but players cannot join yet. Delay map initialization on a test server, log the hosting health check, and record when the game marks the map ready. Any interval between those two events explains why the waiting room can remain closed after the health response.

When GameLift reclaims the test process, track the termination callback, the `ProcessEnding` notification, and whether the game completes its own match cleanup.

## Read the two callbacks

The sample's health callback logs and returns true. It shows that the callback ran, without checking map readiness, game-thread progress or pending result writes. The termination callback logs the request and calls `ProcessEnding`. AWS's lifecycle documentation also describes SDK cleanup and log collection. The project's short callback shows the notification step. [Termination and health callbacks](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L96-L108) · [Stephen Ulibarri's public course outline](https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/)

For a production design, distinguish a match waiting for players, temporary load, and an inability to accept work. If a health check waits on a slow dependency every time, checking health can itself become expensive. One option is to sample progress in the background and let the callback read the latest result and its timestamp.

## Give each observation an identity

In a test environment, compare normal completion, a termination request and an internal job that remains unfinished. Record the process identifier, game session and time for each event. Check the registered relative log path against the location the packaged server actually writes. An empty collection can also mean the collector looked in the wrong directory. [Log paths registered by the process](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)

## Where to follow along

Chapter 4, lesson 4 at 02:33 covers termination. Lesson 5 at 02:18 covers health checks. The source links point to Shuyang Xing’s learning commit `79b3193`.
