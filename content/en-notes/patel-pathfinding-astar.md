---
title: "Why Does AI Still Take the Expensive Route When the Goal Looks Closer?"
subtitle: "Reading Amit Patel's A* Introduction: Using a four-node door and corridor diagram, verify the game rules, search order, and actual movements separately."
kind: "文章精读"
group: "Red Blob Games"
categories: ["design", "engine", "authors"]
sourceAuthors: ["Amit Patel"]
keywords: ["A*", "AStar", "pathfinding", "Game AI", "Dijkstra", "Image Search", "heuristic", "Red Blob Games"]
status: "原文精读"
related: ["gdc-2009", "gdc-2013"]
sources: [{"label": "Amit Patel · Introduction to the A* Algorithm (including interactive diagrams and code)", "url": "https://www.redblobgames.com/pathfinding/a-star/introduction.html"}, {"label": "Companion implementation index · Implementation of A*", "url": "https://www.redblobgames.com/pathfinding/a-star/implementation.html"}]
---

In a stealth level, the exit can sit right behind a heavy door. Pushing it open takes nine seconds, while three corridor segments take only four. If a guard stops searching the moment it spots the exit behind the door, it will pick the slower route every time. This archive reads Patel's 2014 *Introduction to the A\* Algorithm* across map representation, breadth-first search, early exit, movement cost, heuristics, and final selection, using the companion C++ implementation page for reference and a separate door-and-corridor experiment built for this archive. [Original article](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

<span id="shortest-is-defined-by-the-diagram" aria-hidden="true"></span>

## "Shortest" Is Defined by the Graph

Placing the exit directly in front of the player does not mean the AI knows the door can be opened. Patel's first comparison diagram lets maps with different appearances share one set of nodes and edges, which helps level designers ask early whether a door is a time-costing action or an action the player cannot take until obtaining a key. The former fits a higher-cost edge, whereas the latter depends on player state to decide whether the edge exists; if keys can be picked up along the way, "same location, with key" and "same location, without key" should even be separate search states, applying the author's modeling principles in this article. ["Representing the map"](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

<span id="a-direct-edge-is-enough-to-expose-errors-that-should-have-been-caught-earlier" aria-hidden="true"></span>

## A Single Direct Edge Exposes Premature Exit Bugs

Let S be the start, G the exit, and B and C the two corners of the detour corridor. Going straight through the heavy door takes 9 seconds, while the three detour edges take 1, 2, and 1 seconds in order. Expanding S for the first time already discovers G, yet those 9 seconds are only a first estimate before comparing against the detour. Treating "adding the goal to the queue" as a completed return reliably produces an expensive route; placing the general goal check when popping a node from the queue lets a total-cost-ordered queue examine cheaper branches first. ["Early exit" "Movement costs"](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

Assign coordinates (0,0), (0,1), (2,1), and (2,0) to S, B, C, and G. Across these four edges, multiplying Manhattan distance by 1 second per cell gives a lower bound on remaining time. Holding the graph and neighbor order fixed and changing only the priority queue's pop criterion, a local recomputation including the goal in the pop order yields the table below.

| sorting criteria | pull order | Cost of reaching G |
| --- | --- | --- |
| Estimated remaining time in hours | S, G | 9 seconds |
| Only consider the time already spent. | S, B, C, G | 4 seconds |
| Also consider g + h | S, B, C, G | 4 seconds |

Here A* pops no fewer nodes than Dijkstra's algorithm. It still holds up because the cost remains 4 seconds and larger maps can cut irrelevant-direction expansions. Code reviews can check two points: whether a cheaper predecessor updates cumulative cost and re-queues the node, and whether the goal termination condition matches the queue's actual priority, while the original article's draggable-wall demo shows how greedy search can pick the wrong direction around obstacles. [Heuristic search、「The A* algorithm」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

<span id="when-pricing-the-portal-heuristics-should-also-be-re-examined" aria-hidden="true"></span>

## Re-Examine Heuristics When a Door Becomes a Portal

If that same door later becomes a zero-wait portal enabling low-cost long-distance travel, a 1-second-per-cell estimate can overestimate cost as the link between shorter distance and lower time shifts. One testable workflow is setting h=0 as a baseline, designing a new heuristic with a clear lower bound, and comparing total travel cost rather than only debug polyline length, since tied shortest paths can still differ even when both versions are optimal. [The A* Algorithm](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

For "remaining time from every spawn point to the same exit," running Dijkstra once from the exit on the reverse graph serves multiple queries, keeping original edge costs while reversing directions for one-way doors. This follows the author's split between "one point" and "all points" needs, without handling two characters blocking each other at a doorway, which requires a separate local-avoidance layer. [More](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

<span id="ue-exercise-attributing-fault-to-a-lower-level-when-making-mistakes" aria-hidden="true"></span>

## Isolate Faults by Layer in an Unreal Level Exercise

Place four Target Points in a debug level and record directed edges and seconds in a data table. First verify the 9-versus-4 result, then have an AI character move along the nodes while logging three columns per run: planned node sequence, configured edge costs, and actual traversal time. When re-running after changing heavy-door wait time, check caches and edge-weight refreshes if the plan still takes the old path, or inspect door-opening behavior, doorway width, and turning motions separately if the plan is right but movement lags.

Finally, disconnect all edges into G and verify that returning "unreachable" does not still try to backtrack predecessors. The earlier table reflects standalone graph-search measurements, whereas this Unreal level exercise still awaits in-engine verification. [Author's C++ Implementation and Debugging Chapter](https://www.redblobgames.com/pathfinding/a-star/implementation.html)
