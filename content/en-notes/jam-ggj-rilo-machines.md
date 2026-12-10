---
title: "How Rilo vs The Machines Links Traversal, Box-Pushing, and Combat Through One Armadillo Curl"
subtitle: Short presses, charges, and stamina make one set of actions worth testing separately for speed and combat.
kind: Jam 作品分析
group: GGJ × WIPO · The Next Great IP Game Jam
year: '2025'
categories:
- jams
- design
sourceAuthors:
- David Betancourt
- Jonathan Echeverría
- SEKIDAN Games
keywords: Rilo, armadillo, stamina, charged actions, tutorial, speed trial, WIPO
status: 作者材料与评选记录对读
sources:
- label: Team’s demo feature list
  url: https://loxodoom.itch.io/rilo-game
- label: WIPO regional selections
  url: https://www.wipo.int/en/web/youth-engagement/w/news/2026/young-game-developers-create-winning-games-powered-by-ip
---

When puzzle interactions and combat mechanics operate on separate rulesets, players end up memorizing disconnected button prompts instead of building intuition. According to the public demo description for *Rilo vs The Machines*, the development team anchored the moveset of Rilo—an armadillo infiltrating a factory to rescue friends—around a unified physical vocabulary. Close-range slash combinations handle basic melee, while curling into a ball boosts movement speed at the expense of stamina; a quick headbutt can either shove a crate or stun an enemy, and holding to charge before releasing launches Rilo forward like a projectile for heavier damage, again draining stamina. [Team’s controls](https://loxodoom.itch.io/rilo-game) Rather than learning separate controls for crates and foes, players only need to grasp how Rilo's body transfers force to the world.

<span id="the-same-body-meets-different-obstacles" aria-hidden="true"></span>

## Shared Momentum as a Safe Combat Rehearsal

To see how this physical overlap pays off, imagine a hypothetical route that pairs a platforming obstacle with an enemy encounter: the player first headbutts a crate up to a ledge, then crosses an open stretch to engage an opponent. The initial tap teaches momentum transfer in a zero-risk setting. Immediately afterward, the layout poses a stamina trade-off—should the player spend saved stamina to roll quickly across the gap, or hold onto it for a charged launch against the enemy?

Replacing the crate push with a context-sensitive proximity button would still leave the route passable, yet it would strip away a natural, low-pressure rehearsal for a core combat mechanic. Letting the exact same headbutt govern both environmental objects and enemies turns routine traversal into combat preparation.

<span id="separate-the-trials-to-understand-a-failure" aria-hidden="true"></span>

## Isolating Failure Modes Through Separate Trials

When a single set of actions governs movement, puzzles, and damage, a newcomer failing a complex encounter leaves designers guessing whether the root cause was a misunderstood input, poor timing, or a misread route. The public demo documentation notes that beyond the basic tutorial area, the authors separated these pressures into two dedicated modes: Speed Trial and Combat Trial. [Demo scope](https://loxodoom.itch.io/rilo-game)

Splitting the testing environment isolates specific player decisions:
* **Speed Trial** examines stamina economy during traversal, revealing when players choose to curl up for speed and when they hold back to conserve energy.

In the Combat Trial, the focus can shift toward offensive decision-making—specifically whether encounters prompt players to actively alternate between low-cost stunning dashes and high-damage, stamina-heavy charged launches, or if the shared resource pool inadvertently pushes them to rely on a single default option.

Developers validating their own action prototypes can apply a similar control-variable approach by keeping a single starting point and target fixed—letting playtesters experiment with taps and charges without a clock before observing their choices under time pressure. If testers can accurately explain the difference between two moves yet consistently ignore one during live play, inspecting startup frames and opportunity costs is a more targeted first step than writing extra tutorial text.

Regarding project milestones and scope, the 2025 WIPO and GGJ selection named the title as a selected project for Ecuador. [Organizer’s record](https://www.wipo.int/en/web/youth-engagement/w/news/2026/young-game-developers-create-winning-games-powered-by-ip) While the team lists a boss fight, new enemies, and roguelite systems as future additions, the current public demo description covers only the tutorial and the two trials. [Team’s version notes](https://loxodoom.itch.io/rilo-game) This archive did not run the game, and all observations remain bounded by that published documentation.
