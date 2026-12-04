---
sourceAuthors: ["Glenn Fiedler"]
title: "Why deliberately show a remote character where it used to be?"
subtitle: "Using Glenn Fiedler's rigid body snapshot experiments to unravel jitter, interpolation errors, and input latency."
kind: "文章精读"
group: "Glenn Fiedler"
categories: ["authors", "engine"]
keywords: "Snapshot interpolation, jitter Hermite slerp, network, latency"
status: "原文精读"
related: ["gas-5", "gdc-2015"]
sources: [{"label": "Gaffer On Games · Snapshot Interpolation", "url": "https://gafferongames.com/post/snapshot_interpolation/"}]
---

Picture two views of the same online match. Local movement should respond when you press a key, while the remote character's visible motion must be reconstructed from arriving positions. This reading follows that remote path from a regular server update to the position drawn on this frame.

Picture two views of the same online match. Local movement should respond when you press a key, while the remote character's visible motion must be reconstructed from arriving positions. This reading follows that remote path from a regular server update to the position drawn on this frame.

## Why does high-frequency transmission still experience pauses?

The server sends a status update every 100 milliseconds, while the client receives three packets at 30, 158, and 213 milliseconds respectively. This is an educational example of time series. The screen updates based on the arrival times: the first posture hold lasts 128 milliseconds, and the second only lasts 55 milliseconds; the uniform rhythm from the server has been distorted at the client end. It is possible to maintain a slightly later playback clock locally, and reconstruct the screen position between two known server samples.

Fiedler demonstrated this issue using a large number of motion cubes. He compared each method one by one: immediate display upon reception, reducing the transmission frequency, linear interpolation after caching, Hermite position interpolation with velocity, and extrapolation under real packet loss conditions. The data packets can arrive late, but the rendering loop still needs to produce images on time. [Separable Playback Demonstration](https://gafferongames.com/post/snapshot_interpolation/)

## The cost of an algorithm can be seen from a single circular motion

Imagine a pendant rotating around a character. In both frames, it falls along a circle, but linear interpolation follows the chord between the two endpoints, causing the pendant to temporarily approach the center of the circle. Increasing the transmission frequency can shorten the chord; adjusting the endpoint velocity provides the interpolator with two additional tangents, resulting in better curve quality at higher snapshots. In this rigid body case, the author uses Hermite to handle the position and spherical interpolation for rotation, which is sufficient under demonstration conditions. [Linear Interpolation and Hermite Interpolation](https://gafferongames.com/post/snapshot_interpolation/)

## When is it worth purchasing smoothness?

The original experiment's 10 packets per second means that after losing two packets in a row, two successful samples may be separated by approximately 300 milliseconds. The 350 milliseconds buffer demonstrated by the authors also leaves room for jitter. Applying this number directly to the local firing input will alter the player's sense of game feel; it measures the display of the receiver's past state. Extrapolation can shorten wait times, but when collisions occur, the tangential velocity of the previous frame often cannot accurately predict the constraints of the next frame. [Handling Real World Conditions](https://gafferongames.com/post/snapshot_interpolation/)

## How to verify in UE

Select only one object for remote rendering, and create three paths: uniform motion, turning, and collision. First, fix the transmission frequency, then adjust the buffer length and interpolation method separately. For each group, record the number of frames when the buffer is exhausted, the time difference between the image and the authoritative position, and the number of bytes per second. These metrics should be placed on the same table; otherwise, a slight improvement in smoothness achieved by waiting 200 ms may be falsely reported as a significant improvement. Compare this with Question 5 of GAS: the timer for feedback from local button presses to the first frame should be designed separately. This is an exercise awaiting verification.
