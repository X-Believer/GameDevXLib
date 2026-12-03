---
title: "A player remapped Interact to a shoulder button. Why does the tutorial still say “Press E”?"
subtitle: "Tracking how remapping is transmitted to teaching hints, vehicle operations, and conflict handling."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 107 Remap - Input Binding, Key Mapping, Key Icon Tutorial"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 107", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input"}]
---

In the camp, the "interaction" is changed to the right shoulder of the controller. When entering the cabin, the message "Press E to board" appears. The game actually responds to the new button, but during times when players need guidance, the prompts still derive from a fixed set of words.

## Tracing an action name to its button icon

XAG 107 outlines the impacts of remapping in operation tips, tutorials, and controller diagrams, and proposes alternatives for inputs that require long presses, continuous presses, or simultaneous presses. Completing the configuration interface is just the first step; every interface that processes input information needs to know the current actions, devices, and bindings. It is also worth checking whether numerical directional keys can be used to complete menu operations.

## Make the vehicle cover have clear boundaries

The mini-prototypes on this site offer two modes of operation: walking and rowing. When boarding the boat, the system first checks the "interaction" status in the walking mode. After boarding, the button bar changes to represent the "rowing" status on the boat. If a new shoulder button originally belonged to another similar action in the same state, players can choose to swap or cancel it, and the changes that will occur are displayed before submission. When different states allow reuse of the same physical key, it is not advisable to clear the actions on the boat simply based on the key code.

## Return to the teaching test once

Use the new save file to read the default prompt. After changing the key, return to the old training area. Then, when the prompt is still displayed, switch back to the keyboard. Check whether the actual response, icons, and operation diagrams are consistent. Also, select another action that requires long pressing. Try canceling it once after opening the toggle option; if it can only be activated but no way to deactivate it, the accessibility input still lacks the latter part.
