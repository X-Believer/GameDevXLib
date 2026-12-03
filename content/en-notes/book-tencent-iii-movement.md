---
title: Movement starts as soon as the stick moves. Who decides where it stops?
subtitle: Separate stick input, lockstep commands, and the rendered position in a MOBA, then trace the handoff between ordinary movement and a dash.
kind: 章节研读
group: 腾讯游戏开发精粹 · 第三卷
categories:
- books
- engine
sourceAuthors:
- 腾讯游戏
keywords: MOBA, lockstep, immediate visual feedback, client prediction, simulation tick, render interpolation, ability movement
status: 授权电子版第一章选节研读
sources:
- label: WeRead · Chapter 1
  url: https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4
- label: Copyright page and editorial board
  url: https://weread.qq.com/web/reader/04132db0813ab9574g0183d6
related:
- book-tencent-fixed-point
---

## One stick movement arrives at two different times

With network latency, the player moving the stick already knows where they want to go. Other clients learn which simulation tick owns that input only after the server assigns it to a tick. In Chapter 1’s lockstep model, the server distributes the commands it received for each tick to every client. Given the same initial state and rules, each client can advance the simulation consistently. Changing the local combat position just to get an early start can make it disagree with positions computed elsewhere from the same tick’s inputs. [Chapter 1, Sections 1.1–1.2](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4)

The book gives presentation its own position, facing direction, and animation state. One copy of the stick input goes to the server and another reaches the local presentation immediately. On the next rendered frame, the character can already start or stop moving. Networked gameplay still waits for its assigned tick. Presentation can read the simulation, while the simulation alone determines synchronized state. The player gets prompt feedback and clients can still reproduce the combat outcome. The authors identify a condition that makes this approximation workable: characters in a top-down MOBA occupy relatively little screen space, allowing some tolerance for small positional differences. [Chapter 1, Sections 1.2.2–1.3.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4)

## Start the dash where the player sees it and finish where the simulation does

Suppose the rendered character has already reached x = 12 while the synchronized simulation is at 10. An ability now dashes from the simulation position 10 to 18. Playing the full eight-unit displacement from the visible position would reach 20, followed by a snap back to 18. A two-unit difference at the start has become a conspicuous correction at the end.

This archive’s numerical example illustrates Section 1.3.2. Keep the visible starting point at 12 and use the simulation destination, 18, as the visual endpoint. Over the same ability duration, the simulation travels 8 units and the presentation travels 6. In this one-dimensional, constant-speed example, the rendered speed is three quarters of the simulated speed. The paths meet at the end. In a general case the presentation direction must also be recalculated from the actual visual starting point. The book’s approach anticipates ordinary movement locally and lets the simulation drive the ability. [Chapter 1, Section 1.3.2](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4)

The reason movement stops also matters to animation. When an ability sends a stop signal, immediately playing idle can flash an extra pose between the run and the skill. The book lets the ability take over the animation and distinguishes stopping the current step from temporarily disallowing further movement. The latter must suppress new stick-driven presentation until the restriction ends. A single stop event cannot express that entire interval. [Chapter 1, Section 1.3.2.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4)

## What to measure in a practice project

Have a character run straight, release the stick during a turn, and transition from running into a movement ability. Keep three timestamps for each case: the stick change, the first visible response, and the tick when the corresponding command takes effect. Plot both trajectories. Measure start-up latency separately from the position jump as the ability ends. This is a proposed debugging method for the archive. Even when the average error is small, one jump at the end can stand out.

The chapter discusses an experiment with 200 ms of artificial uplink delay. The handoff between movement and skills still produces discrepancies. This provides a reproducible poor-network condition to try with your own hardware, frame rate, and network model. The study uses the November 2024 edition from the Publishing House of Electronics Industry, ISBN 9787121489402. It covers Sections 1.1, 1.2, 1.3.1, and the stopping and displacement cases in 1.3.2, with Section 1.5 and the experimental discussion after Figure 1.12 cross-checked. The copyright page credits Tencent Games. The editorial page lists contributors to the volume without assigning individuals to this chapter. [Chapter and experiment discussion](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4) · [Edition and credits](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6)
