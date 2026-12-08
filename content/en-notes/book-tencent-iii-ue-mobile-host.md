---
title: "How Far Should UE Unwind When Returning from QQ Show to Chat?"
subtitle: Follow the window, UI thread, and resources retained between visits in mobile QQ’s integration of UE 4.26 as an SDK.
kind: 章节研读
group: 腾讯游戏开发精粹 · 第三卷
categories:
- books
- engine
sourceAuthors:
- 腾讯游戏
keywords: Unreal Engine 4.26, mobile QQ, UE as Library, Android, iOS, SurfaceView, TextureView, NullMap, SDK lifecycle
status: 授权电子版第三章选节研读
sources:
- label: WeRead · Chapter 3
  url: https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347
- label: Copyright page and editorial board
  url: https://weread.qq.com/web/reader/04132db0813ab9574g0183d6
related:
- book-tencent-face-landmarks
---

<span id="can-the-chat-list-keep-scrolling-while-the-engine-starts" aria-hidden="true"></span>

## Chat List Responsiveness Outweighs the First 3D Frame

In a standalone game, covering the entire screen with a splash view while blocking on scene load is standard practice. Inside a messaging app, however, the same user often taps into a 3D avatar for a quick glance and expects to return to the conversation right away. If the chat list freezes for a second when the engine produces its first frame, the interaction feels broken even when the character renders without a single visual glitch. Chapter 3 of *Tencent Game Development Essentials III* documents how the team customized UE 4.26 into a mobile SDK for mobile QQ. When reading through their architecture, asking two ownership questions first—who owns the application window, and which thread pays the startup cost—makes the platform-specific choices much easier to follow. [Chapter 3, Sections 3.1–3.2](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

<span id="android-passes-a-rendering-surface-ios-moves-startup-work-off-the-ui-thread" aria-hidden="true"></span>

## How Android and iOS Isolate UI Work from Engine Overhead

The Android design places the engine runtime inside a separate process. The host retains ownership of the UI and controls, launches UE via a Service, and hands a Surface to the engine process so UE can initialize its rendering environment around that target. This process boundary lets the host reposition where the image appears and provides a degree of isolation from engine faults. Depending on the product requirement, the chapter contrasts two rendering target paths:

* **SurfaceView**: Suited for full-screen games that prioritize display efficiency.
* **TextureView**: Chosen when a chat view needs to composite an animated expression with an alpha channel directly over native UI controls, justifying the extra compositing work with a clear product use case. [Chapter 3, Section 3.2.1.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

On iOS, UE runs inside the host process, which makes it much easier for startup overhead to collide with page interactions. To prevent that, the team introduces an Engine Thread dedicated to SDK communication. The UI thread dispatches a request and immediately returns to handling interface events, while the Engine Thread talks to the SDK and reports success or failure later. Its role is distinct from UE's internal Game Thread, which executes gameplay logic. A practical acceptance question for this setup is whether a user can keep scrolling the list or leave the page before the engine becomes ready—a check that benchmarking an already loaded scene completely misses. [Chapter 3, Section 3.2.1.2 and Figure 3.8](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

<span id="give-resources-back-in-stages-when-a-3d-feature-closes" aria-hidden="true"></span>

## Lifecycle Boundaries on Exit and Local Verification Steps

To give the host explicit control over resource retention, the team divides the engine lifecycle into distinct stages rather than treating every exit action alike:

* **Pause / Resume**: Fits temporary interruptions where rendering can stop, yet the engine needs to wake up quickly.
* **First Active**: Initializes the engine instance and loads the project map.
* **Quit**: Cleans up active gameplay, transitions to a nearly empty NullMap so the map switch clears out old scene objects, and releases a portion of costly rendering resources. The chapter also notes that enough reference information is kept to rebuild those resources on the next visit.

From the user's perspective, all of these transitions look like closing a 3D view, but in engineering terms, pausing draw calls and returning graphics memory sit at very different cost levels. [Chapter 3, Section 3.2.2 and Figures 3.9–3.10](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

To verify a similar integration in your own host app, this archive suggests running three separate checks. First, open the 3D scene from the chat list for the first time and measure the delay from the initial tap to the first usable frame. Second, briefly send the app to the background while inside the scene, then bring it back to confirm that rendering recovers cleanly. Third, enter and exit the 3D scene back to the chat list several times in a row to observe whether host memory settles into a stable range. Each step targets a distinct failure mode: first-open latency, interruption recovery, and lingering resources that only surface across repeated visits.

<span id="read-benchmark-values-with-their-device-and-build-attached" aria-hidden="true"></span>

## Reading Benchmark Numbers with Device and Build Context

Table 3.1 in the chapter compares the team's SDK versions 1.4 and 1.9 on an iPhone 13 Pro Max, reporting startup times of 4.12 seconds versus 1.65 seconds and memory footprints of 347.9 MB versus 220.2 MB. Those figures represent whole-version comparisons on that specific hardware; the table itself cannot isolate how much of the gain came from asynchronous startup, NullMap transitions, or any single resource cut. When adapting these patterns to another host application, the most transferable asset is not a standalone metric, but the test scenarios and the engineering questions each measurement answers. [Chapter 3, Section 3.1.2, Table 3.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

This review examines the November 2024 edition published by the Publishing House of Electronics Industry (ISBN 9787121489402), covering the Chapter 3 introduction, Sections 3.1 and 3.2.1, and the lifecycle overview, Active, and Quit subsections in Section 3.2.2, reflecting the project branch used by the team at the time and credited to Tencent Games on the copyright page. [Chapter 3](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347) · [Edition and credits](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6)
