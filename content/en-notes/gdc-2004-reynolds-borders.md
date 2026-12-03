---
title: "We made peace. Why is the AI still founding cities next to mine?"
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

The player signs a peace agreement and the computer-controlled neighbor still settles by the city gates. A player can explain why this feels intrusive. The program needs a world state in which both sides can identify whose territory it is. Brian Reynolds uses this gap to explain why the team prototyped rules and AI together. [Handout, p. 11](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=11) · [Full transcript](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-)

This is a GDC 2004 talk. Gamasutra published the GDC Radio program and full transcript in 2006. It runs through six audience questions, the last in two parts. The Vault listing names Rishi Bhattacharya. The signed handout, program publisher and transcript identify Brian Reynolds, whose attribution this archive follows. Page references use the PDF's page order. [Speaker credit, p. 6](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=6) · [Radio release](https://www.gamedeveloper.com/game-platforms/podcast-big-huge-games-reynolds-on-how-ai-enables-designers-) · [Vault metadata](https://www.gdcvault.com/play/1022851)

## From a two-tile buffer to a territorial border

Civilization II added a two-tile exclusion zone around cities. The computer could recognize when to ask visitors to leave and avoid cities at peace. A gap between the zones still allowed an ally to settle in the middle of an island the player considered theirs. Reputation had a similar information problem. If one neighbor could never learn about a violation witnessed by another, players quickly learned the limits of the world's memory. [Handout, p. 11](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=11)

An idea for Alpha Centauri came from Civilization's endgame replay, which colored tiles by proximity to cities. Making ownership visible during play also made it available to diplomacy. Two factions on the same continent might share a border or be separated by a common neighbor. Improving the information fed into a decision can change AI behavior without replacing its underlying algorithm. [Handout, upper p. 12](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=12) · [End-of-game map recollection](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=the%20very%20first%20Civilization)

In Rise of Nations, visible borders told players where they could build. Testers began spreading small towns early, claiming resources while creating more land to defend. The first AI struggled with the new strategy. Attrition and supply vehicles also depended on borders, requiring the computer to reason about assembling forces, waiting and keeping a group together. Early prototypes reveal both what players will try and whether opponents can perceive the resulting situation. [Handout, lower p. 12](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=12) · [Playtesters expand early](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=testers%20started%20to%20talk%20about%20this%20strategy)

## Can behavior introduce an unfamiliar character?

Players might know Caesar before starting a game but have no prior acquaintance with Alpha Centauri's Deirdre. She evaluates the environmental consequences of policies. Comments and alliances let players infer what matters to her. An archive test would compare different policies with similar environmental outcomes, then hold economic benefits roughly constant while reversing environmental impact. Can players predict her changed attitude? [Handout, p. 13](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=13) · [Deirdre's response to policy outcomes](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=For%20example%20Lady%20Deirdre)

Reynolds closes on procedural variation and consequential choices. In the Q&A he confirms that the developers used accelerated AI-only games to expose consequences of rules. How much tuning they could do still depended on meaningful iterations within the schedule. Automatic play can surface an unusual settlement pattern. A human can explain why an ally's behavior felt rude. [Audience questions](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-) · [Handout, pp. 14–15](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=14)

## Check two construction rules on 35 tiles

This exercise places cities at B3 and F3 on a 7 × 5 board. Use Manhattan distance, leave ties neutral, and compare a two-step radius with assigning each tile to its nearest city. These are test rules designed for exhaustive checking. [Open the interactive territory map](/labs/city-border/)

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

A1 is three steps from the western city and seven from the eastern city. It changes from neutral to west. D3 is two steps from each and stays neutral. If the map uses the new rule and the AI still reads the old one, **eight ownership values** disagree. For one western builder, only **four permissions** differ. Testing only city centers and the midline misses both errors. The Python assertions were run. A proposed UE greybox check is to enumerate all 35 cells and compare their color, the AI's owner query, and the permission returned to each side.
