---
title: "Why Does the Tutorial Still Say \"Press E\" After Remapping Interact to a Shoulder Button?"
subtitle: "Tracking how remapping is transmitted to teaching hints, vehicle operations, and conflict handling."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 107 Remap - Input Binding, Key Mapping, Key Icon Tutorial"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 107", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input"}]
---

Imagine remapping "Interact" to the controller's right shoulder button while at camp, only to walk into the cabin and see "Press E to board" pop up on screen. The game actually responds to the new shoulder binding when pressed, yet at the exact moment the player relies on guidance most, the UI prompt is still pulling text from a fixed, static diagram.

<span id="tracing-an-action-name-to-its-button-icon" aria-hidden="true"></span>

## Making Every Input-Consuming Interface Aware of Active Bindings

Finishing the key-binding screen in the settings menu is only the first step of input remapping. Every interface in the game that consumes or displays input information needs to dynamically resolve the current action, active device, and bound control rather than falling back on hardcoded strings or static graphics.

In line with this requirement, XAG 107 outlines the downstream impacts of remapping across operation tips, tutorials, and controller diagrams. Beyond updating visual prompts, the guideline also proposes providing alternatives for inputs that require long presses, continuous presses, or simultaneous presses. While auditing menu navigation, it is also worth checking separately whether directional keys (such as a D-pad) can complete menu operations on their own.

<span id="make-the-vehicle-cover-have-clear-boundaries" aria-hidden="true"></span>

## Defining Clear State Boundaries for Vehicle and On-Foot Overrides

When a game switches between on-foot movement and vehicle controls, prompt lookups and conflict resolution need strict state boundaries. In the mini-prototype on this site, input handling is split into two distinct modes of operation: walking and rowing. Before boarding a boat, the prompt queries the "interaction" binding within the walking state; once the player boards, the button bar shifts context to read the "rowing" action from the boat state instead.

Those same boundaries should govern how binding conflicts are resolved. If a newly assigned shoulder button already belongs to another action within the same state, the UI can let players choose to swap or cancel the change while previewing the exact updates before submission. However, when different states are designed to reuse the same physical key, the system should not clear the bound actions on the boat simply because the underlying physical key code matches.

<span id="return-to-the-teaching-test-once" aria-hidden="true"></span>

## Running an End-to-End Prompt and Toggle Regression Check in the Tutorial

Before shipping remapping support, returning to an early training area provides a practical way to verify the entire pipeline. Start with a fresh save file to read the default prompt, remap the key, and return to the old training area; then, while the prompt is still displayed on screen, switch back to the keyboard and verify that the actual input response, on-screen icons, and operation diagrams all stay consistent.

Once dynamic icon switching holds up, select an action that normally requires a long press to test input accessibility alternatives. Enable the toggle option, trigger the action, and immediately try canceling it once—if an action can be activated via toggle without a clear path to deactivate it, the accessibility implementation is still missing its second half.
