---
title: "Why can an AI move closer to its goal and still take a more expensive path?"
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

In a stealth level, the exit is right behind a heavy door. Pushing it open takes nine seconds. Three corridor segments take only four. If a guard stops searching the moment it discovers the exit behind the door, it will pick the slower route every time. This example gives Patel’s tutorial two questions to answer. How should the search represent the door, and when can it declare that it has found the cheapest route?

Full text of the article published in 2014 *Introduction to the A\* Algorithm*Coverage map representation, breadth-first search, early exit, movement cost, heuristic methods, and final selection. The accompanying implementation page provides examples in C++. The door and corridor scenario mentioned below is an experiment created separately for this archive. [Original article](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## "Shortest" is defined by the diagram

Placing the exit directly in front of the player does not mean that the AI knows the door can be opened. Patel's first comparison diagram allows maps with different appearances to share a set of nodes and edges. This allows us to ask level designers: Does this door represent an action that requires time to complete, or is it an action that the player cannot take until they have obtained the key? The former can be represented by more expensive edges, while the latter requires determining whether this edge exists based on the player's state. If keys can be found along the way, "the same location, with key" and "the same location, without key" should even be two different search states. The latter statement is an application of the author's modeling principles in this article. ["Representing the map"](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## A direct edge is enough to expose errors that should have been caught earlier.

Let S be the starting point, G be the exit, and B and C be the two corners of the detour corridor. It takes 9 seconds to travel directly through the heavy gate; the three sides of the detour take 1, 2, and 1 seconds respectively. When the queue is expanded for the first time at S, G can be discovered. The current 9 seconds is just the first estimate and has not been compared with the detour yet. If "adding the target to the queue" is successfully completed, the search will stably generate an expensive route. The author places a general end check when extracting nodes from the queue, allowing the queue sorted by total cost to prioritize cheaper branches. ["Early exit" "Movement costs"](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

Assign coordinates (0,0), (0,1), (2,1), and (2,0) to S, B, C, and G, respectively. On these four sides, multiply the Manhattan distance by 1 second per grid cell to obtain a lower bound for the remaining time. Fix the same graph and neighbor order; only replace the basis for extracting nodes from the priority queue. Recompute the table locally to obtain the following results. The extraction order includes the target.

| sorting criteria | pull order | Cost of reaching G |
| --- | --- | --- |
| Estimated remaining time in hours | S, G | 9 seconds |
| Only consider the time already spent. | S, B, C, G | 4 seconds |
| Also consider g + h | S, B, C, G | 4 seconds |

A* In this example, no fewer nodes are selected than in Dijkstra's algorithm. The reason for this is that the answer remains 4, and on larger maps, there is a chance to reduce the expansion of irrelevant directions. Code review can address two questions: whether the cumulative cost is updated and re-queued when a cheaper predecessor is found? And whether the termination condition for reaching the goal matches the actual priority of the queue? The drag-and-drop wall demonstration in the original text clearly shows how greedy search can choose the wrong direction in front of obstacles. [Heuristic search、「The A* algorithm」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## When pricing the portal, heuristics should also be re-examined.

If the same door is later transformed into a portal that requires no waiting, long-distance travel can be achieved at low cost. The function originally estimated at one second per grid might overestimate the cost. At this point, the relationship between "the path is shorter" and "less time is required" has changed. A valid approach is to set h=0 to establish a baseline, and then design a new estimation with a clear lower bound. The test should compare the total travel cost, not just the length of the broken lines drawn during debugging. Even if both versions are optimal, the paths themselves may differ, as there can be multiple shortest paths. [The A* Algorithm](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

If the problem is about "the remaining time to reach the same exit after killing all monsters," it is also possible to run a Dijkstra algorithm from the exit in the reverse graph for multiple characters to query. For one-way gates, when constructing the reverse graph, the costs of the original edges are retained while the directions are reversed. This derivation utilizes the author's distinction between the requirements of "reaching a point" and "reaching all points." It does not handle situations where two characters block each other at the gate; local avoidance still requires another layer of behavior. [More](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## UE Exercise: Attributing Fault to a Lower Level When Making Mistakes

In debugging a level, place four Target Points and record the directed edges and elapsed time in a data table. First, verify the results of the 9 pairs of 4 points mentioned above. Then, have the AI character move along the nodes. Keep three columns of records for each round: the planned sequence of nodes, the cost of each edge, and the actual time taken by the character to pass through. Re-run the simulation only if the waiting time at the re-d gates changes; if the plan still chooses an old path, check the cache and refresh the edge weights; if the plan is correct but the movement is too slow, individually review the door opening behavior, the width of the door, and the turning actions.

Finally, disconnect all edges leading to G. Check whether attempting a backtrack to the predecessor still results in an "unreachable" condition. The previous table shows actual measurements for independent graph search; this UE level exercise still requires internal engine validation. [Author's C++ Implementation and Debugging Chapter](https://www.redblobgames.com/pathfinding/a-star/implementation.html)
