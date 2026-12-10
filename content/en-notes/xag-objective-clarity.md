---
title: "Picking Up Where You Left Off: Designing Task and Save UIs for Returning Players"
subtitle: "Use lighthouse maintenance tasks to disassemble archive summaries, local progress, and prompts as needed."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 109 Task Log Narrative Review Archive Display Target Lighthouse"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 109", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-109-objective-clarity"}]
---

Real life inevitably interrupts gaming sessions. When players finally find time to boot up a game after a two-week hiatus, they are often greeted by an isolated character standing in an unfamiliar room with only a vague objective on screen. Helping players quickly regain their bearings and momentum comes down to how thoughtfully the interface surfaces memory anchors—clarifying both what they have already accomplished and what they can do next.

*Source note: XAG 109 recommends optional guidance. Selecting an objective to reveal that guidance, and the lighthouse quest itself, are design examples proposed by this archive.*

<span id="write-a-summary-to-guide-actions-for-saving-files" aria-hidden="true"></span>

## Breaking Down Vague Intentions into Clear States and Stages

Many games rely on punchy, one-line slogans to summarize active quests, yet these condensed prompts easily cause confusion after a break. Consider a hypothetical "Lighthouse Repair" quest: a player loads their save to find the objective simply reads "Restart the Lighthouse," while two fuses sit in their inventory. Immediately, questions pile up. Which floors have already been wired? Are these two fuses newly looted spares, or do they still need to be installed? Should the player keep climbing, or head back to town for supplies?

Slapping a directional waypoint onto the HUD tells the player where to walk, but it fails to explain what phase the task is actually in. When structuring quest trackers, designers need to separate the overarching goal, completed stages, and actionable next steps, paying close attention not to conflate collection progress with installation progress. In our lighthouse scenario, gathering three fuses and installing them into control boxes are two entirely different states. If the quest truly requires installation, translating raw item pickups directly into a completion percentage can actively mislead players into thinking they are done, prompting a wasted trip back to town to turn in the quest.

A cleaner approach decouples these metrics: let the inventory screen track item counts independently, while the quest log records spatial and functional progress—such as noting that "Floor 1 and Floor 2 control boxes are powered; the Floor 3 main motor remains offline." Drawing from the principles of progressive disclosure in Microsoft’s Xbox Accessibility Guidelines (XAG 109: Objective Clarity), games do not need to force constant, intrusive navigation across every genre. Instead, allowing players to select a specific objective to reveal optional waypoints or hints preserves a sense of discovery while offering reliable guidance on demand.

<span id="combine-long-term-goals-with-current-progress" aria-hidden="true"></span>

## Rebuilding Context Through Save Metadata and Narrative Recaps

Beyond the active HUD, save slots and journal systems play a vital role in reconstructing context. Looking again at the traceability concepts highlighted in XAG 109, a supportive returning-player experience begins before the level even finishes loading. Save files that display location names, timestamps, screenshots, and active objective summaries spare players from blindly loading slot after slot just to figure out which file is their main playthrough.

Once in-game, if the broader narrative context still feels hazy, access to concise story summaries or a cutscene replay feature—strictly intended for reviewing past events rather than altering narrative branches or rewriting story history—helps reconnect players with the plot. Paired with a well-structured log of completed tasks, these tools allow players to piece together their own timeline without alt-tabbing to an external walkthrough.

*Test conditions: provide only the save summary and quest log, then ask for the last completed task and one next action. This is a proposed test that has yet to be run.*

<span id="save-a-checkpoint-for-reading-tests" aria-hidden="true"></span>

## Validating Clarity with a "Mid-Save Reading Test"

Because development teams know their own quest logic inside and out, blind spots in UI copy are notoriously hard to catch internally. To address this, we propose incorporating a "Mid-Save Reading Test" into your QA workflow. To be clear, this is strictly a practical design-testing suggestion rather than an empirically validated methodology, and a single tester's performance should never be used to diagnose cognitive challenges or treated as definitive scientific proof—its sole purpose is to uncover ambiguity in your interface.

The setup is straightforward: hand a mid-game save file to someone who has never seen the first half of the game. Without offering any verbal context, ask them to rely solely on the save metadata, quest log, and active UI to identify two things: one concrete task the character recently completed, and one immediate action they can try next.

Observing where the tester hesitates reveals exactly where the UI falls short. If they can recap the broad story beats but cannot pinpoint local progress, your quest log needs finer milestone breakdowns. Conversely, if they blindly follow a map marker without being able to articulate why they are going there or what prerequisites they have already met, it is time to clarify how task dependencies are communicated. Stepping into the shoes of a cold-reading player offers a low-cost way to catch missing context, ensuring that anyone returning after weeks away can smoothly pick up the controller and carry on.
