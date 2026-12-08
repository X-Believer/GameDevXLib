---
title: "Two Server Instances Start Cleanly—Why Can Matchmaking Return the Wrong Port?"
subtitle: "Compare the engine default, the command-line override and the port advertised to GameLift."
kind: "课程对读"
group: "Dedicated Servers · 服务器配置"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Unreal Engine FURL DefaultPort GameLift ProcessParameters port multiple server processes"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Parsing the port override", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L53-L70"}, {"label": "Default port and process registration", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

Two test server processes on the same machine both report that they are ready, yet the connection details point to the same destination. Rather than treating readiness as proof of isolation, separate the question into three facts: which port the engine was configured to use, which port the process actually bound, and which port the hosting service registered.

A server port sits across a handoff between the game process and the hosting service. Incoming player traffic reaches the socket the process actually opened locally, while the hosting service distributes the registered port as part of the connection details. Those values need to match for the right instance, so reading the bound and advertised values independently is more reliable than copying a number from the launch command line.

<span id="which-value-gets-advertised" aria-hidden="true"></span>
## How Default Overrides and ProcessReady Handoffs Work

The sample begins with `FURL::UrlConfig.DefaultPort`, loops through the parsed command-line switches, and splits each switch on the equals sign. It matches the key `port` case-insensitively, converts the first matching value to an integer, and returns immediately before placing that number into the process parameters for `ProcessReady`; if no `port` switch is found, it keeps the engine default, and if the key appears more than once, the current scan order takes the first match. [Parsing the port override](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L53-L70)

Because this logic computes and registers a value without inspecting the bound socket or range-checking the converted integer, a bad override can slip past readiness. [Default port and process registration](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119) Adding a startup check that requires a single valid value and surfaces a launch error on failure makes it easier to spot a broken launch configuration than letting the process advertise a mismatched port.

During a two-instance check, attach the same instance identifier to logs for the parsed configuration, the local listening result, and the advertised value. Even when both processes log readiness, one registration can still carry the wrong port, and using the bound and advertised numbers as checkpoints helps separate a binding fault from a registration fault.

<span id="compare-two-instances" aria-hidden="true"></span>
## Comparing Test Cases and Narrowing Down Mismatches

Test three cases side by side: no override, a `port` switch with different capitalization, and two instances configured with distinct overrides. For each run, record only the local listening port and the hosting service's registered port without trying to connect to other systems.

When the listening and registered ports disagree, trace the configuration-to-registration path; when they agree, verify whether the client received connection details for that exact game session.

<span id="where-to-follow-along" aria-hidden="true"></span>
## Lesson Timestamps and Source Reference

Command-line port parsing appears in Chapter 4, Lesson 6 at 08:38, and process registration appears in Lesson 7 at 03:41, with the reference source anchored to Shuyang Xing's learning commit `79b3193`.
