---
title: "Why Does GameLift Link on the Build Machine Yet Fail to Start on Another Machine?"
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

When a server build links cleanly on a development machine but fails with a missing library on another machine when first invoking the SDK, the bottleneck usually shifts from compile-time symbol resolution to runtime loader resolution. A successful link only confirms that the linker found the required symbols during build; it does not guarantee that the target machine can locate every packaged runtime binary.

<span id="read-the-three-build-declarations" aria-hidden="true"></span>

## Separating the Three Build Declarations and Directory Checks

To diagnose cross-machine startup failures, separate what the three related build declarations actually control before trusting a directory check. The game module declares a dependency on `GameLiftServerSDK` [Declaring the SDK module dependency](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/FPSTemplate.Build.cs#L6-L14), while the bundled `Win64` rules add an import library for linking, specify a DLL for delayed loading, and register the concrete DLL path in `RuntimeDependencies`. The first two shape linking and load timing, whereas `RuntimeDependencies` directs the build pipeline to stage that binary for runtime distribution. [Win64 linking, delay loading and staging rules](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L50-L60) On the `Linux` branch, use the matching shared library and platform directory rather than carrying over `Win64` path assumptions. [Selecting the platform SDK directory](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L47)

Build rules often check whether a platform SDK directory exists to decide if the SDK is available. Existence of that directory alone does not verify every binary inside it, its version, or its transitive dependencies. The `OpenSSL` lesson in chapter 4 is another reminder to inspect the dependencies of the actual packaged build rather than letting a development machine's search path or environment mask a missing library.

<span id="reproduce-the-handoff-environment" aria-hidden="true"></span>

## Using a Clean Environment to Separate Packaging From Linking

Keep the build log from a successful link, and test the exact same package in a clean environment without the development SDK installed. Note whether failure happens at process startup or during initial SDK setup, capture the first missing module name, and compare the archive contents against the relative paths in the build rules. When an identical build artifact runs only on a machine with the development SDK installed, look first for a runtime dependency left out of distribution instead of rebuilding unchanged sources.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Lesson Timestamps and Source Reference

For step-by-step context, the lesson timestamps point to chapter 2, lesson 12 at `01:53` for building the SDK, lesson 13 at `06:10` for plugin integration, and chapter 4, lesson 9 at `03:14` for runtime libraries. Source references correspond to Shuyang Xing's learning commit `79b3193`.
