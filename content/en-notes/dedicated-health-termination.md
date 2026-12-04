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

One match is waiting for its map; another is saving its final result. Both can appear healthy on a process dashboard. Before using a health signal to make an operational decision, inspect what its callback actually measures.

Separate the dedicated game server from its hosting service. The server runs the map and multiplayer match. The GameLift side checks process health and can call the termination callback when it needs the process to shut down. Whether players can join belongs to the map and game session. In a controlled test, delay map readiness and log the hosting health callback and a separate map-ready event. A successful health response can arrive first. Use the same tracing approach for termination by recording the callback, the `ProcessEnding` notification, and any match cleanup the project expects to observe.

## Read the two callbacks

The sample's health callback logs and returns true. It shows that the callback ran, without checking map readiness, game-thread progress or pending result writes. The termination callback logs the request and calls `ProcessEnding`. AWS's lifecycle documentation also describes SDK cleanup and log collection. The project's short callback shows the notification step. [Termination and health callbacks](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L96-L108) · [Stephen Ulibarri's public course outline](https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/)

For a production design, distinguish a match waiting for players, temporary load, and an inability to accept work. If a health check waits on a slow dependency every time, checking health can itself become expensive. One option is to sample progress in the background and let the callback read the latest result and its timestamp.

## Give each observation an identity

In a test environment, compare normal completion, a termination request and an internal job that remains unfinished. Record the process identifier, game session and time for each event. Check the registered relative log path against the location the packaged server actually writes. An empty collection can also mean the collector looked in the wrong directory. [Log paths registered by the process](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)

## Where to follow along

Chapter 4, lesson 4 at 02:33 covers termination. Lesson 5 at 02:18 covers health checks. The source links point to Shuyang Xing’s learning commit `79b3193`.
