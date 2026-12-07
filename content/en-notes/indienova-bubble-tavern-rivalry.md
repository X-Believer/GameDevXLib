---
title: "Bubble Tavern Built Merging Bubbles, So Why Weren't Two Players Truly Competing Yet?"
subtitle: "The article \"Erbai\" records a modification during the Shenzhen Global Game Jam. The competition to blow bubbles was just the beginning; blowing needles made the decisions of another player particularly noteworthy."
kind: "行业报道"
group: "indienova · 开发者日志"
year: "2025"
categories: ["industry", "jams", "design"]
sourceAuthors: ["二蕉"]
keywords: "Bubble Bar Global Game Jam 2025: Er Jiao, Da Xiong, Shenzhen Liangwu – Duo-play, Interaction Design, Ice Spurs, Blow Needles"
status: "作者开发复盘专题研读 · 双人对抗与桌面尺度"
sources: [{"label": "Two Bananas · indienova Sohu Account Distributed GGJ 2025 Complete Development Log", "url": "https://www.sohu.com/a/853395141_485902"}, {"label": "Two bananas at the original log location of indienova · The reprinted article clearly indicates the source of the backlink.", "url": "https://indienova.com/u/rajo/blogread/36341"}, {"label": "GameRes Capital Network · Co-authored by Erryou, sourced from indienova", "url": "https://www.gameres.com/910653.html"}]
---

On a Saturday evening, developers Er Jiao and Da Xiong playtested an early build of *Bubble Tavern* on a shared screen and realized that simply blowing bubbles did not feel exciting enough. Under their initial ruleset, two players sat on opposite sides of the same table within one screen, each managing a limited supply of bubble water while bubbles merged according to specific rules. Although both players already occupied the same screen space, the setup still left them free to focus most of their attention on their own bubble production rather than engaging with each other. [Friday Prototype and Saturday Night Test Record of Erjiao](https://www.sohu.com/a/853395141_485902)

<span id="two-people-can-press-buttons-simultaneously-while-each-continues-their-own-game" aria-hidden="true"></span>

## Sharing a Screen Does Not Guarantee Real Conflict

In local multiplayer prototypes, placing two players in the same viewport is only the first step toward interaction. As long as resource management and bubble-merging rewards depend primarily on a player's own cadence, both participants can keep their heads down on their respective sides and effectively play two parallel solo games.

<span id="what-a-needle-changes-is-the-information-that-needs-attention" aria-hidden="true"></span>

## What a Needle Changes Is the Information Players Must Track

To break that isolation, the team introduced Blowing Needles and Ice Spikes into the prototype. Once those hazards and tools entered the table, players could no longer just manage their own bubbles; they also had to track what items the opponent still held and which hazards the drifting bubbles were approaching. While reviewing an endgame screenshot, Er Jiao even analyzed whether the opponent still had Blowing Needles left and whether he needed to maneuver closer to the Ice Spikes himself.

Adding these disruption mechanics quickly exposed a spatial bottleneck: the tabletop was too small, causing bubbles to collide almost immediately. In response, Er Jiao and Da Xiong proposed expanding the playfield. Within this design, venue size directly governs how much time players have to observe the board and react to threats. [The author documented changes in needle blowing, ice spikes, and venue dimensions.](https://www.sohu.com/a/853395141_485902)

<span id="use-a-prediction-test-to-determine-whether-the-opponents-influence-on-decisions-is-genuine" aria-hidden="true"></span>

## A One-Sentence Test to Verify Whether Opponent Intent Shapes Decisions

Drawing from the developer's postmortem, a lightweight two-round playtest can check whether genuine two-player interaction has taken hold. Keep the exact same bubbles and colors across two short rounds: in the first round, players compete purely on output; in the second round, each player gets one opportunity to interrupt the other. During play, ask participants to say aloud, "I guess he will next do..." without pausing their inputs.

The diagnostic threshold is straightforward. If anticipating the opponent's next move causes a player to adjust their own timing, meaningful two-player interaction has begun to work. Conversely, if play collapses into reflexively mashing buttons the moment a visual cue appears, the team needs to inspect whether incoming dangers offer clear telegraphing and whether players have viable counterplay options. This account is based on the developer's own postmortem, and both Er Jiao's original on-site post and its synchronized publications remain available for verification.

[GameRes Attribution and Original Link](https://www.gameres.com/910653.html)
