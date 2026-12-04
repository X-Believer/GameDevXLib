---
title: Two components read each other. Who gets this frame’s value first?
subtitle: Chris McEvoy’s Knockout City entity system uses mutual reads and deferred writes to distinguish scheduling order, visibility, and reproducible results.
kind: GDC 精读
group: GDC 2022
year: '2022'
categories:
- gdc
- engine
keywords:
- Knockout City
- Chris McEvoy
- Velan Studios
- Viper
- parallel entity systems
- component reads
- dependencies
- determinism
- deferred writes
- wait_order
- state history
- scheduling
speakers:
- Chris McEvoy
status: 全场转录精读
sources:
- label: GDC Vault · full session with English captions
  url: https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel
- label: Chris McEvoy · overview of Velan’s Viper engine and scripting
  url: https://medium.com/velan-studios/introducing-viper-273d41b8c507
related:
- gdc-2022
- gdc-2017-overwatch
- gdc-2018-rollback
---

A component moves a ball right by five units per second. Read its position, add the displacement, write it back. In *Knockout City* the position belongs to another component. Both could be processing the same event on different workers, and the position component might be changing its own state. Which value can a gameplay author count on reading: the previous simulation step, the update from this event, or a write the author just queued that nobody else can see? [12:00 · Example script](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_119.vtt)

**Reading material.** Chris McEvoy was the Velan Studios programmer maintaining this entity system. This study follows the 2022 GDC Vault recording’s English captions, including the live Q&A from 52:54 and the closing thanks near 60:00. The captions contain brief gaps and a few transcription errors. The player does not identify how they were produced. Timestamps follow the recording, and individual timestamp links open original English caption segments. McEvoy’s Viper overview supplies engine context. [Official session and speaker](https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel) · [52:54 · Q&A begins](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_528.vtt) · [Viper overview](https://medium.com/velan-studios/introducing-viper-273d41b8c507)

## Write down what a read promises

Knockout City is an online team dodgeball game built around passing, throwing, catching, and dodging. Imagine a catch attempt and an incoming ball during the same simulation step. The person implementing the catch has to know whether it tests the ball’s position from before or after that step’s movement. A replay after a network correction needs the same rule. This hypothetical play shows why parallel execution and rewind can affect a match you can see. [Velan Studios’ game overview](https://www.velanstudios.com/games?game=knockout-city) · [GDC session](https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel)

Many components can process one event simultaneously. Suppose A reads B. One appealing promise is that A will wait for B to finish the event and then see its value. Now let B also read A. If both insist that the other finish first, the event cannot complete. No network is needed for this problem to appear. [20:36 · Building a mutual read](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_205.vtt)

Velan’s runtime follows wait relationships to detect a cycle. When it must break one, it chooses by entity GUID, then component index within the same entity. The component selected to go first may read the other’s state from before the event. Repeating the same choice consistently does not imply that both sides saw fresh values. If gameplay genuinely requires simultaneous equations, choosing a deterministic winner does not solve them. [24:45 · What the first reader sees](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_247.vtt) · [25:21 · Stable tie-breaking](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_253.vtt)

## Why can C read its own edit before A can see it?

Writes across components go into a pending queue and are applied after all components finish **the current event**, a finer boundary than a rendered frame. If script C sets a value on B and immediately reads it back, reading shared state alone would return the old value. Viper first checks the current task’s own queued writes, letting C read what it just wrote. McEvoy clarifies in the Q&A that this look-ahead extends only to that task’s queue. [27:18 · Cross-component commit boundary](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_272.vtt) · [28:07 · Checking the pending queue](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_280.vtt) · [59:25 · Which queue is visible](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_593.vtt)

Imagine a light component updating its own brightness to 4. Indicator A reads 4. Knob C then sets the same property to 9 and reads 9 back. The write commits at the end of the event, making 9 the shared value for the next one. A log showing only “current brightness” can make A look faulty. Log **the reader, the event, and whether the write has committed**. The numbers are the archive’s example.

## How can the scheduler reduce waiting?

The scheduler records which component types tend to wait for which other types on a given event. When A really waits for B, raise A’s ordering value and lower B’s. Use that ordering to enqueue the next occurrence of the same event. This produces a queue more likely to avoid waits. As the Q&A makes clear, all tasks of type B need not finish before any task of type A can start. Individual components may still wait. A type-wide barrier would be a different implementation and would yield a different performance measurement. [38:36 · Learning the wait order](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_385.vtt) · [57:05 · Queue order versus execution](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_570.vtt)

Visibility also matters at entity creation. The creator needs to configure a new entity immediately, while other components should never accidentally discover one half initialized. Velan’s query knows who made the call. It can return completed entities and lets the creating component see its own in-progress entity early. Locking a global entity list can make access safe. It does not define the point at which registration should become visible to gameplay. [33:41 · Querying new entities](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_336.vtt)

## Work out two numbers before introducing worker threads

Give a plain Actor two values, A = 2 and B = 5. When the event fires, each component reads the other and sets its own value to that number plus one. For this exercise, those writes take effect immediately and no other writes intervene. A Blueprint graph or a plain C++ function on the game thread can reproduce all three outcomes from the read rules alone.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/knockout-event-order-en.webp" width="900" height="570" loading="lazy" decoding="async" alt="A runs first and yields 6, 7. B runs first and yields 4, 3. Reading the same snapshot yields 6, 3.">
  <figcaption>Archive exercise. In the first two rows, the component that runs second sees the update made by the first.</figcaption>
</figure>

| Read contract | A’s calculation | B’s calculation | Final (A, B) |
| --- | --- | --- | --- |
| Select A first to break the cycle | Old B is 5, giving 6 | New A is 6, giving 7 | (6, 7) |
| Select B first to break the cycle | New B is 3, giving 4 | Old A is 2, giving 3 | (4, 3) |
| Both read a pre-event snapshot | Old B is 5, giving 6 | Old A is 2, giving 3 | (6, 3) |

Assign fixed logical IDs. Reset to the same values and build one component list in A, B registration order and another in B, A order. First process registration order deliberately. The runs produce the first two outcomes. Then choose A by the lower logical ID. Both lists should give (6, 7). Finally let both calculate from one immutable input and commit both outputs together. Both lists should give (6, 3). This isolates a visibility contract. It does not benchmark a parallel scheduler.

Why keep the third row? Near the end McEvoy says that, given another chance, he would consider making cross-component reads default to the **previous simulation step**, which might suffice for many systems. A pre-event snapshot is a small experiment in that direction. A chain reaction that must propagate inside the current event would behave differently, so document that dependency in its interface. The team’s snapshot comparison tool likewise sets a specific scope: it replays one step and locates differing fields. McEvoy describes a same-machine replay guarantee. Cross-hardware bitwise agreement in floating-point arithmetic is a separate engineering goal. [43:57 · Replay comparison](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_439.vtt) · [45:14 · Same-machine scope](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_451.vtt) · [51:13 · A different default](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_511.vtt)
