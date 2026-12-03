---
title: "Will halving enemy health help someone stuck on a platforming jump?"
subtitle: "Separate action execution, route judgment, and failure costs, and then decide what difficulty options control."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 108 Difficulty, Auxiliary, Level Design, Failure Cost, Parameter Adjustment"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 108", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-108-difficulty-options"}]
---

The cave challenge consists of identifying ores, performing continuous jumps, and reading maps. The tester can solve the puzzles, but always ends up at the last jump platform falling down; reducing the overall enemy health does little to help with this failure.

## Difficulty preset should describe what players will experience

XAG 108 recommends providing preset levels that cover different challenges, allowing for individual adjustments to specific mechanisms, and enabling changes in difficulty during the game while maintaining progress. Manual and automatic save files affect the cost of repetition after failures. If the settings interface only mentions 'easy' or 'hard', players still need to fail once to determine which parts have been changed.

## Finding the one-dimensional axis using failure records

The site divides the process of entering the cave into three stages: determining the landing point, performing jumps, and retracing the path after failure. The auxiliary landing point markers assist with the first stage; extending the allowable jumping range helps with the second stage; and adding checkpoints before jumping reduces the third stage. These changes alter the experience for different players. Players who prefer to find paths and have slower hand operations can keep the puzzle intact, only adjusting the jumping conditions. Others may simply want to reduce the need to retrace the same path over and over again.

## Check whether the option can take effect when needed

Restoring from the last checkpoint, enabling the jump assist, and failing again. Checking whether the settings are retained, whether the checkpoint has been rolled back, and whether the route after the failure is as described in the interface. Writing a description of the actions that can be verified on the spot for each option, such as "Still able to jump after leaving the platform edge for a short time." Then, asking someone who is new to setting up to make choices based on their own difficulties.
