---
title: "Both server instances started successfully. Why might matchmaking return the wrong port?"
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

Two test server processes on one machine both report that they are ready, but the connection details lead to the same place. Write down three ports: the one each process was configured to use, the one it actually bound, and the one the hosting service registered.

The port crosses a boundary between the process and the hosting service. Incoming game traffic uses the socket the process actually opened. The host service supplies the registered port as part of the connection information. Those numbers need to agree for the corresponding instance. Reading them independently is stronger evidence than copying a number from its launch line.

## Which value gets advertised?

The sample starts with `FURL::UrlConfig.DefaultPort`, iterates the parsed command-line switches and splits each switch on the equals sign. It matches the key `port` without regard to case. On the first match it converts the value to an integer and returns. With no match it keeps the engine default. It supplies the resulting number in the process parameters for `ProcessReady`. [Parsing the port override](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L53-L70) · [Default port and process registration](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)

This path computes and registers a number. It does not inspect a bound socket or range-check the converted integer. A startup check could require one valid override and identify a bad launch configuration before the process advertises itself.

In a two-instance check, attach the same instance label to the parsed configuration, the listening result and the advertised value. Both processes can reach a message about readiness while one registration still supplies the wrong number. Using the bound and advertised values as checkpoints makes it easier to find whether the discrepancy arose during binding or during registration.

## Compare two instances

Try no override, an override with different capitalization, and two instances with distinct overrides. For each, compare the local listening port with the advertised port. A mismatch points back toward configuration or registration. If they match, check which game session supplied the client with its connection details.

## Where to follow along

Chapter 4, lesson 6 at 08:38 covers command-line port parsing. Lesson 7 at 03:41 covers process registration. The source links point to Shuyang Xing’s learning commit `79b3193`.
