---
title: "Focus Has Jumped to the Next Gear—Why Is Narration Still Reading the Old Price?"
subtitle: "Navigate a shop by sound to test announcements that follow focus, control states and which decorative icons can be skipped."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 106 Screen Reading Status Voice Queue Store Focus"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 106", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-106-screen-narration"}]
---

Imagine pressing the Down key three times inside an in-game shop: the visual focus has already landed on a potion, yet the headset is still calmly announcing the durability of the very first tool. For players relying on screen narration, knowing exactly which item is currently selected before confirming a purchase is non-negotiable. To diagnose this disconnect, move the menu focus directly to the potion, listen closely to verify whether the previous announcement stops immediately, and check if the new focus reads out the potion's name along with its available actions.

<span id="controls-need-to-have-their-names-roles-and-current-values-specified" aria-hidden="true"></span>

## Structuring Control States and Card Reading Order

For screen narration to convey UI states accurately, controls must expose structured metadata. Following the composition outlined in XAG 106, a control's spoken output should include its name, type, and current value, supplemented by position indices and available operations where necessary. The moment focus shifts, the system must halt any ongoing speech from the previous focus and announce the newly selected item, while purely decorative patterns can be safely omitted.

Item cards in a shop introduce an extra layer of complexity. A single card typically packs together price tags, purchase statuses, and rarity icons, each carrying a different level of importance to the player. Relying directly on the order in which nodes were added to the interface tree to dictate the reading sequence is a common pitfall—doing so risks burying critical pricing and availability details behind secondary visual indicators.

<span id="how-stores-can-handle-two-voices" aria-hidden="true"></span>

## Separating Exploration Speech from Transaction Events

To handle rapid browsing alongside critical actions, the example in this archive splits audio feedback into two distinct paths: exploration speech tracks the currently selected item, whereas transaction results are triggered by independent events. When a player scrolls continuously through a catalog, incoming exploration announcements should replace previous ones so the latest item name surfaces without delay.

Once the player actually presses the purchase button, however, the system must reliably report success, failure, or inventory updates. If the audio queue is cleared unconditionally whenever scrolling resumes, a newly triggered transaction outcome can easily get swallowed. When designing queue rules, developers need to explicitly define which transient messages are allowed to expire and which critical outcomes must remain accessible to be reread at the appropriate time.

<span id="reverse-check-state-from-what-was-heard" aria-hidden="true"></span>

## Verifying State Through Screen-Covered Playtests

Testing audio cues while looking at the screen often masks missing context. A practical way to audit the flow is to cover the display and ask a companion to navigate purely by ear: move to the third item in the shop, check its price, attempt an overpurchase, and locate the way back. During this run, note the exact moment the current product's name is first spoken, and verify whether the reason for a failed purchase can still be retrieved before leaving the store.

While running this blind check, take a moment to toggle the sorting menu on and off as well. Confirm that the narration clearly announces the control's expanded or collapsed state, allowing the player to distinguish between "I have already opened the menu" and "I need to press again."
