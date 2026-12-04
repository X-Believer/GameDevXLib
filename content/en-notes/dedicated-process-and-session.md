---
title: "The server process is ready. What still has to happen before players can join?"
subtitle: "Distinguish initialization of the GameLift SDK, a process ready for assignment, and a game session ready for players."
kind: "课程对读"
group: "Dedicated Servers · 进程生命周期"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "GameLift InitSDK ProcessReady OnStartGameSession ActivateGameSession process lifecycle"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "SDK initialization and assignment callback", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L72-L94"}, {"label": "Registering readiness, port and logs", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}, {"label": "AWS GameLift Servers process lifecycle", "url": "https://docs.aws.amazon.com/gameliftservers/latest/developerguide/gamelift-sdk-interactions.html"}]
---

A hosting service must find a process that can take an assignment before that process can prepare a particular match. One “server started” line cannot tell a waiting player how far their own match has progressed.

In a dedicated-server deployment, the machine first runs a game process. That process can register its listening information and become available to the hosting service while the player is still waiting for one specific match. Log the process and session identities separately. The resulting timeline distinguishes finding a host from preparing the match the host has already accepted.

## Two separate readiness signals

The project initializes the SDK, binds callbacks including `OnStartGameSession`, supplies its port and log paths, and calls `ProcessReady`. A later assignment triggers the registered callback with a specific game session. The sample logs its ID and calls `ActivateGameSession`. AWS distinguishes a process available for assignment from a session ready to accept players. [SDK initialization and assignment callback](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L72-L94) · [Registering readiness, port and logs](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119) · [AWS GameLift Servers process lifecycle](https://docs.aws.amazon.com/gameliftservers/latest/developerguide/gamelift-sdk-interactions.html)

This callback activates the session immediately. A game that needs to load a map, initialize rules or fetch host information first should define which work must finish before activation. The pinned implementation does not publish separate states for the outcomes of its SDK calls. A log saying a call is about to happen establishes intent, not acceptance by the service.

If the test also loads a map, record when allocation was received and when application-level map initialization finished. To understand the wait, locate activation relative to the map-ready event and check the hosting service’s result. The sample points to the place where allocation arrives. The game still has to define what makes the allocated session ready to accept its players.

## Trace one assignment

Timestamp process startup, readiness registration, session assignment and activation. The last two should reference the same session ID. If assignment never arrives, investigate whether this process was eligible for placement. If an assignment arrives but players still wait, inspect match preparation and the outcome of activation.

## Where to follow along

Chapter 4, lesson 3 at 13:29 covers the assignment callback. Lesson 7 at 03:41 covers process readiness. The source links point to Shuyang Xing’s learning commit `79b3193`.
