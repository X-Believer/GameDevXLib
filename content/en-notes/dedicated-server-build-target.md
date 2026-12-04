---
title: "Why does the same GameMode connect to GameLift on the server but skip it in the editor?"
subtitle: "Trace the server build target through the SDK's compile definition to the GameMode's BeginPlay branch."
kind: "课程对读"
group: "Dedicated Servers · 构建目标"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "UnrealBuildTool TargetType Server WITH_GAMELIFT dedicated server conditional compilation"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Server target and game module", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14"}, {"label": "Game target using the same module", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate.Target.cs#L6-L14"}, {"label": "Bundled SDK target checks", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L65"}, {"label": "Conditional branch in the GameMode", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L13-L19"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

Suppose the same GameMode starts a match in the editor and takes a different initialization path on a GameLift server. Identify which target and build definitions produced each running instance before tracing game logic. The source is shared, while the selected build determines what code is present.

Suppose the same GameMode starts a match in the editor and takes a different initialization path on a GameLift server. Identify which target and build definitions produced each running instance before tracing game logic. The source is shared, while the selected build determines what code is present.

The match starts correctly in the editor, but GameLift sees no ready process. First identify how the running executable was built. Two targets that share a GameMode source file can compile different initialization paths.

## The module name alone cannot identify the program

Both the Game and Server targets include `FPSTemplate`. They differ in `TargetType`. The bundled SDK rules check the platform directory and target type. With the SDK directory present and a Server target, the rules define `WITH_GAMELIFT=1`. Other targets or a missing SDK directory get zero. The GameMode calls the integration entry point from `BeginPlay` only when the definition enables it. [Server target and game module](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14) · [Game target using the same module](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate.Target.cs#L6-L14) · [Bundled SDK target checks](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L65) · [Conditional branch in the GameMode](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L13-L19)

Finding the plugin, compiling the module, and reaching `BeginPlay` each establish a different fact. If even the first integration log is missing, inspect the target and the SDK directory before changing a hosting configuration that this executable never reads.

## Compare the build variants

For Game, Editor and Server, record the actual executable, target type, availability of the platform SDK directory, and whether GameLift initialization can be reached. Verify remote hosting as a separate step. The pinned learning commit covers this integration; later cloud features require their own implementation evidence.

## Where to follow along

Chapter 2, lesson 7 at 03:41 covers the server target. Chapter 4, lesson 1 at 07:32 covers conditional compilation. The source links point to Shuyang Xing’s learning commit `79b3193`.
