---
title: "How does Factorio let you take an immediate step without racing the factory simulation ahead?"
subtitle: "Developmental logs use a sudden wall to clarify how local pending operations interact with deterministic simulations."
kind: "行业报道"
group: "Wube Software · Friday Facts"
year: "2015"
categories: ["industry", "engine"]
sourceAuthors: ["Tomas"]
keywords: "Factorio Friday Facts: Certainty, Lockstep, Delayed Hide, Multiplayer Synchronization, Local Prediction, Input Replay"
status: "原始开发日志专题研读 · Latency Hiding 与 Latency State，0.12 开发时期"
sources: [{"label": "Tomas · Friday Facts #83，Latency Hiding / Latency State", "url": "https://www.factorio.com/blog/post/fff-83"}]
---

In Factorio, players mine ore, lay conveyors, and use machines to turn raw materials into parts. In multiplayer, people working in different places still need to see the same factory. Suppose another player has just replaced the machine beside you as you try to open its panel. How long should your screen wait for the shared simulation to catch up? The development log uses that small action to explain why a smoothly running factory can still feel sluggish to operate.

## Should each item on the conveyor belt be moved, or should it be decided by the player?

In this log written for 0.12 development, Tomas explains why opening the machine panel during multiplayer can also be sluggish: all parties must apply player commands in the same order, and local inputs need to wait before taking effect. The entire factory is constantly changing, with a large number of objects moving on the conveyor belts, and frequently transmitting the entire world's state does not meet the requirements of the game at that time. The team instead focused on selecting a set of actions that players respond to most sensitively, including walking, opening interfaces, and placing entities, to improve their immediate feedback. [Author's Explanation of Determinism and Operation Delay](https://www.factorio.com/blog/post/fff-83)

## Another person just built a wall right in front of you.

You press forward and the local view can show a step immediately. When the agreed simulation advances, the client reapplies the pending input starting from the latest shared state. If your teammate’s wall is now present there, the same move stops at the wall. The correction may pull the character back on screen, using the positions of the wall and player. [Examples of Wall Building in the Latency State Section](https://www.factorio.com/blog/post/fff-83)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/factorio-local-prediction-en.svg" width="720" height="420" loading="lazy" decoding="async" alt="The local view shows forward movement first. Reapplying the same input from the shared state stops the player before the confirmed wall.">
  <figcaption>Original diagram · The local view shows forward movement first. Reapplying the same input from the shared state stops the player before the confirmed wall.</figcaption>
</figure>

## Recording a single button press as two moments

Use a two-person prototype to record the time from pressing a button until the first visible feedback is displayed, and the time when all participants confirm the action. First, move forward on an empty ground, then have the other person place obstacles in the way. Check whether the second attempt can return to a position where both parties agree, and which UI elements can be updated immediately during the waiting period. The original text also lists vehicle collisions as a more challenging option; the conclusions drawn from testing character walking cannot be directly used to ensure that cars and trains will perform well as well.
