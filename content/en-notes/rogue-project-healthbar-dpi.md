---
title: "Why does a projected health bar line up at just one window size?"
subtitle: "A world point, projected screen pixels and DPI-scaled widget coordinates are three different quantities."
kind: "课程对读"
group: "ActionRoguelike · 世界空间提示"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE HUD ProjectWorldToScreen viewport scale DPI health bar AttachedActor SizeBox"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Projection, scaling and widget visibility", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/UI/RogueWorldUserWidget.cpp#L10-L37"}, {"label": "Creating the bar on damage and assigning its actor", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L41-L57"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

After a resolution change the health bar drifts farther from its actor as the actor moves across the screen. An error proportional to screen position suggests incompatible units. A nearly constant offset instead suggests the attachment point or widget anchors.

## Follow one position through three spaces

The damaged AI creates a health bar and assigns itself as `AttachedActor`. The widget adds its world-space offset to the actor position, then projects the result using the owning player's view. It divides the screen coordinate by the viewport scale before applying a render translation to the SizeBox. An invalid target removes the widget. A failed projection hides it while keeping it available for a later successful projection. [Projection, scaling and widget visibility](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/UI/RogueWorldUserWidget.cpp#L10-L37) · [Creating the bar on damage and assigning its actor](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L41-L57)

A projected x of 900 pixels at scale 1.5 gives a translation of 600 widget units in this implementation. Passing 900 directly makes the error grow as the actor moves horizontally. This calculation isolates the unit conversion. The widget's parent layout, anchors and player viewport still affect the final position.

## Test scaling and visibility independently

Fix the camera and world point, then log the world position, screen projection, viewport scale and layout coordinate at two DPI scales. Next move the actor behind the camera and back to check hiding and recovery. The code uses projection success without an additional screen-rectangle test. An off-screen edge indicator would need its own out-of-bounds rule.

## Where to follow along

Lecture 9, lesson 4 covers screen projection at 04:57. Lecture 14, lesson 1 handles the projection result at 05:08. The source links point to Shuyang Xing’s learning commit `be43c84`.
