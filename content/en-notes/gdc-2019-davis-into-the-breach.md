---
title: "Once players can see every incoming attack, where does tactical pressure come from?"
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

A giant insect is about to attack an apartment building. Your mech's cannon cannot kill it, but can push it one tile sideways so the attack misses the building. *Into the Breach* shows where enemies intend to strike, giving you a chance to predict the result of a move before you commit to it. In his GDC 2019 postmortem, Matthew Davis asks which conventions of tactical games still make sense after settling on that rule. This archive follows the original slides. The recording puts the prototypes alongside the finished game. [Original slides](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf) · [Subset Games](https://subsetgames.com/itb.html)

## A reliable forecast changes what it means to win

The early prototype already had attack telegraphs and building damage. The team also experimented with time and turn order. Davis found that some versions added rules without producing deeper decisions. With deterministic resolution during the player's turn, a threat to a building becomes a specific problem the player can solve. Add vulnerable objectives and win by holding out for a fixed number of turns, and nonlethal weapons find a reliable use. You can save a building by killing the enemy, shoving it aside, blocking the line of fire, or opening a square for another mech to act. [Slides 10–27](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf#page=10)

## Check whether the board can explain a new weapon

The team needed to show both the target and attack type of every enemy. The slides identify three broad attack shapes, orthogonal aiming, and stable enemy attributes as ways to keep the board readable. A weapon that needs several menus to communicate its target costs the player attention every turn. Davis follows the same question into the strategy layer. A large map made cities feel abstract, and a smaller version still carried an unclear failure condition and elaborate research. The eventual island structure and leaner economy returned attention to visible risks and rewards. [Slides 28–46](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf#page=28)

## Ask the player to predict one round

Build a six-by-six board with three mechs, two insects, and two objectives. Give one mech a low-damage weapon with a push and ask testers to predict where every attack will land before committing. If they can name the targets but miss the chain of damage after a push, preview the changed arrows and resolution order together. If everyone finds the same safe answer, try two viable moves with different costs, such as damage to a mech or damage to a secondary structure. Keep the forecast reliable and watch which cost different players accept. That will tell you whether the board offers a tactical choice or a puzzle with a single solution.
