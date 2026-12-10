---
title: "How a One-Tile Push Reshapes an Entire Game: Deconstructing Into the Breach’s Attack Telegraphing"
subtitle: "Matthew Davis traces how telegraphed attacks reshaped the objectives, win conditions, and weapons of Into the Breach."
year: "2019"
kind: "GDC 精读"
group: "GDC 2019"
categories: ["gdc","design"]
speakers: ["Matthew Davis"]
keywords: ["Into the Breach","tactics","telegraphed attacks","UI readability","determinism","postmortem"]
status: "讲义精读"
sources: [{"label":"GDC Vault · Session and speaker","url":"https://www.gdcvault.com/play/1026333/-Into-the-Breach-Design"},{"label":"Official GDC recording","url":"https://www.youtube.com/watch?v=s_I07Iq_2XM"},{"label":"Matthew Davis · Original slides","url":"https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf"},{"label":"Subset Games · Game page","url":"https://subsetgames.com/itb.html"}]
related: ["tga-2018-into-the-breach","gdc-2019","gdc-2025-perry-ufo-50"]
---

Imagine a tactical turn-based scenario: a giant alien bug has locked onto a residential building right in front of it, ready to level the structure in the next phase. Your mech’s artillery lacks the raw damage to kill the creature outright, yet its shells pack a one-tile knockback. By firing and shoving the bug off its original aiming line, its impending attack misses completely.

This moment captures the core design hook of Into the Breach. Rather than guessing an enemy's next move through a fog of war, players see every incoming threat upfront and use their own actions to alter the outcome. In his GDC 2019 postmortem, designer Matthew Davis unpacked how this mechanic evolved. By examining the original presentation slides, official prototype-versus-release footage, and the foundational rules outlined on the Subset Games website, we can trace how a seemingly simple "attack telegraph" dictates everything from victory conditions and weapon design to user interface and the macro strategy layer. [Original slides](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf) · [Subset Games](https://subsetgames.com/itb.html)

<span id="a-reliable-forecast-changes-what-it-means-to-win" aria-hidden="true"></span>

## From Annihilation to Protection: The Birth of Non-Lethal Weapons

Even in the earliest prototypes, telegraphed attacks, collateral building damage, and familiar tactical weapons were already in place. The team also experimented with time manipulation and shifting turn orders, but ultimately cut those features—they added rule complexity without generating proportional strategic depth.

To protect the integrity of the experience, the developers established a strict boundary: display every enemy attack, eliminate hit-or-miss RNG entirely, and confine "complete determinism" strictly to the player’s turn. Enemies move and telegraph their intents first; players plan freely during their turn, and those attacks resolve automatically in the subsequent enemy phase.

Shifting the win condition from "annihilate all enemies" to "protect specific targets for a set number of turns" transformed the combat puzzle. When winning only requires killing foes, maximum damage is always king. When survival depends on keeping fragile buildings intact, non-lethal utility shines. Beyond outright kills, pushing an enemy off-target, body-blocking a projectile with a mech, or simply repositioning an ally to open up a firing lane for another unit all become viable ways to save a city. The entire combat loop revolves around preserving this deterministic sandbox. [Slides 10–27](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf#page=10)

<span id="check-whether-the-board-can-explain-a-new-weapon" aria-hidden="true"></span>

## Taming Screen Clutter: Streamlining UI and the Strategy Layer

When every enemy broadcasts its intentions simultaneously, visual clutter becomes a major design hazard. To ensure players can read who is attacking whom and how at a single glance, the team heavily constrained combat variables. Enemy attacks were distilled into three categories—artillery, melee, and projectiles—aligned strictly along orthogonal directions, paired with consistent, easily recognizable enemy traits to minimize cognitive load.

This relentless pursuit of readability also governed weapon design. In a game built on transparent information, if a new weapon forces players to dig through nested menus just to figure out what it hits, they are paying a steep comprehension tax on every single turn.

The same design philosophy rippled outward to reshape the macro strategy layer. Early overworld prototypes felt overly abstract; players had little attachment to the cities, and chasing enemies across the map proved tedious and drawn-out. A subsequent smaller-scale overworld suffered from clunky research mechanics and vague failure states. Eventually, the team pared these layers down into a clean island structure with tighter resources and transparent risk-reward choices, pulling player focus back to plannable tactics. Of course, this reflects specific trade-offs made for Into the Breach rather than a universal mandate that every tactics game must trim its strategy layer. [Slides 28–46](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf#page=28)

<span id="ask-the-player-to-predict-one-round" aria-hidden="true"></span>

## A Paper Prototype: Testing "Trustworthy Telegraphing"

How can developers validate a similar deterministic telegraphing system in their own projects? Drawing from these principles, we can outline a small-scale combat test—not an actual level or board size from the original game, but an unexecuted conceptual prototype designed to observe player decision-making:

Board and Setup: A 6x6 grid featuring three player mechs, two enemy bugs, and two protection targets. At least one mech is equipped with a low-damage, displacement-focused weapon.

The Test Task: Before locking in their turn, playtesters must point out every tile where an enemy attack will land.

Using this stripped-down setup, we can observe two specific friction points and test targeted adjustments:

First, if testers correctly identify initial targets but consistently miss chain reactions or bump damage caused by knockbacks, we can test displaying both "post-movement attack arrows" and "resolution order" simultaneously to see if visual previews eliminate the blind spot.

Second, if every tester solves a given board state using the exact same "zero-loss" sequence, the encounter has collapsed into a single-solution puzzle. In response, we can design scenarios offering two distinct, costly paths—forcing players to choose between sacrificing mech health or abandoning a secondary building.

*Test note: Seeing every tester choose the same safe sequence is a clue to inspect the solution space, not proof of mathematical uniqueness. Check undiscovered routes and other reachable strategies before applying the proposed adjustments. The 6x6 setup and the two costly alternatives have not been playtested.*

Ultimately, the goal of this prototype proposal is to maintain trustworthy telegraphing while observing what costs players are willing to bear, allowing designers to separate rigid, single-solution puzzles from genuine tactical trade-offs early in development.
