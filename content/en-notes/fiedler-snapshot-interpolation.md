---
sourceAuthors: ["Glenn Fiedler"]
title: "Why Do Remote Characters Intentionally Display Past Positions?"
subtitle: "Using Glenn Fiedler's rigid body snapshot experiments to unravel jitter, interpolation errors, and input latency."
kind: "文章精读"
group: "Glenn Fiedler"
categories: ["authors", "engine"]
keywords: "Snapshot interpolation, jitter Hermite slerp, network, latency"
status: "原文精读"
related: ["gas-5", "gdc-2015"]
sources: [{"label": "Gaffer On Games · Snapshot Interpolation", "url": "https://gafferongames.com/post/snapshot_interpolation/"}]
---

In a networked match, the local player expects their character to move the instant they press a movement key, whereas an observer on another machine can only reconstruct that character from incoming network snapshots. Switching to the remote receiver's perspective and tracking three evenly spaced server updates reveals why the same character can remain frozen in one pose for noticeably different durations on screen.

<span id="why-does-high-frequency-transmission-still-experience-pauses" aria-hidden="true"></span>

## Why Evenly Spaced Updates Still Stutter on Screen

Suppose a server sends a state snapshot strictly every 100 ms, while the client receives those three packets at 30 ms, 158 ms, and 213 ms due to network jitter. In this educational time series, if the client updates the screen the moment each packet arrives, the first pose stays on screen for 128 ms while the second holds for only 55 ms—meaning the server's uniform rhythm has already been distorted by the time it reaches the client.

Because packets can arrive late while the local rendering loop still has to output a frame on schedule, the client maintains a playback clock deliberately shifted slightly behind server time, reconstructing screen positions between two known server samples. Fiedler demonstrated this progression using a large set of moving cubes, comparing immediate display upon arrival, lowering the send rate, linear interpolation after buffering, velocity-aware Hermite position interpolation, and extrapolation under real packet loss conditions. [Separable Playback Demonstration](https://gafferongames.com/post/snapshot_interpolation/)

<span id="the-cost-of-an-algorithm-can-be-seen-from-a-single-circular-motion" aria-hidden="true"></span>

## Seeing the Cost of Interpolation in a Simple Circular Motion

Zooming in on a pendant orbiting a character makes the trade-offs between interpolation methods easy to spot. Even though both snapshots place the pendant squarely on the circle, linear interpolation travels along the straight chord connecting the two endpoints, pulling the pendant noticeably closer to the center during intermediate frames.

There are two straightforward ways to keep the trajectory closer to the arc: increase the server's send rate to shorten the chord, or include endpoint velocities in each snapshot to give the interpolator two tangents, trading larger snapshot payloads for better curve fidelity. In the rigid-body demonstration, the author used Hermite interpolation for position and spherical interpolation for rotation, which proved sufficient under the demo conditions. [Linear Interpolation and Hermite Interpolation](https://gafferongames.com/post/snapshot_interpolation/)

<span id="when-is-it-worth-purchasing-smoothness" aria-hidden="true"></span>

## When Smoothness Is Worth Buying—and Where It Breaks Down

Visual smoothness comes at the direct price of display latency. At the original experiment's rate of 10 packets per second, losing two consecutive packets opens an interval of roughly 300 ms between two successfully received samples; the 350 ms buffer demonstrated by the author covers that gap while leaving extra headroom for jitter.

Keeping the boundary of this mechanism clear is essential: a 350 ms buffer governs the playback of a remote entity's past state, and applying that same delay directly to local firing inputs would ruin game feel. Extrapolation can shorten the wait instead of buffering so far behind, yet when a collision occurs, the tangential velocity from the previous frame usually fails to predict the physical constraints of the next frame. [Handling Real World Conditions](https://gafferongames.com/post/snapshot_interpolation/)

<span id="how-to-verify-in-ue" aria-hidden="true"></span>

## Setting Up a Controlled Verification Exercise in Unreal Engine

To measure these trade-offs firsthand in Unreal Engine, you can set up a verification exercise using a single object dedicated to remote visual representation and guide it through three path segments: uniform motion, turning, and collision. Fix the server's send frequency first, then vary the client's buffer length and interpolation method independently.

For each test configuration, log three metrics side by side in the same table: the number of frames where the buffer runs dry, the time offset between the rendered pose and the server's authoritative position, and the bandwidth cost in bytes per second. Placing latency and bandwidth next to smoothness prevents a 200 ms increase in wait time from being misreported as an across-the-board improvement; just as in GAS Question 5, you should also set up a separate timer to measure the path from a local button press to the first frame of feedback rather than conflating local responsiveness with remote interpolation.
