---
title: "Dedicated Server | UE5 and AWS GameLift"
subtitle: "Trace a UE Server Target through GameLift Anywhere process registration, readiness, and session activation."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["Learning_DedicateServer","UE5","C++","Dedicated Server","Unreal Build Tool","AWS","GameLift Servers","process lifecycle","ports"]
sources: [{"label":"Learning_DedicateServer","url":"https://github.com/X-Believer/Learning_DedicateServer"},{"label":"Dedicated server build target","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14"},{"label":"GameLift process, session, and port handling","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L86-L119"}]
related: ["shuyang-projects","dedicated-server-build-target","dedicated-process-and-session","dedicated-health-termination"]
---

When can a client join a match after the server process starts? This UE5 course project adds a dedicated server target to an FPS template and connects it to AWS GameLift Servers process and session callbacks. The project descriptor uses a machine-specific engine association, so a reproduction needs a compatible source engine checkout.

## When the server can accept a match

The target specifies `TargetType.Server`. The Game Mode initializes GameLift Anywhere with the parameterized `InitSDK`, supplies the port, log paths and callbacks, then calls `ProcessReady`. The start-session callback calls `ActivateGameSession`. The termination callback calls `ProcessEnding`. The pinned health check returns a constant, which provides a concrete starting point for discussing dependency checks and what readiness should tell a scheduler.

## Résumé highlights

- Configured dedicated server builds for a UE5 FPS project and integrated AWS GameLift Servers readiness, activation, and termination callbacks.
- Traced command-line ports, process registration, and log configuration. Scope of verification is the source and build configuration.
