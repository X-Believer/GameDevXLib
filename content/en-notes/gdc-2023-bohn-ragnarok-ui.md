---
title: "Why does God of War Ragnarök show every slot when you change one enchantment?"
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

When changing an enchantment for Kratos, you often want to see what the whole build does before deciding where to put one new item. *God of War* (2018) attached enchantments to individual pieces of equipment. *Ragnarök* gathered nine slots into a single amulet and still had to revise the navigation twice. Zach Bohn, a senior staff technical designer at Santa Monica Studio, used that sequence to explain the sequel's UI at GDC 2023. This study follows the public English machine transcript from 00:12 through the closing Q&A at 1:03:09. The official session listing confirms the speaker's name. [GDC session](https://gdcvault.com/play/1029143/-God-of-War-Ragnarok) · [Full transcript](https://dklassic.github.io/GDC-transcript/?v=C5gfkeFXDq8)

## Keep the slots visible when picking an item, and vice versa

The first amulet layout followed the equipment menu. Pick a slot and dive into its candidates. The enchantments now lived in one system, but the player still lost sight of the other slots while making the choice. The team showed the item list and the slots together, allowing the menu to overlap the character model. Players could also work in the other direction, starting from a slot on the right and choosing what went into it. The two paths suit two different tasks. Finding a good item raises the question of where it should go. Reworking a build often starts at a slot you want to replace. The team returned to wireframes after feedback recurred in two playtests, and the same navigation later made it to companion accessories. [37:10, the first amulet layout](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2230s) · [39:03, two lists and reversible navigation](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2343s) · [54:26, the playtest follow-up](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=3266s)

## Put quest information on the gate where the player needs it

In playtest recordings, players reached a Mystic Gateway and repeatedly opened the pause menu to work out which realm to visit. The team placed quest icons on the doorway and listed the quests beside it. Travel and equipment had a shared problem. The player had reached the place where a decision was required, but the information that made the decision possible was on another screen. When reviewing your own UI, note what the player looks for when opening a second menu. An icon can tell them where a quest exists. Its name lets them decide whether it is the one they came for. [24:54, moving realm travel to the gateways](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=1494s) · [27:05, the trips into the pause menu](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=1625s)

## Design for long text and rapid transitions

Bohn describes a 24-point floor for body text and support for font scaling. A detail card lays out each field using the actual height of the preceding one, leaving room for a longer translation to push the next section down. The journal's page turn created a different problem. The current spread and incoming spread could both be visible, so titles and lists that might have been shared needed to coexist during transitions. Turns between arbitrary categories multiplied the combinations to support. Bohn describes the journal as an effect whose cost outgrew its benefit. In an equipment prototype, test switching with the longest available translation, the largest text setting, and a mix of full and empty slots. Check where focus lands, what the confirm button acts on, and whether the player can still see the result of the change at a glance. [33:28, text size and dynamic cards](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2008s) · [43:39, the cost of turning pages](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2619s) · [55:29, the font memory trade-off](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=3329s)
