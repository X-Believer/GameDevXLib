---
title: "At Peace, Yet Your Neighbor Still Settles Beside Your City?"
subtitle: "Brian Reynolds traces a border rule across three strategy games. The same visible territory can inform players, diplomacy and AI decisions."
kind: "GDC 精读"
group: "GDC 2004"
year: "2004"
categories: ["gdc","design"]
speakers: ["Brian Reynolds"]
keywords: ["Brian Reynolds", "Civilization II", "Alpha Centauri", "Rise of Nations", "strategy AI", "diplomacy", "Manhattan distance"]
status: "全场转录精读"
related: ["gdc-2012-decisions","patel-pathfinding-astar","gdc-2006-wright-spore"]
sources: [{"label": "GDC Radio talk and full Q&A transcript", "url": "https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-"}, {"label": "GDC 2004 handout with the speaker's name", "url": "https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf"}, {"label": "GDC Radio release announcement", "url": "https://www.gamedeveloper.com/game-platforms/podcast-big-huge-games-reynolds-on-how-ai-enables-designers-"}]
---

A player signs a peace agreement, only to watch a computer-controlled neighbor continue marching settlers past the city gates and founding new towns in the gap between existing settlements. Any player can immediately explain why this feels intrusive, yet in early strategy games the underlying program often lacked a shared world state defining whose territory a tile actually belonged to. Reflecting on the development of early *Civilization* and *Colonization*, Brian Reynolds uses this exact disconnect to explain why his team had to prototype gameplay rules and AI systems together. Giving map tiles explicit ownership simultaneously reshapes the player's expansion choices, the world state the computer can read, and how both sides interpret a treaty later on. [Handout, p. 11](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=11) · [Full transcript](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-)

The material examined here comes from a GDC 2004 talk, with Gamasutra subsequently publishing the corresponding GDC Radio program and full transcript in 2006. The transcript runs from the opening remarks through six audience questions, the final one split into two exchanges. While the official Vault listing names Rishi Bhattacharya in the speaker field, the signed handout, program publisher, and full transcript all credit Brian Reynolds; this archive follows that consistent three-way attribution, and all page references follow the PDF's page order. [Speaker credit, p. 6](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=6) · [Radio release](https://www.gamedeveloper.com/game-platforms/podcast-big-huge-games-reynolds-on-how-ai-enables-designers-) · [Vault metadata](https://www.gdcvault.com/play/1022851)



## From a Two-Tile Buffer to a Territorial Border

*Civilization II* introduced a two-tile exclusion zone around every city. With that buffer in place, the computer could make two straightforward decisions: recognizing when to ask foreign units to leave, and steering clear of another faction's cities during peacetime. However, whenever a gap remained between two cities' protective zones, an ally could still slip through the unclaimed space and found a city right in the middle of an island the player considered theirs. Reynolds notes that diplomatic reputation suffered from a parallel information gap: if one neighbor could never learn about a treaty violation witnessed by another, players quickly mapped out the limits of the world's memory and exploited them. [Handout, p. 11](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=11)

A key breakthrough for *Alpha Centauri* came from *Civilization*'s endgame replay, which colored map tiles by their proximity to cities to illustrate historical expansion. By turning tile ownership into a visible, active state during normal play, the team made that exact same data available to the diplomacy system. Two factions sharing a continent might now directly share a border, or they might be separated by a mutual neighbor—distinctions that carry completely different diplomatic weight. Crucially, improving the world state fed into a decision system can transform AI behavior without requiring developers to replace the underlying algorithm with something vastly more complex. [Handout, upper p. 12](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=12) · [End-of-game map recollection](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=the%20very%20first%20Civilization)

*Rise of Nations* pushed visible borders directly into real-time strategy gameplay. Once border lines were drawn on the map, players could tell at a glance where they were permitted to build. Playtesters immediately adapted by sprawling small towns early to claim resources, only to find themselves having to defend a much wider territory. The first version of the AI struggled to cope with this opening strategy. As attrition and supply vehicles were also tied to borders, the computer had to reason about when to assemble forces, when to wait, and how to keep a group together. Early prototypes allow design reviews to ask two vital questions: what new tactics will players discover under these rules, and can computer opponents actually perceive the resulting board state? The answers often remain invisible until the first playable prototype is running. [Handout, lower p. 12](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=12) · [Playtesters expand early](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=testers%20started%20to%20talk%20about%20this%20strategy)



## Can Behavior Introduce an Unfamiliar Character?

In the same talk, Reynolds shifts focus to character recognition and rule-driven narrative. Players booting up *Civilization* already know who Julius Caesar is, whereas newcomers to *Alpha Centauri* have no prior acquaintance with its original faction leaders. Reynolds points to Lady Deirdre, whose decisions are anchored in the net environmental consequences of faction policies. By observing how she comments on specific policies and when she agrees to form alliances, players gradually infer what she cares about. Tying personality traits directly to visible rule outcomes allows the same underlying numeric shifts to drive economics, diplomacy, and characterization simultaneously. To verify this link, this archive proposes a two-part test: first, compare distinct policy combinations that produce similar environmental outcomes to see if her reactions remain consistent; second, hold economic benefits roughly constant while reversing the environmental impact, testing whether players can accurately anticipate her shift in attitude. [Handout, p. 13](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=13) · [Deirdre's response to policy outcomes](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=For%20example%20Lady%20Deirdre)

Reynolds closes with brief remarks on procedural variation and replayability, noting that varied starting conditions only matter if they leave players with consequential choices. During the Q&A, an attendee asked whether the developers turned off graphics and audio to let the AI play accelerated matches against itself. Reynolds confirmed they used headless AI-only games to expose the long-term consequences of rule changes. When another questioner asked how the team knew when tuning was finished, his answer came down to production reality: how many meaningful iterations could still fit within the schedule. This divides testing into two distinct responsibilities: automated matches quickly surface unusual settlement patterns, while human playtesters are required to explain why an ally's technically legal move felt outright rude. [Audience questions](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-) · [Handout, pp. 14–15](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=14)



## Check Two Construction Rules on 35 Tiles

To isolate what happens when a visible map border falls out of sync with the table queried by the AI, we can set up a 7 × 5 grid with two cities placed at B3 and F3. This synthetic test model evaluates construction permissions alone, measuring distance via Manhattan steps and leaving any equidistant tie as neutral. We compare two ownership rules: the first claims only tiles within a two-step radius of a city, while the second assigns every tile on the board to its nearest city. Commercial games naturally implement their own terrain costs, diplomatic states, distance metrics, and border algorithms, whereas this model strips variables down so every single cell can be checked exhaustively. [Open the interactive territory map](/labs/city-border/)

```python
from collections import Counter

def owner(x, y, radius):
    # Use zero-based coordinates for B3 and F3 in both the map and the table.
    left = abs(x - 1) + abs(y - 2)
    right = abs(x - 5) + abs(y - 2)
    if left == right or (radius is not None and min(left, right) > radius):
        return "neutral"
    return "west" if left < right else "east"

limited = [owner(x, y, 2) for y in range(5) for x in range(7)]
nearest = [owner(x, y, None) for y in range(5) for x in range(7)]
assert Counter(limited) == {"west": 11, "east": 11, "neutral": 13}
assert Counter(nearest) == {"west": 15, "east": 15, "neutral": 5}
assert sum(a != b for a, b in zip(limited, nearest)) == 8
# A western builder may build only on western tiles.
assert sum((a == "west") != (b == "west") for a, b in zip(limited, nearest)) == 4
```

Checking the grid cell by cell reveals where desynchronization hides. Tile A1 sits three steps from the western city and seven steps from the eastern city; it remains neutral under the two-step radius rule, but flips to western ownership once every tile goes to its nearest city. Tile D3 sits two steps from both cities and stays neutral under either rule. If the visual map updates to the nearest-city rule while the AI still reads the old two-step table, eight ownership values across the 35-tile board will disagree. Narrowing the check to a single western builder—who is only permitted to construct on western tiles—shows that only four build permissions actually change, since the four tiles shifting on the eastern side do not alter that boolean check. Relying on spot checks at city centers and along the center midline misses both classes of bugs completely. The Python assertions above have already been executed; as a follow-up exercise in an Unreal Engine greybox, a test harness can enumerate all 35 cells and compare the rendered map color, the owner returned by the AI's query, and the construction permission granted to each side.
