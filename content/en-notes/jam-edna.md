---
title: "How Does Edna Change Who Acts With a Single Line of Sight?"
subtitle: When a visible statue can become your next body, doors and mirrors become tools for planning a route.
kind: Jam 作品分析
group: GMTK 2020
categories:
- jams
- design
year: '2020'
sourceAuthors:
- kcaze
- Varun Ramesh
keywords: line of sight, possession, statues, reachability, rewind
status: 榜单与作者说明对读
sources:
- label: Edna – Out of Sight, Out of Control · creator’s game page
  url: https://kz.itch.io/edna
- label: GMTK 2020 · official category results
  url: https://itch.io/jam/gmtk-2020/results
---

<span id="a-walkable-connection-and-a-visible-connection-are-different" aria-hidden="true"></span>

## When Traversal Follows a Sightline Instead of the Floor

Imagine crossing a castle when a lever sits high above you with no ladder or ledge in reach. In a standard platformer, that is a dead end, yet in *Edna*, the next foothold is often another body—if you can see a statue beside that lever, you can possess it directly. When a door blocks your view, you have to use your current body to find a switch first, and once that door opens, a statue across an impassable gap can immediately become your next legal move.

Designing around this rule requires separating walkable connections from visible connections. Walking and jumping depend on terrain geometry, whereas possession depends strictly on what the active statue can see. During a level review, draw one line for paths the current body can walk and use a second color for statues within its line of sight. Doors, switches, and mirrors all alter what those sightlines connect, so a level plan that maps only platform heights can easily miss an entire chain of jumps between bodies. [Creators’ game page](https://kz.itch.io/edna)

<span id="what-does-rewind-buy-the-player" aria-hidden="true"></span>

## What Does Rewind Buy the Player in a Sightline Puzzle?

Possessing a new statue frequently exposes a blind spot: once you switch bodies, you realize the target you planned to reach next is now hidden behind geometry from that new vantage point. That failed step is not wasted effort, because it reveals how occlusion works from the new position and teaches the player something concrete about the room.

*Edna*'s creators list both rewind and level skipping among the game's features. For puzzles built around predicting sightlines, letting players rewind lets an informed player revise a single step using the spatial clue they just uncovered. By contrast, forcing a full level restart after every experiment risks rewarding the memorization of an input sequence rather than an actual understanding of sightlines.

<span id="give-a-colleague-a-level-diagram-to-check" aria-hidden="true"></span>

## Checking Occlusion Logic With a Paper Diagram

Before building out full art or complex rooms, you can hand a colleague a minimal paper layout to test how readable your sightlines are:

1. Place statues A, B, and C on paper, then draw an obstacle so A can see B while C stays hidden until you possess B.
2. Hand that unmarked diagram to a tester and ask them to point out a legal first move.
3. On the next attempt, shift only the edge of the obstacle to see exactly where misreads happen.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/edna-sightline-en.webp" width="900" height="570" loading="lazy" decoding="async" alt="A wall blocks the view from A to C. You can see B from A, then C from B.">
  <figcaption>Archive paper level. Once you possess B, C becomes a visible target.</figcaption>
</figure>

If testers can explain the occlusion rules clearly on paper yet still miss the target in the playable prototype, the puzzle geometry is likely sound, and you should inspect target highlighting and input selection separately. In the 2020 competition results, *Edna* placed in the first Top Marks tier and eighth in Overall, which are listed as separate criteria. [Category results](https://itch.io/jam/gmtk-2020/results)
