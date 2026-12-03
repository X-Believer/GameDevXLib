---
title: "Why does a GameLift server that compiles and links fail to launch on another machine?"
subtitle: "The Windows import library, delay-load declaration and runtime dependency each solve a different part of SDK delivery."
kind: "课程对读"
group: "Dedicated Servers · 运行依赖"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "GameLiftServerSDK Win64 import library DLL delay load RuntimeDependencies OpenSSL"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Selecting the platform SDK directory", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L47"}, {"label": "Win64 linking, delay loading and staging rules", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L50-L60"}, {"label": "Declaring the SDK module dependency", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/FPSTemplate.Build.cs#L6-L14"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

A successful link tells you that the linker found the required symbols on the build machine. If another machine fails when first using the SDK, investigate whether its runtime loader can find the packaged binaries.

## Read the three build declarations

The game module depends on `GameLiftServerSDK`. The bundled Win64 rules add an import library for linking, name a DLL for delayed loading, and register its path in `RuntimeDependencies` so the build can stage the DLL for distribution. The Linux branch selects its own platform directory and shared library. [Selecting the platform SDK directory](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L47) · [Win64 linking, delay loading and staging rules](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L50-L60) · [Declaring the SDK module dependency](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/FPSTemplate.Build.cs#L6-L14)

The rules test whether a platform SDK directory exists. That alone cannot verify every binary inside it, its version, or its transitive dependencies. The OpenSSL lesson is another reason to check the dependencies of the actual packaged build. A development machine's search path can conceal a missing library.

## Reproduce the handoff environment

Keep the successful build log, then try the same package in a clean test environment. Distinguish failure at process startup from failure at first SDK initialization. Record the first missing module and compare the archive contents with the build-rule paths. If exactly the same package works only where the development SDK is installed, look for a missing runtime dependency before rebuilding identical sources.

## Where to follow along

See chapter 2, lesson 12 at 01:53 on building the SDK, lesson 13 at 06:10 on integration, and chapter 4, lesson 9 at 03:14 on runtime libraries. The source links point to Shuyang Xing’s learning commit `79b3193`.
