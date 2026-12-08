---
title: "Why Hitting a Counter-Type Opponent Still Pays Off in S.A.M."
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

Picture a three-way skirmish in an online arena: you are wearing an animal mask, facing both a spirit-mask opponent and a machine-mask opponent at the same time. In a standard rock-paper-scissors combat loop where animals beat spirits, spirits beat machines, and machines beat animals, attacking the machine looks like a wasted throw. In the online arena prototype *S.A.M.*, however, landing a hit on the very type that counters you still strips away a critical tactical resource.

<span id="check-what-a-successful-hit-changes" aria-hidden="true"></span>

## Separating Mask Removal from Damage

In *S.A.M.*, masks grant character abilities, and throwing your own mask serves as the primary attack. The three mask categories form a strict loop—animals beat spirits, spirits beat machines, and machines beat animals—yet the published hit rules split the outcome of a successful throw into two distinct layers. Hitting an opponent of the same type, or even an opponent whose type beats yours, still removes their mask. Hitting the specific type you beat goes a step further by both removing the target's mask and dealing damage. [Creators’ rules](https://lorddeathunter.itch.io/sam)

Returning to the three-way skirmish, this rule turns target selection into more than a lookup on a matchup chart. An animal-mask player can throw at the spirit to deal damage alongside removing its mask, or throw at the machine to strip its ability if the machine is easier to hit or holds a more dangerous skill at that moment. By preserving a concrete reward inside an unfavorable matchup, the mechanics leave room for skillful play rather than locking disadvantaged players out of offensive options. This tactical reading follows directly from the published hit rules and makes no assumptions about base damage numbers or mask pickup timings. [Team’s description](https://lorddeathunter.itch.io/sam)

<span id="three-pieces-of-feedback-make-the-matchup-readable" aria-hidden="true"></span>

## Making the Matchup Readable with Three Cues

When a successful hit can remove a mask without reducing health, visual clarity becomes a primary design constraint. Relying on a health display alone makes a valid, zero-damage mask removal look indistinguishable from a missed throw.

To verify readability in a small prototype built around similar rules, developers can expose three separate cues: the thrown mask type, the mask dropped by the target, and any extra damage dealt. Disabling one cue at a time and asking observers to identify the matchup before viewing slow motion provides a straightforward diagnostic; if observers fail to call the pairing, improving visual recognition takes priority. Because this test is derived strictly from the rule set, evaluating the original game's actual audiovisual feedback still requires a hands-on session.

For technical and event context, CodeChem's participant account notes that the project is built in Godot as a server-backed online arena, while local organizer Macedonian Games Industry Association lists Team CBT's *S.A.M.* as Best Game at the 2026 Skopje site. This archive entry cross-checked the official award list, the participant retrospective, and the team page without connecting to a server for a live match. [Organizer’s award list](https://www.linkedin.com/posts/mgimk_mgi-macedonia-ggjskopje2025-activity-7426914346552856578-l9bd) · [Participant retrospective](https://blog.codechem.com/what-s-behind-all-those-masks-game-jam)
