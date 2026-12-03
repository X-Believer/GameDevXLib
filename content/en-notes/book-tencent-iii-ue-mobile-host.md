---
title: When QQ Show returns to chat, how far should Unreal Engine shut down?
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

## Can the chat list keep scrolling while the engine starts?

A standalone game can cover the whole screen while it loads a scene. In a chat app, someone may only want a quick look at a 3D avatar before returning to a conversation. If the chat list freezes for a second as the engine produces its first frame, the avatar can render correctly and the experience can still feel broken. Chapter 3 of *Tencent Game Development Essentials III* describes how the team customized UE 4.26 into a mobile SDK for QQ. Ask who owns the application window and which thread pays the startup cost. The platform differences then become easier to follow. [Chapter 3, Sections 3.1–3.2](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

## Android passes a rendering surface. iOS moves startup work off the UI thread.

The Android design runs the engine in a separate process. The host owns the UI and controls, starts UE through a Service, and supplies a Surface to the engine process. UE builds its rendering environment around that target. This lets the host change where the image appears and provides some isolation from engine failures. The chapter compares two working paths. A full-screen game can prioritize display efficiency with SurfaceView. To place an animated expression with transparency over native chat controls, the team uses TextureView, which fits more readily into UI composition. The additional compositing work serves a particular product requirement. [Chapter 3, Section 3.2.1.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

On iOS, UE runs inside the host process, making it easier for engine startup to interfere with page interaction. The team introduces an Engine Thread to communicate with the SDK. The UI thread issues a request and goes back to handling the interface. The Engine Thread reports success or failure later. Its job differs from UE’s internal Game Thread, which runs gameplay logic. A revealing acceptance test is whether the user can scroll away or leave the page before the engine is ready. A benchmark of an already loaded scene misses that wait. [Chapter 3, Section 3.2.1.2 and Figure 3.8](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

## Give resources back in stages when a 3D feature closes

The host explicitly controls the engine lifecycle. Pause and Resume suit an interruption where rendering can stop but the engine should be easy to wake. The first Active initializes the engine and loads the project map. Quit cleans up gameplay and switches to a nearly empty NullMap. The map change clears the old scene, after which the SDK can release some costly rendering resources. The chapter also discusses keeping enough reference information to rebuild them on the next visit. To the user, both actions can look like closing a 3D page. Pausing drawing and returning graphics memory have different costs and benefits. [Chapter 3, Section 3.2.2 and Figures 3.9–3.10](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

Try three separate operations in your own integration. Enter from the chat list for the first time and measure from the tap to the first usable image. Briefly background the app inside the scene, then return and check that rendering resumes correctly. Finally, enter and leave the scene several times, checking whether the host’s memory settles back into a stable range. These archive tests address different issues: first-open delay, interruption and recovery, and resources that accumulate across visits.

## Read benchmark values with their device and build attached

Table 3.1 compares the team’s SDK versions 1.4 and 1.9 on an iPhone 13 Pro Max. Startup takes 4.12 seconds and 1.65 seconds respectively. Memory use is 347.9 MB and 220.2 MB. Those are whole-version comparisons. The table cannot attribute the improvement to asynchronous startup, NullMap, or any single resource cut. When adapting the work to another host, carry over the test scenario and the question each measurement answers. [Chapter 3, Section 3.1.2, Table 3.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347)

The study uses the November 2024 edition from the Publishing House of Electronics Industry, ISBN 9787121489402. It covers the Chapter 3 introduction, Sections 3.1 and 3.2.1, and the lifecycle overview, Active, and Quit in Section 3.2.2. The implementation belongs to the project branch the team used at the time. The copyright page credits Tencent Games. [Chapter 3](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kd3d322001ad3d9446802347) · [Edition and credits](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6)
