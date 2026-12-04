---
title: "All three abilities get picked. Does that make the choice interesting?"
subtitle: "Sid Meier's test for an interesting decision asks what changed the player's reasoning, not just how often each option was picked."
kind: "GDC 精读"
group: "GDC 2012"
year: "2012"
categories: ["gdc","design"]
keywords: ["Sid Meier", "Interesting Decisions", "Civilization", "trade-offs", "player feedback", "prototyping", "decision design"]
speakers: ["Sid Meier"]
status: "全场转录精读"
sources: [{"label": "GDC recording", "url": "https://www.youtube.com/watch?v=WggIdtrqgKg"}, {"label": "GDC Vault", "url": "https://www.gdcvault.com/play/1016165/Interesting"}, {"label": "Community transcript", "url": "https://dklassic.github.io/GDC-transcript/?v=WggIdtrqgKg"}]
related: ["gdc-2012","gdc-2019"]
---

**Reading scope.** This archive reading covers the English machine transcript of Sid Meier's *Interesting Decisions*, from definitions and prototypes through player feedback and the last audience question around 60:35. The timestamps locate the recording. The UE exercise is the archive's design. [GDC recording](https://www.youtube.com/watch?v=WggIdtrqgKg) · [Community captions](https://dklassic.github.io/GDC-transcript/?v=WggIdtrqgKg)

Meier begins with two three-button menus. On one, everyone chooses A. On the other, people press whatever button comes to hand. Their selection charts might look entirely different, yet neither menu gives players much to think about. Meier also allows that rhythm games and some puzzles derive their appeal from something else. [00:20–03:48, the opening examples](https://www.youtube.com/watch?v=WggIdtrqgKg&t=20s)

In a Civilization-style strategy game, a production decision commits a city for several future turns. Unexplored borders give a scout a purpose. An army approaching the city immediately changes what a defender is worth. The decision begins before the production menu, when the player interprets the situation. Sid Meier's talk examines the options, the information and the consequences within that shared turn. [Conference session](https://www.gdcvault.com/play/1016165/Interesting)

## A difference matters when it meets a situation

A fast, hard-to-control car and a slower, more maneuverable one offer a real trade-off if players can anticipate the straight or the bends ahead and assess their own skill. Civilization repeatedly asks what to build next. Unexplored terrain favors a scout, an approaching army favors defense, and new land can favor a settler. The menu stays the same while the reasons change. Observe whether a player changes their choice between situations and can explain why. [07:00–10:18, trade-offs](https://www.youtube.com/watch?v=WggIdtrqgKg&t=420s)

The time horizon matters too. A reversible choice invites experimentation; a hidden cost attached to a game-long upgrade may be discovered hours too late. Fog can make what comes next worth exploring. Players still need enough information to understand what their chosen button does. Test those two kinds of uncertainty independently. [10:10–11:48, consequence duration](https://www.youtube.com/watch?v=WggIdtrqgKg&t=610s) · [39:05–40:32, maps and information](https://www.youtube.com/watch?v=WggIdtrqgKg&t=2345s)

## An answer can prepare the next decision

In Civilization Revolution a leader can mention troops the player recently moved near the border. The negotiation reveals that the deployment was noticed and gives the player a reason to change it before the next meeting. Short-, medium- and long-term goals can likewise overlap: capturing a city settles today's battle while leaving the broader balance of power unresolved. [15:00–17:44, nested goals](https://www.youtube.com/watch?v=WggIdtrqgKg&t=900s) · [24:48–27:40, diplomatic feedback](https://www.youtube.com/watch?v=WggIdtrqgKg&t=1488s)

## A good question can become a chore the twelfth time

An audience member contrasts choosing production for one's first city with making that choice for twelve. Meier discusses larger, more worthwhile projects as late-game production grows and faster units as the map expands. The burden depends on how many worthwhile decisions players can hold at once. He also discusses continuous autosaves in prototypes, letting designers restart just before a late decision instead of replaying five hours to reach it. [48:50–51:03, audience questions](https://www.youtube.com/watch?v=WggIdtrqgKg&t=2930s) · [57:20–60:34, iteration and cutting](https://www.youtube.com/watch?v=WggIdtrqgKg&t=3440s)

Replay from a saved position and ask players to forecast what the choice will do. Check the outcome a few turns later. A forecast that disagrees with the rules points to a problem with information or feedback. A correct forecast and a repeated choice call for comparing what the other choices could accomplish in that situation.

## An Unreal exercise for two kinds of uninteresting choice

Offer dash, shield and immobilize in two replayable combat greyboxes. In one, opponents hold distant high ground. In the other, melee enemies pour through a narrow exit. Keep values and prompts constant. After each pick, ask whether the player would change it if the attack came from the side. Record their reason and how the ability was used.

If everyone always chooses the same ability, check whether it covers the others' jobs in both situations. If choices are evenly spread but players describe them as interchangeable, save the state before selection and change only the information in a prompt or an enemy telegraph. Varied reasons after that change suggest a visibility issue. Continued indifference despite understanding the tools suggests a mechanics issue. The exercise tests context, information and consequences without assuming an ideal pick rate.
