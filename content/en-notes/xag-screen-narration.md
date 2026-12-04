---
title: "Focus moved to the next item. Why is the screen reader still announcing the old price?"
subtitle: "Navigate a shop by sound to test announcements that follow focus, control states and which decorative icons can be skipped."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 106 Screen Reading Status Voice Queue Store Focus"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 106", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-106-screen-narration"}]
---

Press Down three times in the shop. Focus has reached a potion, but narration is still announcing the first tool’s durability. Before confirming a purchase, the player needs to hear what is currently selected. Move to the potion and listen for the previous announcement to stop, then for the new item’s name and available action.

## Controls need to have their names, roles, and current values specified.

XAG 106 describes the composition of control readings, including the name, type, current value, and necessary position indices and operations. When the focus changes, the content of the previous focus should be stopped, and the new item should be read aloud; decorative patterns can be omitted. The priority of price, purchase status, and rarity icons on the same card varies, and the order of adding items to the interface tree should not directly determine the reading order.

## How stores can handle two voices

In this example of this archive, the exploration voice follows the currently selected item; the transaction result is triggered by an independent event. When scrolling continuously, the exploration voice is replaced to display the latest product names quickly. After actually pressing to purchase, a response indicating success, failure, or changes in inventory is required. If scrolling continues, the entire queue will be cleared unconditionally, and the purchase result may also be lost. During design, it's important to specify which messages can expire and which need to be reread at the appropriate time.

## Reverse Check State from What Was Heard

Cover the screen, ask a companion to proceed to the third step, check the price, attempt an overpurchase, and then find a way back. Note the moment you first heard the name of the current product, and whether the reason for failure can be reclaimed before leaving the store. Switch between the sorting menu on and off, and ensure that the reading function can distinguish between "I have already opened" and "I need to press again".
