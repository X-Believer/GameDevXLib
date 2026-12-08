---
title: "How Factorio Lets Characters Step Immediately Without Outrunning the Factory"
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

Picture yourself in a Factorio multiplayer session walking up to open a machine's panel just as a teammate elsewhere replaces that machine. How long should your screen wait for shared confirmation before opening it? When players act in different parts of the map while keeping the same factory in sync, that small interaction helps explain why an orderly, smoothly running factory can still feel sluggish to respond.

<span id="should-each-item-on-the-conveyor-belt-be-moved-or-should-it-be-decided-by-the-player" aria-hidden="true"></span>

## Choosing Sensitive Actions Instead of Syncing Every Belt Item

In a development log written for Factorio 0.12, Tomas explains why opening a machine panel in multiplayer can feel sluggish: every participant must apply player commands in the same order, so local inputs have to wait before taking effect. Because the factory is constantly changing with many items moving along conveyor belts, frequently sending the entire world state did not fit the game's requirements at that time. Instead, the team chose a set of actions that players notice most sensitively—walking, opening interfaces, and placing entities—to improve their immediate feedback first. [Author's Explanation of Determinism and Operation Delay](https://www.factorio.com/blog/post/fff-83)

<span id="another-person-just-built-a-wall-right-in-front-of-you" aria-hidden="true"></span>

## Stepping Locally First and Replaying Against Shared State

Take walking forward: pressing the move key can show a step on the local view right away. Once the agreed simulation advances a step, the client reapplies pending inputs starting from the latest shared state. If a teammate's wall is now present in that shared state, the same forward command stops the character at the wall, which may pull the character back on screen using the positions of the wall and player. [Examples of Wall Building in the Latency State Section](https://www.factorio.com/blog/post/fff-83)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/factorio-local-prediction-en.svg" width="720" height="420" loading="lazy" decoding="async" alt="The local view shows forward movement first. Reapplying the same input from the shared state stops the player before the confirmed wall.">
  <figcaption>Original diagram · The local view shows forward movement first. Reapplying the same input from the shared state stops the player before the confirmed wall.</figcaption>
</figure>

<span id="recording-a-single-button-press-as-two-moments" aria-hidden="true"></span>

## Logging Two Timestamps in a Prototype and Bounding Vehicles

A two-person prototype can turn a single button press into two recorded moments: the time from pressing the button to the first visible feedback, and the time when all participants confirm the action. One way to test this is to walk forward on open ground first, then have the other person place an obstacle in the way, checking whether the second attempt returns to a position both sides agree on and which UI elements can update immediately while waiting. The log also notes vehicle collisions as a tougher candidate; conclusions from testing character walking cannot be directly used to guarantee that cars and trains will behave well too.
