---
title: "The character turns on time. Why does the animation still look weightless?"
subtitle: "David Rosen uses Overgrowth to explain how physics-driven movement, gait cycles, landing springs, and IK work together."
year: "2014"
kind: "GDC 精读"
group: "GDC 2014"
categories: ["gdc","design"]
speakers: ["David Rosen"]
keywords: ["Overgrowth","procedural animation","gait phase","landing compression","inverse kinematics","IK"]
status: "讲义精读"
sources: [{"label":"GDC Vault · Session and speaker","url":"https://www.gdcvault.com/play/1020583/animation-bootcamp-an-indie"},{"label":"Official GDC recording","url":"https://www.youtube.com/watch?v=LNidsMesxSE"},{"label":"David Rosen · Original slides","url":"https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf"}]
related: ["gdc-2014","gdc-2015-foddy-physics","gdc-2016-rain-world-grips"]
---

You press the opposite direction and the character responds, yet the foot slides on in the old direction and the torso stays rigid. Three things have to happen at different times: movement must respond to input, a foot has to take the character's weight, and the body has to communicate the change in acceleration. David Rosen of Wolfire Games breaks down those jobs using *Overgrowth* at GDC 2014. This archive follows the original slides, with the official recording available for the animated examples. [GDC session](https://www.gdcvault.com/play/1020583/animation-bootcamp-an-indie) · [Original slides](https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf)

## Follow the velocity, then place the feet

Rosen starts with simplified movement and collision, turns the character toward its velocity, and tilts the body around its center of mass in response to acceleration. Even an idle pose then reads differently when starting and braking. The gait comes later. Passing and reaching poses form a cycle, and cycles at different speeds blend in sync. If the left foot is planted in the walk cycle and airborne in the run, bringing up the run weight pulls a load-bearing foot into the air. Mark the moments of ground contact in both cycles before tuning the blend speed. [Slides 8–16](https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf#page=8)

## The body keeps moving after contact

A collision can zero the downward velocity in one frame. The player still needs to see the knees compress and recover. The slides compare a linear standing-to-crouching transition with a spring and then apply the crouch response to a landing. An authored pose gives the compression a readable shape. The runtime decides when and how strongly it happens. Foot IK refines contact, while gaze and secondary physics can correct other parts of the pose. The talk also explores handoffs between animated and simulated ragdolls and spring-driven details such as first-person recoil. [Slides 17–31](https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf#page=17) · [Slides 32–45](https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf#page=32)

## Record the same turn three times in UE

Build a short runway with a slope and a capsule-driven character. Keep movement parameters fixed and record the same scripted turn with gait blending alone, with added acceleration tilt, and with foot locking and pelvis compensation. Capture a ground-level side view and the actual gameplay camera. Compare the frames before velocity reverses, the distance a planted foot drifts, and whether the foot swings toward the new direction once it lifts. If the movement responds and the feet still slip, start with gait phase and lock release. Slowing the response to mask the slip makes those two problems harder to tune independently.
