---
title: Why is a hit still useful in an unfavorable S.A.M. matchup?
subtitle: The Skopje award record, team rules, and production account distinguish removing a mask from dealing damage.
kind: Jam 作品分析
group: Global Game Jam · 北马其顿斯科普里站
year: '2026'
categories:
- jams
- design
sourceAuthors:
- Team CBT
- Tomislav Ignjatov
keywords: S.A.M., masks, arena, matchups, multiplayer, Skopje
status: 作者材料与评选记录对读
sources:
- label: Creators’ rules and release page
  url: https://lorddeathunter.itch.io/sam
- label: MGI local award list
  url: https://www.linkedin.com/posts/mgimk_mgi-macedonia-ggjskopje2025-activity-7426914346552856578-l9bd
- label: Participants’ engineering retrospective
  url: https://blog.codechem.com/what-s-behind-all-those-masks-game-jam
---

## Check what a successful hit changes

In this online arena prototype, masks grant abilities and throwing your own mask is the primary attack. Animals beat spirits, spirits beat machines, and machines beat animals. A hit against the same type or the type that beats yours still removes the opponent’s mask. A hit against the type you beat both removes its mask and deals damage. [Creators’ rules](https://lorddeathunter.itch.io/sam)

An animal-mask player facing a spirit and a machine can damage the spirit, but a hit on the machine can still strip its ability. The best target depends on the chance of hitting and whose ability matters most at the moment. An unfavorable matchup retains a specific reward for skillful play. This inference follows the published hit rules without assuming base damage or pickup timings. [Team’s description](https://lorddeathunter.itch.io/sam)

## Three pieces of feedback make the matchup readable

A health display alone can make a successful mask removal with no damage look like a missed hit. In a small prototype, show the thrown type, the mask dropped by the target, and any extra damage. Disable one cue at a time. Before showing slow motion, ask observers to identify the matchup. A failure to answer suggests improving recognition. The test is derived from the rules. The original audiovisual feedback needs a hands-on look.

CodeChem’s participant account describes a server-backed Godot arena. The Macedonian Games Industry Association lists Team CBT’s SAM as Best Game at the 2026 Skopje site. The award, retrospective, and team page were checked. The archive did not connect to a server for a match. [Organizer’s award list](https://www.linkedin.com/posts/mgimk_mgi-macedonia-ggjskopje2025-activity-7426914346552856578-l9bd) · [Participant retrospective](https://blog.codechem.com/what-s-behind-all-those-masks-game-jam)
