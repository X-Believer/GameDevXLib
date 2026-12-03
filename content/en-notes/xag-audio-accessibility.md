---
title: "Why is the station announcement still hard to hear after turning down the master volume?"
subtitle: "The station exploration scene organizes the mixing control of dialogue, music, environment, interactive prompts, and team voices."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 105 Bus Volume Mix Stereo Navigation Sound Source"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 105", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-105-audio-accessibility"}]
---

Before the train arrived, music, braking sounds, announcements, and voice chats collided together. The main volume was adjusted from eighty percent to forty percent, and all sounds became softer. The announcements about platform changes were still drowned out by the flow of trains.

## Classify audio tracks based on the player's objectives

XAG 105 outlines the music, character dialogue, sound effects that influence gameplay, ambient noise, interface narration, and voice chat. It also discusses the volume reduction during mono output and assisted technology broadcasts. Sound elements are often categorized by the sound producer or resource package, but players can adjust settings to retain certain information. Whether the sound of brakes in the station is an atmosphere or a boarding signal should be determined by its role within this game.

## Make the effects of the same slider predictable

This archive recommends playing a broadcast in a test scenario, with the environmental track having a scrolling animation and the interactive track featuring an opening confirmation sound. Also, have another player speak. First, zero out the environmental track to check if the broadcast, button feedback, and teammates can still be heard. Then, turn on the interface reading feature and examine which groups should be temporarily reduced in volume when it appears, as well as whether the relative volume can be restored to the original setting after it ends. Simply setting it back to a uniform value would override the player's own mixing settings.

## Listen to the mono audio again

Switch the device to mono mode and check if the broadcast content is clear, and whether there are still recognizable names or numbers on the left and right platforms. Mono mode allows both sides of the information to be sent to the same earpiece; however, the gameplay that relies solely on "sound coming from the left" to indicate platform numbers still requires an independent cue for the numbers themselves.
