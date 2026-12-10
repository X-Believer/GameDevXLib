---
title: "How Does a Single Joystick in Sea of Thieves Both Walk a Pirate and Look Down at a Sunken Ship?"
subtitle: "A rare modification to the single joystick camera in Rare reveals an issue that is often overlooked: after remapping character movements, which environmental actions are still accessible?"
kind: "行业报道"
group: "Rare · 无障碍版本记录"
year: "2020"
categories: ["industry", "design"]
sourceAuthors: ["Rare"]
keywords: "Sea of Thieves: Rare, Accessible, Single Joystick, Camera Control Mapping, Hold-to-Switch, Diving, Wreck Discovery"
status: "官方更新日志及选项说明专题研读 · 2.0.18 单摇杆相机"
sources: [{"label": "Rare · 2.0.18 Update Notes, Single Stick Camera Accessibility", "url": "https://www.seaofthieves.com/release-notes/2.0.18"}, {"label": "Rare · Official Accessibility Features Overview, Single Joystick Operations", "url": "https://www.seaofthieves.com/accessibility"}]
---

In standard dual-joystick controller layouts, character movement and camera observation are typically split across two separate sticks; once a player is limited to a single joystick, these two parallel dimensions must share the same physical input channel.

<span id="which-direction-is-the-joystick-now-directing" aria-hidden="true"></span>

## How Does One Joystick Switch Between Movement and Observation?

In the 2.0.18 update for *Sea of Thieves*, the developers introduced an explicit mode switch for single-joystick players so that the hardware clearly knows which system is receiving input at any given moment. By default, pressing the left trigger transfers input from movement to camera control, causing the character to stop in place while the player looks around. Because one-handed play places strict physical constraints on simultaneous inputs, this trigger can be rebound, and its activation behavior can be configured as a hold, a toggle switch, or disabled entirely. For an interaction that must be executed with a single hand, determining whether the player is forced to hold down a secondary button while operating the stick is a critical requirement. [Official Updates for Single Stick Camera Accessibility](https://www.seaofthieves.com/release-notes/2.0.18)

<span id="it-is-still-necessary-to-verify-whether-one-can-enter-the-sunken-ship-even-after-turning-around-on-the-deck" aria-hidden="true"></span>

## If You Can Turn Around on Deck, Why Still Verify Diving into a Sunken Ship?

Adjusting the camera is never an isolated action; its ultimate purpose is to serve subsequent spatial navigation. In the same official notes, Rare specifically points out that players can turn off Auto-Float and Auto-Centre Camera so they can swim down into sunken shipwrecks. [Explanation of the sunken ship in the update notes](https://www.seaofthieves.com/release-notes/2.0.18)

When evaluating control updates like this, it is far more valuable to verify whether the complete sequence of gameplay actions remains functional than to simply check off that a new toggle has appeared in the settings menu.

<span id="walk-from-the-shore-to-the-target-object-and-record-all-the-keys-that-need-to-be-pressed-along-the-way" aria-hidden="true"></span>

## How Can a Short Prototype Route Capture Input Friction?

To catch these subtle control conflicts early, you can set up a short test journey inside a prototype: walk from the shore to the dock, look down to locate the rope ladder, enter the water, find the sunken ship's entrance below, and then return the way you came. Run through this entire route twice—once using the hold behavior and once using the toggle switch—recording every segment that demands two continuous inputs at the same time, as well as every moment where the joystick's active function abruptly changes. Give players the freedom to customize their button layout while always preserving a clear path to revert to the original control scheme. Furthermore, Rare's options page explicitly outlines the limitations of single-joystick controls during certain tasks, providing boundary conditions that can be directly translated into structured test data. [Official Operation Options Explanation](https://www.seaofthieves.com/accessibility)
