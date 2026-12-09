---
title: "Two Players Join Ten Seconds Apart—How Do Their Countdowns Stay Aligned?"
subtitle: "Work through Blaster's clock estimate using a round trip, then see which way the estimate drifts when the two network legs have different delays."
kind: "课程对读"
group: "Blaster · Match States"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Blaster Multiplayer Games, Clock Synchronization, Server Time, RTT, HUD, One-way Delay, Countdown"
status: "课程字幕与个人实现对读"
related: ["blaster-match-state-hud"]
sources: [{"label": "Personal Implementation · Time Synchronization RPC", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L315-L329"}, {"label": "Personal Implementation · Estimated Clock and First Request", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L551-L573"}, {"label": "Personal Implementation · Server Phase Boundary", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L26-L58"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/commit/408d2596e17a6e8f668cf2c6c9d3cf490f4b453c"}]
---

In the multiplayer shooter project Blaster, a host may already be half a minute into a session before a new player connects. Because each machine starts its local world clock independently, subtracting a machine's local time directly from the same server deadline leaves players looking at different countdowns. To keep the timer updating smoothly between network sync messages, each client estimates the current server time using three timestamp readings captured during a single round trip. Working out that offset by hand comes down to spotting which two readings belong to the same clock.

<span id="write-a-round-trip-on-two-clocks" aria-hidden="true"></span>

## Mapping a Round Trip Across Two Clocks

Suppose a client sends a time-sync request at `10.000` seconds on its local clock and receives the reply at `10.120` seconds. Because both readings come from the same client clock, subtracting them directly yields a `120 ms` round-trip time. When the request reaches the server, the server stamps its own current time—say `50.000` seconds—into the reply. Blaster assumes symmetric travel times in both directions, so at the instant the reply arrives, the client estimates the server time to be `50.060` seconds and stores an offset of `50.060 − 10.120 = 39.940` seconds. From that point on, every second the client's local clock advances also advances its estimated server time by one second. [Personal Implementation · Time Synchronization RPC](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L315-L329)

![The client sends at 10.000 s and receives at 10.120 s. The server receives the request at 50.000 s on its own clock.](/labs/archive-figures/blaster-server-time-estimate-en.svg)

*In this original worked example, horizontal position indicates event order, each row uses its own independent clock scale, and the `50.060 s` estimate rests on assuming two equal `60 ms` legs.*

<div id="why-is-there-still-error-in-outdated-school-data" class="section-alias"></div>

<span id="why-is-the-clock-estimate-still-off-after-synchronization" aria-hidden="true"></span>

## Why Does Clock Drift Remain After Synchronization?

*Both clocks run at the same rate in this example. The 40 ms estimation error comes from asymmetrical network transit.*

Keep the same `120 ms` total round trip, but change the network path to a `20 ms` outbound leg and a `100 ms` return leg with zero server processing time. By the time the reply reaches the client, `100 ms` have actually elapsed on the server since it stamped the request, whereas the half-round-trip calculation only adds `60 ms`—leaving the client's estimate lagging `40 ms` behind true server time. Periodic resampling helps track a shifting clock offset over time, yet a combined round-trip total cannot reveal how long each individual leg took. Gameplay authority stays intact because the server's `GameMode` decides when match phases transition, while the `HUD` estimate simply presents that remaining time to the player. [Estimating the clock and issuing the first request](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L551-L573) · [Server-side phase boundaries](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L26-L58)

<span id="observing-two-sources-of-error-in-pie" aria-hidden="true"></span>

## Observing Both Error Sources in PIE

To verify how synchronization behaves under latency, this archive recommends the following test procedure in PIE:

1. Have two clients join the same session sequentially, logging the local send time, local receive time, server receive time, and updated clock offset on every sync response.
2. First compare the raw local world times of both clients against the remaining phase time shown on screen to confirm that initial join-time differences are compensated.
3. Next, vary only the simulated network latency to see whether estimation error shifts with link conditions, taking care to note how the `HUD` rounds values so a whole-second display tick is not mistaken for network error.

For the original lecture walkthrough, refer to the English subtitles for Match States, Lesson 2 (running through `22:10`), which covers asymmetric round-trip times at `04:20`, derives the estimated current server time at `11:55`, and explains periodic clock synchronization at `19:31`. The reference code points to a pinned revision of the personal learning repository, with the chapter commit listed separately.
