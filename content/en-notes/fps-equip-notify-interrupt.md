---
title: "If an equipment swap animation is interrupted, which item should the HUD show?"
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

When the switch button is pressed, the first-person animation has already begun, but the new equipment may not have been obtained yet. During this interval, the order of screen icons, current equipment, and acceptable inputs needs to be clearly updated, especially when another animation interrupts the current action.

This chapter of the first-person shooter course examines a player moving from one equipped object to another. Input starts the transition. An animation presents the hand and equipment movement. The component needs a precise moment to record which object is current. The HUD can then derive its icon and counters from the equipment the player really has.

## What were the three actions taken at different moments?

At the beginning, select the next slot and mark both the current object and the target object as Cycling. Then, based on local control conditions, choose either the first or third-person montage. When the animation notification arrives, execute EquipWeapon according to the index. The actual switching function will remove the old object, update the current pointer, and attach the new object. When the mixing callback is completed, the code stops listening, returns the current object to an idle state, and refreshes the scope, count, and icon. [Select the next item and play the local or remote animation.](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110) [Animated notifications trigger equipment changes](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L131-L139) [Update the HUD during mixing](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203) [Switch between attachments and the current object](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L433-L459)

The blend-out function receives bInterrupted, but this implementation does not use it to select a recovery branch. An interruption before the equip notify can leave a different current pointer from an interruption afterward. Inspect both what the character is holding and the final states of the two objects previously marked Cycling. Finishing the animation alone cannot establish that the equipment change was committed. [Choosing the next item and playing the local or remote animation](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110) · [Updating the HUD on blend-out](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203)

Suppose the player starts switching from slot A to slot B and another action interrupts the transition. If the notify has not fired, the old object may still be current. If it has, the attachment and component state may already have changed. Log the component’s current equipment first, then compare animation, reticle and counter state. A difference in what the camera presents is weak evidence about when the transition committed.

## Interrupt once before and after the notification

The test records should include at least the switch request number, the old slot, the new slot, whether a notification was received, the interruption flag, and the current equipment. Interrupt before the notification and then after the notification; then attempt to switch again immediately. Determine in both cases whether to cancel or keep the new equipment, so as to decide which steps should be handled by the state submission, and which only involve finalizing the visuals.

## read position

Chapter 06 covers the switching state in Lesson 005 at 10:18, the notify and blend-out in Lesson 007 at 08:11 and the reserve display in Lesson 008 at 08:40. The source is pinned to eb646e5 in Shuyang Xing's learning repository.
