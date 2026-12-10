---
title: "A VALORANT server tick lasts 7.81 ms. Why budget just 2.34 ms for one match?"
subtitle: "Server frame rate, the number of races that can be handled by a single core, and operating system overhead—all these factors need to be combined to create a comprehensive performance budget."
kind: "行业报道"
group: "Riot Games · 工程师手记"
year: "2020"
categories: ["industry", "engine"]
sourceAuthors: ["Brent Randall"]
keywords: "VALORANT 128 tick server CPU frame time, performance budget, multi-instance, shared cache, load testing"
status: "工程师原文专题研读 · Tick 预算、子系统与整机压测"
sources: [{"label": "Brent Randall · VALORANT’s 128-Tick Servers", "url": "https://www.riotgames.com/en/news/valorants-128-tick-servers"}]
---

In tactical shooters, server performance directly shapes how fair a gunfight feels—especially when holding angles or peeking, where the server must advance positional hit registration without delay. As Brent Randall noted in a 2020 Riot engineering post on VALORANT's 128-tick servers, server tick rate is an integral component of overall latency; while higher frequency tightens the processing window, it cannot be said that 128-tick eliminates network latency.

<span id="the-frame-interval-is-related-to-the-clock-and-cpu-time-should-also-be-allocated-for-other-tasks" aria-hidden="true"></span>

## Breaking Down the Budget: From 7.8125 ms to 2.34 ms

Running at 128 updates per second leaves a strict wall-clock deadline of 1000 / 128 = 7.8125 ms per frame. However, under the deployment constraints of that era, this 7.8125 ms window was not an entire CPU budget for a single match to spend on game logic. With a target density of 3 matches per physical core (7.8125 / 3 ≈ 2.60 ms) and a 10% headroom reserved for the OS, scheduling, and other background software, the actual target budget narrowed down to roughly 2.34 ms per match. [Target Derivation](https://www.riotgames.com/en/news/valorants-128-tick-servers)

<span id="why-do-we-need-to-fill-the-entire-machine-with-something-that-runs-quickly" aria-hidden="true"></span>

## Full-Machine Load and Rule-Based Optimization Boundaries

During isolated single-match testing, a game process can monopolize CPU caches that would otherwise face contention from neighboring instances. When the Riot team scaled up to over a hundred instances on a single machine, they observed shifts in per-match frame times, prompting deeper inspection of shared caches and memory access patterns. Single-instance optimization simply cannot replace real-world density testing.

Beyond low-level tuning, game rules themselves offer cost-saving opportunities: during the buy phase, spawn barriers keep players separated, and the original post discussed disabling server-side animations during this window. Still, this is not a blanket rule—engineers must account for the server's authoritative responsibilities and know how many co-located matches are in that phase simultaneously, rather than assuming dedicated servers can always disable animations or that animations have no bearing on hit detection. [The purchasing phase and full system load testing](https://www.riotgames.com/en/news/valorants-128-tick-servers)

<span id="draw-two-curves-for-your-exclusive-service" aria-hidden="true"></span>

## A Dedicated Server Profiling Drill (Pending Empirical Runs)

Drawing from these lessons, we can outline a profiling exercise that has yet to be run on our current project. Using the same map and deterministic inputs, the test proceeds in two stages: first by gradually increasing active characters within a single match, and second by holding single-match load constant while scaling up co-located instances on the same host. Throughout the runs, both average and high-percentile frame times should be recorded alongside phase annotations for gunfights, waiting periods, and round transitions.

If frame budgets are exceeded during isolated gunfights, investigation should start with expensive subsystems active in that phase; if jitter only emerges under multi-instance density, shared resources and OS scheduling become the primary suspects. These patterns serve as diagnostic clues to narrow down bottlenecks rather than definitive proof of a single root cause like cache contention.
