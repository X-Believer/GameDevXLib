---
title: "How Hard Should the Camera Shake When Two Light Hits Land Back-to-Back?"
subtitle: "Squirrel Eiserloh uses nonlinear curves, continuous noise, and framing constraints to design shake, tracking, and dynamic split-screen."
year: "2016"
kind: "GDC 精读"
group: "GDC 2016"
categories: ["gdc","design"]
speakers: ["Squirrel Eiserloh"]
keywords: ["camera shake","Perlin noise","framing","exponential smoothing","dynamic split-screen","Voronoi"]
status: "讲义精读"
sources: [{"label":"GDC Vault · Session and speaker","url":"https://www.gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing"},{"label":"Official GDC recording","url":"https://www.youtube.com/watch?v=tu-Qe66AvtY"},{"label":"Squirrel Eiserloh · Original slides","url":"https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf"}]
related: ["gdc-2014-camera-mistakes","gdc-2015-foddy-physics"]
---

A light attack lands, and a second one follows before the player has even recovered. You want the camera to register that the situation is escalating, yet the next attacker still needs to stay readable. Simply replaying an identical shake animation for the second blow can feel like restarting the first one from scratch, flattening the sense of mounting danger while obscuring spatial cues. At GDC 2016, Squirrel Eiserloh broke this problem down into separate design choices: how intensity responds to events, how the camera moves through space, and how multiple targets share the frame. This archive follows the original presentation slides. [GDC session](https://www.gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing) · [Original slides](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf)

<span id="accumulate-hits-and-shape-the-amplitude-separately" aria-hidden="true"></span>

## Accumulate Hits in Trauma and Shape Amplitude Separately

Rather than adding camera offsets directly, the slides store hit stress in a `trauma` value clamped between zero and one. Incoming events add to `trauma`, elapsed time drains it linearly, and a square or cube function maps that internal state to actual shake intensity.

Consider a light hit that adds `0.3` to `trauma`. If a second light hit arrives immediately with no time to decay in between, `trauma` climbs to `0.6`. Passing those values through a squared response curve yields a peak intensity of `0.09` for the initial hit and `0.36` for the pair, creating a clear step up in impact without making single light hits overly jarring.

The path the camera takes matters just as much as the amplitude. Drawing independent random samples on every frame can snap the camera abruptly from one direction to another. Sampling continuous noise over time lets you tune oscillation frequency and angular limits independently. If your game relies on a replay system that must reproduce the exact same shake, you also need to lock down a consistent time base and noise seed. [Slides 11–19](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=11)

<span id="let-the-camera-respond-differently-to-jumping-and-landing" aria-hidden="true"></span>

## Separate Vertical Tracking and Multi-Target Framing

Camera tracking does not have to treat every axis or direction equally. Asymmetric tracking allows you to assign different follow weights to horizontal and vertical motion, or even split upward and downward movement. Picture a side-scrolling character jumping repeatedly: if the camera tracks upward at a fixed, aggressive rate, the landing platforms keep dipping below the bottom edge of the screen, forcing the player to spend attention hunting for safe ground. A framing constraint can reserve visual breathing room beneath the character first, while the tracking rate adapts to the direction of travel.

Dynamic split-screen starts from a similar question about visibility. Keep a single shared view as long as both players fit comfortably inside it. Once they separate beyond that threshold, render distinct views for each player and use a Voronoi partition to place the dividing seam. To prevent the camera from snapping back and forth when players hover right on the boundary, Eiserloh blends the transition across an inner and outer distance so the split has room to breathe. [Slides 20–27](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=20) · [Slides 37–44](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=37)

<span id="test-readability-with-a-scripted-sequence" aria-hidden="true"></span>

## Validate Readability With a Scripted Hit Sequence

Before shipping your camera tuning, record a controlled test sequence in your prototype containing one light hit, two light hits in quick succession, and one heavy hit. Keep the point of contact, sound effects, and character hit reactions fixed across runs. Using the exact same noise seed, compare linear and squared response curves while measuring three numbers: peak amplitude, the time it takes the shake to settle, and the largest displacement of the target from the reticle.

Next, put testers in front of the sequence and ask them to call out the direction of the incoming attack as quickly as possible. If a heavier curve looks better in isolation but slows down that directional judgment, try lowering the angular cap first so you keep the contrast between light and heavy hits without throwing the target too far off-center. Finally, when building a tracking prototype that needs to hold up across variable frame rates, express the per-frame interpolation weight as `1 - exp(-rate * dt)` and compare follow lag over identical elapsed durations at different frame rates.
