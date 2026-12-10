---
title: "Three Skills All Get Picked—Does That Make the Choice Interesting?"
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

Seeing a roughly even one-third pick rate across three abilities in playtest telemetry often creates the illusion of a well-balanced system. Yet an even distribution only proves that players are not clicking a single button; it says nothing about whether they weighed a meaningful trade-off before clicking.

The observations in this archive draw from a reading of the English machine transcript of Sid Meier's talk *Interesting Decisions*, spanning his opening definitions, prototyping notes, and player feedback through the final audience question around 60:35. [GDC recording](https://www.youtube.com/watch?v=WggIdtrqgKg) · [Community captions](https://dklassic.github.io/GDC-transcript/?v=WggIdtrqgKg) While the timestamps and concepts trace back to that recording, the Unreal Engine exercise at the end is this archive's own design .

Meier opens his talk by contrasting two three-button menus. [00:20–03:48, the opening examples](https://www.youtube.com/watch?v=WggIdtrqgKg&t=20s) On the first, every player picks button A; on the second, players simply press whichever button comes to hand . Although the resulting telemetry charts would look completely different to a developer, neither menu gives players a genuine problem to think through . Meier also explicitly notes that this framework applies to games built around player judgment, allowing that rhythm games and certain puzzles derive their appeal from entirely different sources .

In a *Civilization*-style strategy game, a single production choice commits a city's output for several upcoming turns. [Conference session](https://www.gdcvault.com/play/1016165/Interesting) When the terrain beyond the border remains unexplored, building a scout serves a clear purpose . Once an enemy army marches toward the city, training a defender immediately gains tangible value . The real decision happens before the production menu even opens, as the player reads the board, which is why Meier's talk examines the options, the available information, and the consequences together within that shared turn .



## A Difference Matters When It Meets a Situation

Consider a classic racing trade-off between a fast car that is difficult to handle and a slower car that corners cleanly. [07:00–10:18, trade-offs](https://www.youtube.com/watch?v=WggIdtrqgKg&t=420s) Those handling stats only create a meaningful choice if players can anticipate whether the upcoming stretch is a long straight or a series of tight bends, and accurately judge their own driving skill . *Civilization* repeatedly poses the exact same question—"what to build next?"—yet the right answer shifts as the map evolves . Unexplored territory favors a scout, an approaching army favors defense, and newly discovered land can favor a settler . Even though the menu stays identical, the reasoning behind the pick changes completely, making a player's ability to adapt their choice across situations and explain why a far better indicator of depth than raw pick rates .

The time horizon of a consequence carries equal weight. [10:10–11:48, consequence duration](https://www.youtube.com/watch?v=WggIdtrqgKg&t=610s) · [39:05–40:32, maps and information](https://www.youtube.com/watch?v=WggIdtrqgKg&t=2345s) A reversible choice that lets players recover within two minutes naturally invites experimentation, whereas attaching a hidden cost to a game-long upgrade risks players discovering hours later that they misunderstood the rules . Fog of war can effectively drive curiosity about what lies ahead, provided players still receive enough upfront clarity to understand what their chosen button actually does . From a testing standpoint, uncertainty about upcoming events should be evaluated independently from uncertainty about how a tool functions .



## An Answer Can Prepare the Next Decision

In *Civilization Revolution*, an AI leader can explicitly mention troops the player recently moved near their border during diplomatic negotiations. [15:00–17:44, nested goals](https://www.youtube.com/watch?v=WggIdtrqgKg&t=900s) · [24:48–27:40, diplomatic feedback](https://www.youtube.com/watch?v=WggIdtrqgKg&t=1488s) That negotiation screen delivers actionable feedback: the opponent has noticed the deployment . Before the next diplomatic meeting arrives, the player now has a concrete reason to reposition those units, offering far richer feedback than a generic confirmation that a move order was executed . Short-, medium-, and long-term goals can also overlap to sustain momentum—capturing a city resolves today's immediate battle while leaving the broader medium-term balance of power unresolved, giving the player a compelling reason to plan the next turn .



## A Good Question Can Become a Chore the Twelfth Time

During the Q&A session, an audience member contrasted the excitement of choosing production for a first city with the fatigue of making that same choice across twelve cities. [48:50–51:03, audience questions](https://www.youtube.com/watch?v=WggIdtrqgKg&t=2930s) · [57:20–60:34, iteration and cutting](https://www.youtube.com/watch?v=WggIdtrqgKg&t=3440s) Meier pointed to solutions such as introducing larger, more worthwhile projects as late-game production scales up, alongside faster units capable of traversing an expanded map . The underlying goal is to protect the number of meaningful decisions a player can comfortably hold in mind at once . Later in the talk, Meier also highlighted continuous autosaves during prototyping, which allowed designers to reload right before a late-game decision rather than replaying five hours from the start just to test an adjustment .

Replaying from a saved state also works well for diagnosing choice quality: ask playtesters to verbally forecast what their pick will accomplish before committing, then check what actually unfolds three turns later. If their forecast clashes with the underlying rules, prioritize fixing the UI prompts or feedback; if their forecast is accurate yet they repeatedly pick the same option, examine what the alternative choices could realistically solve in that scenario.



## An Unreal Exercise for Two Kinds of Uninteresting Choice

To isolate these variables in practice, this archive designed a replayable combat greybox exercise in Unreal Engine offering three buffs: dash, shield, and immobilize. The setup uses two contrasting encounters—one where ranged opponents hold distant high ground, and another where melee enemies pour through a narrow chokepoint while keeping ability values and prompts strictly constant. After each pick, ask the player whether they would change their choice if the attack came from the side, recording both their stated reasoning and how they actually deployed the ability.

If testers always gravitate toward the exact same ability across both arenas, check whether its mechanics effectively cover the jobs of the other two tools. Conversely, if pick rates are evenly distributed yet players describe the skills as interchangeable, reload the saved state right before the choice and alter only the UI prompt clarity or enemy attack telegraphs. If players begin articulating distinct reasons after that information change, the original issue was poor visibility; if they remain indifferent despite fully understanding how the tools work, the underlying mechanics warrant a redesign. By testing context, information, and consequences separately, the exercise diagnoses choice quality without assuming any ideal pick rate.
