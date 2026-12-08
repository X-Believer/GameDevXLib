---
title: "Handing Off a Dedicated Server to a Colleague: Compiled Output or Packaged Archive?"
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

Launching a dedicated server from a local IDE confirms that the setup works on that specific development machine. However, a developer workstation typically has the full editor installed alongside local cooked content and libraries that do not travel with raw compilation outputs—resources a colleague's machine may lack. Instead of handing over a partial build directory, routing compilation, content cooking, staging, and archiving through a single build script gives the team a concrete, reproducible definition of what belongs in the final package.

<span id="follow-the-archive-to-its-producer" aria-hidden="true"></span>

## Following the Archive Back to Its Build Script

In this project's setup, the build script defines the exact boundaries of the deliverable. It derives the project file path from the project directory, selects an explicit server target, and executes a `Win64` `Development` build. Through its command arguments, the script requests a `server` build with `noclient`, triggers content cooking and packaging, stages the files, and writes the final output to an archive directory that can be overridden via parameters.

The script also passes the UAT exit code directly back to the caller, allowing automation systems to determine whether the command succeeded. Because the engine path in the script points to a fixed directory on the author's local machine, anyone reusing the script on another build agent should verify that machine's engine installation layout first. [Archive paths and server packaging arguments](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/PackageServer.ps1#L1-L11) · [Module used by the server target](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14)

Finding an archive directory on disk does not confirm that it came from the latest run, as an existing folder may hold leftover artifacts from a previous build. A reliable handoff record should capture the current run's exit code, the output's modification timestamp, the target configuration, and the entry executable. As a practical handoff check, you can unpack the archive in a clean environment, launch the expected map, and verify that the server continues producing logs before uploading or sharing the build.

<span id="diagnose-the-failing-stage" aria-hidden="true"></span>

## Isolating Failures Across Build and Runtime Stages

When an issue surfaces during packaging or handoff, splitting the diagnosis across the pipeline's distinct stages helps narrow down the cause without jumping to conclusions from a single symptom:

*   **Server target cannot be found:** Start by comparing the server target name with its corresponding project module. Because one identifies the build target and the other identifies the module, their strings do not have to be identical; checking how they map to each other is a sensible first step when the target lookup fails.
*   **Executable launches but cannot find its level:** If the binary runs yet fails to load the map, inspect the cooked and packaged content rather than assuming the presence of the executable means all required assets were bundled.
*   **UAT reports success while the pipeline picks up an old build:** Check the archive output path and the pipeline's artifact selection step to ensure stale outputs are not being collected.

This walkthrough follows the committed build script in the repository; it does not report results from a new build execution or a cloud deployment.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Reference Timestamps and Commit Links

To cross-check the configuration against the original course material and source history, refer to Chapter 2, lesson 7 at 03:41 for the server target name, and Chapter 4, lesson 8 at 03:06 for the package directory setup. The corresponding script files are anchored in Shuyang Xing’s learning commit `79b3193`.
