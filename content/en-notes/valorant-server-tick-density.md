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

In VALORANT, a defender can hold a corner while an attacker swings into view. Both clients need timely positions from the server. Riot set the server simulation to 128 updates a second partly for this reason. That raised a hosting problem. Running more matches leaves less CPU time for each one, but a match in the middle of a firefight still has to finish the next tick on time.

## The frame interval is related to the clock, and CPU time should also be allocated for other tasks.

Riot engineer Brent Randall started with an update rate of 128 times per second, with each round lasting approximately 7.8125 milliseconds. The team calculated by assuming one physical core handles three matches, resulting in about 2.60 milliseconds per match. They then allocated 10% for the operating system, scheduling, and other software on the same machine, reducing the target time per match to approximately 2.34 milliseconds. This was the engineering budget under the deployment conditions, measuring the processing time consumed per frame for a simulated match. [Target Derivation](https://www.riotgames.com/en/news/valorants-128-tick-servers)

## Why do we need to fill the entire machine with something that runs quickly?

A test session can enjoy cache resources that would otherwise be shared among neighbors. After deploying over a hundred instances for stress testing, the team observed changes in single frame times as the load increased. Further investigation revealed issues with shared cache and memory access. Another optimization comes from the game rules: there is a birth barrier during the purchase phase, which the original text discussed as a way to eliminate server-side animations. When determining such changes, it is necessary to know which judgments the server needs to ensure, as well as how many sessions are currently in this phase across the entire machine. [The purchasing phase and full system load testing](https://www.riotgames.com/en/news/valorants-128-tick-servers)

## Draw two curves for your exclusive service

Using the same test map and the same set of inputs, we first increased the number of active characters in each game session gradually, then fixed the content of a single session and increased the number of instances on the same machine. Both experiments recorded the average and highest frame times, and noted the firefights, waiting times, and turnovers. If jitter occurred only when multiple people were playing together, we prioritized checking shared resources and scheduling. If a single firefight timed out immediately, we first identified the subsystem that was most expensive during the firefight phase.
