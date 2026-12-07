---
title: "How hard should the camera shake when two light hits land together?"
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

A light attack lands and another follows before the player has recovered. You want the escalation to register while the next attacker is still readable. Replaying an identical shake for the second hit can feel like starting the first one over. At GDC 2016, Eiserloh treats the response curve, the camera's motion, and the framing of multiple targets as separate design choices. This archive follows the original presentation slides. [GDC session](https://www.gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing) · [Original slides](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf)

## Accumulate hits and shape the amplitude separately

The slides keep a `trauma` value between zero and one. Events add to it, time drains it linearly, and a square or cube maps it to shake intensity. With an increment of 0.3 and no decay between hits, squaring gives a peak of 0.09 for the first hit and 0.36 for the pair. The path matters as much as the amplitude. Independent random samples can snap the camera between directions. Sampling continuous noise over time gives you control over frequency and angular limits. A replay also needs a consistent time base and seed if the shake must be reproducible. [Slides 11–19](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=11)

## Let the camera respond differently to jumping and landing

Asymmetric tracking can use different follow weights for horizontal and vertical motion, or even for upward and downward movement. A side-scrolling character that jumps repeatedly can pull the camera upward until the landing platforms keep crossing the bottom of the frame. A framing constraint can reserve room below the character, and the tracking rate can adapt to the direction of travel. Split-screen starts from a similar question about visibility. Keep one view while it fits both players. When they separate, render distinct views and use a Voronoi partition to place the seam. Eiserloh blends across an inner and outer distance so the transition has room to breathe when players hover near the split. [Slides 20–27](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=20) · [Slides 37–44](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=37)

## Test readability with a scripted sequence

Record one light hit, two in quick succession, and a heavy hit. Keep the point of contact, sound, and character animation fixed. Use the same noise seed to compare linear and squared responses, and measure the peak, the time it takes to settle, and the largest displacement of the target from the reticle. Then ask testers to identify the direction of the next attack. If the new effect looks better but slows that judgment, try lowering the angle cap while retaining the difference between light and heavy hits. For a tracking prototype, use a per-frame weight of `1 - exp(-rate * dt)` and compare follow lag over the same elapsed time at different frame rates.
