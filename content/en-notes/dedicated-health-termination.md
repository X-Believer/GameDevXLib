---
title: "Does a Healthy Hosting Probe Mean a Server Can Finish a Match?"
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

<span id="read-the-two-callbacks" aria-hidden="true"></span>
## Tracing Health and Shutdown Through Two Short Callbacks

Picture a debugging scenario where GameLift reports a server process as healthy, yet players still cannot join. To see why that gap happens, you can delay map initialization on a test server, record when GameLift checks health, and log when the game marks the map ready. Any span of seconds between those two records directly explains why players can still be waiting after the health check succeeds.

When GameLift later reclaims the test process, the key is tracking each step in sequence: when the termination callback arrives, when `ProcessEnding` is sent, and whether the game finishes its own match cleanup. In the personal learning snippet, the health callback simply logs an entry and returns `true`. That confirms the callback executed, without verifying map readiness, continued game-thread progress, or whether result writes are backing up. The termination callback is likewise brief, logging the request and calling `ProcessEnding`, whereas AWS's lifecycle documentation also outlines post-shutdown SDK cleanup and log collection beyond the notification step shown in the sample code. [Termination and health callbacks](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L96-L108) · [Stephen Ulibarri's public course outline](https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/)

<span id="give-each-observation-an-identity" aria-hidden="true"></span>
## Separating States, Background Sampling, and Identifiable Logs

When evaluating a production design, it helps to separate a match waiting for players, temporary load spikes, and an inability to accept work. If a health check blocks on a slow dependency every time it is called, the probe itself can introduce overhead or interference. One option is to sample key progress in the background so the health callback reads the latest result along with its last-success timestamp.

In a test environment, compare three scenarios side by side: normal completion, a termination request, and an internal task that stays unfinished. Include the process identifier, game session, and timestamp on each log entry. You should also verify the registered relative log path against where the packaged server actually writes files, so a missing log collection is not mistaken for normal operation. [Log paths registered by the process](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)

<span id="where-to-follow-along" aria-hidden="true"></span>
## Lesson Timestamps and Source Reference

For following along with the course and code, the captions point to Chapter 4, Lesson 4 at 02:33 for termination and Chapter 4, Lesson 5 at 02:18 for health checks, while the source reference is pinned to Shuyang Xing's learning commit `79b3193`.
