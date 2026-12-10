---
title: "Coordinate Systems and DPI Scaling Pitfalls in Screen-Space Health Bars: A UE Source Code Study"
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

When developing 3D action games in Unreal Engine, projecting world-space health bars onto screen space is a standard requirement. However, during actual testing, resizing the game window or changing the system DPI scaling often causes health bars—which originally sat cleanly above a character's head—to drift noticeably. Observing the visual anomaly on screen offers a solid starting point for troubleshooting: if the positional error scales proportionally with the character's position across the screen, the primary suspect is a unit conversion mismatch between raw screen pixels and UMG layout units. Conversely, if the offset remains a constant, minor discrepancy regardless of screen position, you should first inspect the 3D world attachment offset and the UI widget's anchor settings. Keep in mind that these are diagnostic directions rather than definitive conclusions based solely on visual symptoms.



## Follow one position through three spaces

This code walkthrough references Tom Looman's ActionRoguelike course alongside commit be43c84 in Shuyang Xing's personal study repository, Learning_ActionRoguelike. Looking at the execution chain, when a RogueAICharacter takes damage, it instantiates the health bar widget and assigns itself as the widget's AttachedActor. During position updates, RogueWorldUserWidget retrieves the target Actor's world location, adds a world-space offset, and projects that point onto the screen via the owning player's ProjectWorldToScreen function. Once the raw screen coordinates are obtained, the implementation divides them by the current viewport scale before passing the resulting values to the ParentSizeBox's render translation. Regarding lifecycle management, if the target Actor becomes invalid, the widget is removed entirely. However, if the projection itself simply fails, the widget is set to collapsed while keeping its instance alive, allowing it to reappear seamlessly once projection succeeds again. It is worth noting that the current implementation does not compare the projected coordinates against the screen's rectangular bounds; therefore, a successful projection return value does not guarantee the target is actually within the visible frame. Building an off-screen edge indicator would require defining explicit out-of-bounds rules separately. [Projection, scaling and widget visibility](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/UI/RogueWorldUserWidget.cpp#L10-L37) · [Creating the bar on damage and assigning its actor](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L41-L57)

> **API location:** The pinned implementation calls the static helper `UGameplayStatics::ProjectWorldToScreen`, passing the player controller from `GetOwningPlayer()`. Projection uses that player’s view.

A quick numerical example illustrates why dividing by the viewport scale is essential. Suppose a target projects to a horizontal screen coordinate of 900 pixels while the current viewport scale is 1.5. Under this implementation, the value passed to the widget's render translation should be 900 divided by 1.5, which equals 600 widget units. Passing 900 directly without conversion introduces a horizontal drift that grows proportionally as the target moves across the screen. That said, this calculation isolates only the unit conversion step. In a live UMG hierarchy, parent container layouts, widget anchor configurations, and specific player viewport setups also dictate the final visual placement, so dividing by the scale factor alone cannot be claimed to eliminate every possible positioning error.



## Test scaling and visibility independently

To verify this behavior cleanly in a local build, two diagnostic checks are recommended. First, lock both the camera and the target's world-space coordinates in place, then run the project under two different DPI scaling settings while recording the world coordinates, raw projected screen coordinates, viewport scale, and final layout coordinates to confirm the math holds up. Second, move the target behind the camera and then bring it back into view to verify that the widget collapses properly and restores its visibility afterward. Please note that these are recommended verification steps rather than recorded test results.



## Where to follow along

For readers cross-referencing the video material, two timestamps in Tom Looman's ActionRoguelike course cover these mechanics directly: Lecture 9, Section 04 at 04:57 introduces the core screen projection setup, and Lecture 14, Section 01 at 05:08 demonstrates how to handle projection outcomes. You can follow along using the public course syllabus alongside the pinned commit be43c84 in the repository.
