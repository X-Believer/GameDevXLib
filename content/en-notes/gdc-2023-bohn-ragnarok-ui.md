---
title: "Why Swapping One Enchantment in God of War Ragnarök Requires Seeing Every Slot"
subtitle: "Zach Bohn compares the two God of War interfaces and examines the problems behind enchantments, realm travel, and dynamic layout."
year: "2023"
kind: "GDC 精读"
group: "GDC 2023"
categories: ["gdc","design"]
speakers: ["Zach Bohn"]
keywords: ["God of War Ragnarök","UI","controller navigation","enchantments","dynamic layout","accessibility"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · Session and speaker","url":"https://gdcvault.com/play/1029143/-God-of-War-Ragnarok"},{"label":"Official GDC recording","url":"https://www.youtube.com/watch?v=C5gfkeFXDq8"},{"label":"Public English machine transcript","url":"https://dklassic.github.io/GDC-transcript/?v=C5gfkeFXDq8"}]
related: ["tga-2022-god-of-war-ragnarok","gdc-2013-mark-of-the-ninja"]
---

When changing an enchantment for Kratos, players often want to see what the entire build does before deciding where a newly acquired item belongs. God of War (2018) attached enchantments to individual pieces of equipment, forcing players to flip through gear piece by piece. God of War Ragnarök gathered all nine slots into a single amulet, yet the team still had to revise the navigation twice before the layout worked. Zach Bohn, a senior staff technical designer at Santa Monica Studio, walked through this evolution of the sequel's UI at GDC 2023; this analysis follows the public English machine transcript from 00:12 through the closing Q&A at 1:03:09, with the speaker's name verified against the official session listing [GDC session](https://gdcvault.com/play/1029143/-God-of-War-Ragnarok) ·. [Full transcript](https://dklassic.github.io/GDC-transcript/?v=C5gfkeFXDq8)

<span id="keep-the-slots-visible-when-picking-an-item-and-vice-versa" aria-hidden="true"></span>

## Two-Way Navigation: Keeping Context Visible from Either Starting Point

The initial amulet layout followed the conventional equipment menu flow: pick a slot, then dive into its list of candidates. Even though every enchantment now lived inside one unified system, players still lost sight of the remaining slots at the exact moment they needed to make a choice. The shipping UI solves this by keeping both the item list and all nine slots on screen simultaneously, allowing the menu overlay to cover the character model to make room. Experienced players can also work in the opposite direction, focusing a slot on the right side first and choosing what goes into it to rework a build efficiently. [37:10, the first amulet layout](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2230s)

These two paths map directly to two distinct player intentions. Finding a promising new item raises the question of where it should go, making an item-first flow natural. Reworking an established build, by contrast, usually starts at a specific slot you want to replace. The team returned to wireframes only after this feedback recurred across two playtests, and the resulting two-way navigation pattern later carried over to companion accessories [39:03, two lists and reversible navigation](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2343s) ·. [54:26, the playtest follow-up](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=3266s)

<span id="put-quest-information-on-the-gate-where-the-player-needs-it" aria-hidden="true"></span>

## Mystic Gateways: Placing Decision Data Where the Decision Happens

During playtest recordings, the team noticed players arriving at a Mystic Gateway and repeatedly opening the pause menu just to figure out which realm they needed to visit. To stop that back-and-forth, the designers placed quest icons directly on the doorway and listed the actual quest names beside it. Equipping gear and traveling between realms shared the same underlying friction: the player had already arrived at the point where a decision was required, while the information needed to make that decision remained trapped on another screen. [24:54, moving realm travel to the gateways](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=1494s)

This pattern offers a sharp diagnostic question for any UI review. Whenever a player opens a second menu, note exactly what information they are hunting for there. Adding a bare icon to a gateway answers where a quest exists, but letting players see the quest's name on the spot is what allows them to decide whether it is the one they actually came for. [27:05, the trips into the pause menu](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=1625s)

<span id="design-for-long-text-and-rapid-transitions" aria-hidden="true"></span>

## Localization Reflow and the Cost of Rapid Transitions

On the layout and motion side, Bohn notes that the sequel established a 24-point floor for body text alongside user-configurable font scaling. Inside detail cards, each field positions itself dynamically using the actual rendered height of the element above it, leaving room for a longer localized string to push attributes, perk descriptions, and subsequent sections cleanly downward. [33:28, text size and dynamic cards](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2008s)

The journal's page-turn animation introduced a very different technical constraint. Because the current two-page spread and the incoming spread are both visible mid-transition, titles and lists that could normally be shared had to coexist as separate instances while turning, and allowing turns between arbitrary categories multiplied the state combinations the UI had to support. Bohn cites the journal as a case where engineering cost outgrew player benefit. When testing your own equipment prototype, try swapping gear using the longest available translation, the largest text setting, and a save file mixing full and empty slots while flipping tabs rapidly on a controller. Beyond checking for overlapping text, verify where focus lands, which element the confirm button acts upon, and whether the player can still read the before-and-after impact of a swap at a glance [43:39, the cost of turning pages](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2619s) ·. [55:29, the font memory trade-off](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=3329s)
