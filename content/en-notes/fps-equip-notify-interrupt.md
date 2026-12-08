---
title: "When an Equip-Switch Animation Is Interrupted, Should the HUD Show the Old Gear or the New?"
subtitle: "Put input locking, the animation notify, equipment state commitment and blend-out cleanup on one timeline."
kind: "课程对读"
group: "FPSMultiplayer · 动画与装备"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Montage Notify BlendingOut Equipment Switch HUD Animation Interruption Input"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Select the next item and play the local or remote animation.", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110"}, {"label": "Animated notifications trigger equipment changes", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L131-L139"}, {"label": "Update the HUD during mixing", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203"}, {"label": "Switch between attachments and the current object", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L433-L459"}, {"label": "Stephen Ulibarri · Course Public Catalog", "url": "https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

The moment a player presses the switch input, the first-person swap animation can already be underway before the new item has actually been acquired. Across that transition window, the HUD—including reticle, counters, and icons—needs a clear update order alongside the current equipment state and which follow-up inputs remain valid, especially when another animation cuts the action short.

In the FPSMultiplayer first-person shooter course project, this chapter follows a player moving from one equipped object to another. Input initiates the transition, animation stages the hand and equipment movement, and the component must pick a concrete moment to update the current equipment so the client HUD can derive its icon and counters from what the player genuinely holds.

<span id="what-were-the-three-actions-taken-at-different-moments" aria-hidden="true"></span>
## How the Three Phases Work, and Why Interruptions Split the Outcome

A switch flow is commonly divided into start, equip notification, and blend-out. At the start, the logic selects the next slot, marks both the current object and the target object as Cycling, and picks either a first-person or third-person montage depending on local control. Once the animation notification arrives, it runs EquipWeapon by index, where the switch helper detaches the old object, updates the current pointer, and attaches the new object. At the blend-out callback, the code stops listening, returns the current object to an idle state, and refreshes the reticle, count, and icon. [Select the next item and play the local or remote animation.](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110) [Animated notifications trigger equipment changes](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L131-L139) [Update the HUD during mixing](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203) [Switch between attachments and the current object](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L433-L459)

Even though the blend-out signature provides bInterrupted, this implementation does not branch on it for recovery. Interrupting the motion before the equip notify can leave a different current pointer than interrupting it after the notify. Checking only whether the animation finished is not enough to show that the switch committed; you also need to inspect what is attached in the hand and verify the final states of both objects that were marked Cycling. [Choosing the next item and playing the local or remote animation](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110) · [Updating the HUD on blend-out](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203)

<span id="interrupt-once-before-and-after-the-notification" aria-hidden="true"></span>
## Testing Interruptions Before and After the Notify on a Slot A to Slot B Switch

Consider a hypothetical scenario where the player begins switching from slot A to slot B and another action interrupts the transition. Before the notify fires, the old object may still sit in the current pointer; once the notify fires, the attachment and component state may already have changed. When investigating, print which object the component treats as current first, then compare how the animation, reticle, and counters follow, since camera-side presentation differences alone are weak evidence of when the transition committed.

Test logs should record at least the switch request ID, old slot, new slot, whether a notify arrived, the interruption flag, and the current equipment. Interrupt once before the notify and once after the notify, then immediately attempt another switch, deciding in each case whether to cancel or keep the new equipment. That distinction clarifies which steps belong to state commitment and which only handle visual cleanup.

<span id="read-position" aria-hidden="true"></span>
## Reference Locations in the Course and Repository

The source code reference is pinned to commit eb646e5 in Shuyang Xing's learning repository. In the course captions, Chapter 06 covers the switching state in Lesson 005 at 10:18, the notify and blend-out in Lesson 007 at 08:11, and the reserve display in Lesson 008 at 08:40.
