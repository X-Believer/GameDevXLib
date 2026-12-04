---
title: "How do players who join ten seconds late see the same countdown?"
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

The Blaster host has been running for half a minute by the time a new player joins. Subtracting each machine’s local world time from the same server deadline gives the players different countdowns. The client estimates current server time so it can keep updating between sync messages. Follow the three readings in one round trip to see which ones can be subtracted directly.

## Write a round trip on two clocks

Suppose a client sends a request at 10.000 seconds on its clock and receives the reply at 10.120 seconds. Both readings use the same clock, so their difference gives a 120 ms round trip. The server adds its own timestamp when the request arrives, say 50.000 seconds. Blaster assumes equal travel times in either direction. At the instant the reply arrives, the estimated server time is therefore 50.060 seconds. The stored offset is 50.060 − 10.120 = 39.940 seconds. As the client's local clock advances by one second, so does its estimate of server time. [Personal Implementation · Time Synchronization RPC](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L315-L329)

![The client sends at 10.000 s and receives at 10.120 s. The server receives the request at 50.000 s on its own clock.](/labs/archive-figures/blaster-server-time-estimate-en.svg)

*Original worked example. Horizontal position shows order. Each row has its own clock, and the 50.060 s estimate assumes two equal 60 ms legs.*

<div id="why-is-there-still-error-in-outdated-school-data" class="section-alias"></div>

## Why is the clock estimate still off after synchronization?

Keep the same example, but make the outbound leg 20 ms and the return leg 100 ms, with zero processing time. The round trip is still 120 ms. When the reply arrives, 100 ms have elapsed on the server since it received the request. The half-round-trip estimate advances only 60 ms and lags the actual time by 40 ms. Periodic sampling can track a changing offset, but a round-trip total cannot tell us how long each leg took. The server's GameMode decides when phases change. The HUD estimate presents that timing to the player. [Estimating the clock and issuing the first request](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L551-L573) · [Server-side phase boundaries](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L26-L58)

## Observing two sources of error in PIE

It is possible for two clients to join the same session in sequence. During each time synchronization response, record the local sending and receiving times, the server's receiving time, and the updated offset. The first comparison involves comparing the local times of the two clients, followed by comparing the remaining time displayed by each client. In the second comparison, only the network latency is changed to observe whether the error increases with the change in the connection. During the comparison, note the rounding of the HUD to avoid mistaking the sudden jump on the screen as a network error. These are a set of recommended verification steps, and the above times are for educational purposes.

The English subtitles for Match States, Lesson 2, run through 22:10. The lecture discusses asymmetric round-trip times at 04:20, derives the estimated current server time at 11:55 and explains periodic clock synchronization at 19:31. The source link points to a pinned revision of the personal learning repository. The chapter commit is listed separately.
