---
title: "Donkey Kong Bananza | Making Broken Terrain Useful"
subtitle: "In a destructible platforming stage, the side of a cliff and the inside of that cliff can both be part of a route. A punch may expose material, a hidden object, or an opening, changing what the player does next."
kind: "游戏鉴赏"
group: "TGA 提名档案"
categories: ["game-appreciation", "design"]
status: "机制与评论"
sourceAuthors: ["Nintendo EPD"]
year: "2025"
award:
  name: "Game of the Year"
  winner: false
keywords: "TGA 2025 Donkey Kong Bananza Make the broken terrain useful"
sources:
  - label: "Nomination record · Game Informer · The Game Awards 2025 nominees and results"
    url: "https://gameinformer.com/the-game-awards-2025/2025/12/11/every-winner-at-the-game-awards-2025-updated-live"
  - label: "Reporting · Nintendo · Ask the Developer, Donkey Kong Bananza"
    url: "https://www.nintendo.com/en-ca/whatsnew/ask-the-developer-vol-19-donkey-kong-bananza-part-2/"
  - label: "Review · The Guardian · Donkey Kong Bananza review"
    url: "https://www.theguardian.com/games/2025/jul/16/donkey-kong-bananza-review-nintendo-switch-2"
---

[Nomination record](https://gameinformer.com/the-game-awards-2025/2025/12/11/every-winner-at-the-game-awards-2025-updated-live)

<span id="what-you-do-in-the-game" aria-hidden="true"></span>
## Terrain as Material: Redefining Spatial Boundaries

In *Donkey Kong Bananza*, Donkey Kong and Pauline venture deeper underground to pursue troublemakers while collecting bananas along the way. At its core, it is a 3D platformer built around climbing, jumping, and route-finding across layered spaces, yet traversal is not restricted to static geometry. Donkey Kong’s punches handle enemies and barriers while tearing directly into large volumes of terrain. Within a second, a surface can shift from a visual landmark into raw material, exposing secrets and opening up new space behind a wall.

<span id="make-the-broken-terrain-useful" aria-hidden="true"></span>
## A Chain of Destruction and Reuse

Smashing through a layer of rock does more than carve out a passage; a chunk torn from the environment can be held and used as a tool for further demolition. A single action alters the map while simultaneously supplying the means for the next move. When searching for a suspected collectible, players no longer need to treat the visible surface as a fixed boundary—they can actively test the rock face to see if a viable route lies behind it.

Consider a scenario where a patch of differently colored material shows through a wall. Punching that surface lets you check whether there is room to stand behind it. The contact sound immediately confirms the blow connected with something, while flying debris and the newly exposed face indicate where you might go next. You might dig downward first and then reassess whether a side wall offers a climbable route back up. However, tunneling straight toward a landmark can bring you close to your goal at the cost of losing the sightlines that told you where you were.

<figure class="appreciation-diagram">
  <img src="../../labs/game-appreciation/tga-2025-donkey-kong-bananza-en.webp" width="960" height="336" loading="lazy" decoding="async" alt="Break the layer → Reveal a route → Reuse the debris">
  <figcaption>Original diagram by GameDevXLib</figcaption>
</figure>

Material responses and accessible paths offer small-scale navigational clues, whereas stronger distant landmarks preserve overall orientation. Collectibles reinforce this loop by attaching a visible payoff to local exploration, clearly separating the immediate reward of breaking open a specific surface from the broader direction of the journey. Players continuously revise their route by reshaping nearby terrain and then relying on shapes that remain visible in the distance to choose their next heading.

<p><a class="game-gallery" href="https://www.nintendo.com/en-gb/Games/Nintendo-Switch-2-games/Donkey-Kong-Bananza-2785804.html">View full-size game screenshots · Nintendo · Donkey Kong Bananza ↗</a></p>

<span id="mutable-terrain-still-needs-orientation-cues" aria-hidden="true"></span>
## Preserving Orientation in Mutable Environments

Continuous action feedback drives the pacing of excavation: cracks, exposed inner layers, and impact sounds communicate exactly what each hit changed, helping players decide whether it is worth digging further. Yet turning scenery into something the player can directly manipulate introduces a distinct spatial challenge. When a level can be opened in multiple directions, players can literally destroy the very landmarks they meant to use as references.

Consequently, large silhouettes, distinct material contrasts, and stable directional cues carry far more weight here than in a traditional, fixed platforming space. Rather than assuming an authored path will stay intact, the level architecture relies on resilient landmarks that survive immediate excavation. Keeping the space readable after heavy alteration is what protects both the thrill of finding your own way and the satisfaction of reaching a destination deliberately.

<span id="reporting-and-critical-reception" aria-hidden="true"></span>
## Developer Insights and Critical Reception

Interviews and critical coverage highlight how this destruction loop shapes both design and play. Nintendo's developer interview traces the concept from early voxel experiments to a chain of player actions and terrain reactions. [Reporting · Nintendo · Ask the Developer, Donkey Kong Bananza](https://www.nintendo.com/en-ca/whatsnew/ask-the-developer-vol-19-donkey-kong-bananza-part-2/) Meanwhile, *The Guardian*'s review examines the hands-on experience, noting how tunneling, pulling out chunks of material, and smashing walls feel entertaining even before a collectible appears. [Review · The Guardian · Donkey Kong Bananza review](https://www.theguardian.com/games/2025/jul/16/donkey-kong-bananza-review-nintendo-switch-2)

At GDC 2026, producer Kenta Motokura and technical lead Tatsuya Kurihara detailed how voxel destruction is integrated to support core platforming. [GDC speaker and session](https://schedule.gdconf.com/speaker/motokura-kenta/81695) An event report from 4Gamer also describes an internal level editor where designers could place a solid volume, carve away a section of it, and immediately playtest what remained. [4Gamer's session report](https://ddo.4gamer.net/games/897/G089771/20260313041/) That production workflow directly mirrors the player's core loop in the game: the shape left behind after destruction still has to support play.
