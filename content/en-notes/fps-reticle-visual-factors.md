---
title: "Arbitrating Crosshair Feedback When Aiming, Moving, and Shooting Overlap"
subtitle: "Interpolate the short-lived impact, sustained aiming state and target highlight separately, then combine them into dynamic material parameters."
kind: "课程对读"
group: "FPSMultiplayer · HUD 表现"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Sighting Material Parameters FInterpTo Dynamic Feedback UMG State Combination"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Initial Display and Status of the Target", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L24-L56"}, {"label": "Independent interpolation of each visual factor and summation", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84"}, {"label": "Listen for relevant events based on the current character", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L86-L108"}, {"label": "Stephen Ulibarri · Course Public Catalog", "url": "https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

Picture a familiar combat sequence: a player holds aim, fires a single shot, and then moves the crosshair onto an opponent. If each of those events writes a "final crosshair size" straight to the material, whichever event arrives last overwrites the earlier ones, producing an abrupt jump on screen. Letting each source contribute only its own share of change—and combining them in one place—prevents that collision.

<span id="each-event-contributes-only-a-portion-of-the-change" aria-hidden="true"></span>
## Combine Factor Contributions and Update Material Once per Frame

On the UI side, the interface monitors the combat component of whichever character is currently controlled, advancing each source of feedback as its own factor. The shooting factor decays toward zero over time, the aiming factor tracks its configured target according to a boolean state, and the target factor interpolates between hitting a player and a normal state, each at its own rate. [Listen for relevant events based on the current character](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L86-L108)

When building material parameters, not every visual property pulls in all three factors. Rounded scaling sums all three factors, whereas shape cutting thickness sums only the shooting and aiming factors, with the resulting dynamic material parameters written once per frame. [Independent interpolation of each visual factor and summation](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84)


## Check Formula Membership First and Separate Diagnostic Paths

In a hypothetical case where acquiring a character target never changes reticle thickness, it is worth checking the combination formula first to see whether target feedback participates in thickness at all; turning up aiming interpolation speed cannot create a contribution that is not there. [Interpolating and summing individual visual factors](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84)

The UI also initializes image opacity to zero while waiting for a usable state. Because of that, a completely missing reticle and a visible reticle with the wrong animation amplitude call for separate diagnostic paths rather than the same check. [Initial reticle visibility and state](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L24-L56)

<span id="extract-four-comparable-videos" aria-hidden="true"></span>
## Isolate Four Comparable Recordings and Source Anchors

To inspect how overlapping actions behave, record four comparable clips in sequence: normal movement, aiming only, shooting while aiming, and holding aim while moving toward the opponent, printing each factor alongside the final material parameters.

If an individual factor changes properly but the overall effect is too extreme, review the combination logic and the material value ranges first. Conversely, if the final numbers look sensible yet nothing changes visually, verify that the dynamic material instances held by the controls still match the currently equipped gear.

<span id="read-position" aria-hidden="true"></span>
## Lesson Timestamps and Pinned Source Commit

For cross-checking the walkthrough and implementation, the lesson captions map to Lesson 009 at 07:38 for crosshair parameters in Chapter 05, Lesson 010 at 08:25 for aiming state, and Lesson 011 at 08:45 for target state.

The reference source is pinned to commit eb646e5 in Shuyang Xing's learning repository, giving a fixed baseline alongside those timestamps and the four test recordings.
