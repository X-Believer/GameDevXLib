---
title: "What should the crosshair show when aiming, moving the reticle, and firing happen together?"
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

The player triggers a single shot when holding the aim, then moves the crosshair towards the opponent. If both events are marked with "final crosshair size" to the material, the last event will overwrite the previous two, causing a sudden transition in the gameplay.

## Each event contributes only a portion of the change

Monitor the combat components of the currently controlled character in the UI. The shooting factor decreases over time to zero, while the aiming factor follows the corresponding configuration value based on the boolean state. The target factor also interpolates between hitting the player and normal states. Each factor can have a different rate of decrease. The rounded scaling is the sum of these three factors, and the shape cutting thickness is the sum of only the shooting and aiming factors. Finally, the dynamic material parameters are updated once per frame. [Independent interpolation of each visual factor and summation](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84) [Listen for relevant events based on the current character](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L86-L108)

If acquiring a character as a target never changes reticle thickness, inspect the combination formula to see whether that feedback contributes to thickness at all. Increasing the aiming interpolation speed cannot create a missing contribution. The UI also starts the image at zero opacity while it waits for a usable state. A missing reticle and a visible reticle with the wrong animation amplitude need different checks. [Initial reticle visibility and state](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L24-L56) · [Interpolating and summing individual visual factors](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84)

## Extract four comparable videos

Record the actions sequentially: normal movement, aiming only, shooting while aiming, maintaining aim and moving towards the opponent. Print each factor along with the final material parameters. If a single change is correct but the overall effect is too extreme, review the range of values for the combination and materials. If the final value is reasonable but there is no visual change, check whether the dynamic material instances held by the controls still correspond to the current equipment.

## read position

Chapter 05 covers crosshair parameters in Lesson 009 at 07:38, aiming state in Lesson 010 at 08:25 and target state in Lesson 011 at 08:45. The source is pinned to eb646e5 in Shuyang Xing's learning repository.
