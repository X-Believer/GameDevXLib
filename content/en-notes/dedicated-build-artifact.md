---
title: "When handing off a dedicated server, should you send the build directory or the packaged archive?"
subtitle: "Read the BuildCookRun script to identify the server executable, cooked assets and archive that make up a handoff."
kind: "课程对读"
group: "Dedicated Servers · 构建交付"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Unreal Automation Tool UAT BuildCookRun cook stage archive Win64 dedicated server packaging"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Archive paths and server packaging arguments", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/PackageServer.ps1#L1-L11"}, {"label": "Module used by the server target", "url": "https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

Launching a server from the IDE establishes that it works on the development machine. A colleague's machine may lack the editor, cooked content and libraries that machine already has. The project's build script gives the team a concrete definition of the package to hand over.

## Follow the archive to its producer

The script derives the project file location from the project directory, selects an explicit server target, and runs a Win64 Development build. It requests a server without a client, cooks and packages content, stages it, and writes the result to an archive directory that can be overridden. The script passes the UAT exit code back to the caller. Its engine location is specific to the author's machine. [Archive paths and server packaging arguments](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/PackageServer.ps1#L1-L11) · [Module used by the server target](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14)

An existing archive directory may be left over from a previous run. Record this run's exit code, output modification time, target configuration and entry executable. A useful handoff check is to unpack the archive in a clean environment, start its expected map, and verify that it continues producing logs.

## Diagnose the failing stage

If the server target cannot be found, compare the target name with its module. If the executable launches but cannot find its level, inspect the cooked and packaged content. If UAT succeeds while the pipeline picks up an old build, verify the archive path and the artifact selection step. This reading follows the committed script; it does not report a new build or a cloud deployment.

## Where to follow along

Chapter 2, lesson 7 at 03:41 covers the target name. Chapter 4, lesson 8 at 03:06 covers the package directory. The source links point to Shuyang Xing’s learning commit `79b3193`.
