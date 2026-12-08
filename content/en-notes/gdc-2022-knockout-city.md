---
title: "Two Components Read Each Other: Who Gets This Step’s Value First?"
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

A component moves a ball right by five units per second—seemingly a matter of reading position, adding displacement, and writing it back. In *Knockout City*, position lives in another component, both may handle the same event across worker threads, and the position component could be modifying its own state at that moment. When gameplay code issues a read, does it receive the value from the prior simulation step, an update from the current event, or a write the current task just queued that no other code can see yet? [12:00 · Example script](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_119.vtt)

**Reading scope** Chris McEvoy was the Velan Studios programmer maintaining this entity system. This article reads through the English captions on the official 2022 GDC Vault recording, including the live Q&A starting at 52:54 and closing thanks near 60:00; the captions have brief gaps and occasional transcription errors, and the player does not state how they were generated. Timestamps match the recording scrubber, timestamp links open the corresponding original English caption segments, and McEvoy’s Viper overview provides engine background. [Official session and speaker](https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel) · [52:54 · Q&A begins](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_528.vtt) · [Viper overview](https://medium.com/velan-studios/introducing-viper-273d41b8c507)

<span id="write-down-what-a-read-promises" aria-hidden="true"></span>
## State Read Promises Before Parallelism and Rewind

*Knockout City* is an online team dodgeball game centered on passing, throwing, catching, and dodging. Picture a catch attempt meeting a moving ball on the same simulation step: the catch logic needs to know whether it checks the ball’s position before or after that step’s movement, and replaying the step after a network correction requires the exact same rule. That hypothetical scenario illustrates why parallel execution and state rewind affect visible match behavior. [Velan Studios’ game overview](https://www.velanstudios.com/games?game=knockout-city) · [GDC session](https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel)

When many components process one event concurrently, having component A read component B might naturally suggest waiting for B to finish the event before A reads B’s value. Adding the reverse requirement—B also reads A—creates a mutual wait that prevents the event from completing, even before networking enters the picture. [20:36 · Building a mutual read](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_205.vtt)

Velan Studios’ runtime walks wait edges to detect cycles. When it has to break a cycle, it selects by entity GUID first, then by component index within the same entity. Whichever side goes first can read the other’s state from before the event. Consistent tie-breaking does not mean both sides see fresh values, and if gameplay truly requires simultaneous equations, picking a deterministic winner will not solve them. [24:45 · What the first reader sees](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_247.vtt) · [25:21 · Stable tie-breaking](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_253.vtt)



<span id="why-can-c-read-its-own-edit-before-a-can-see-it" aria-hidden="true"></span>
## Why a Task Sees Its Own Edit Before Others Do

Cross-component writes go into a pending queue and apply after all components finish the current event, a finer boundary than a rendered frame. If gameplay script C sets a value on B and immediately reads it back, reading shared state alone returns the stale value; Viper checks the current task’s own queued writes first, allowing C to read what it just queued. McEvoy clarifies in the Q&A that this look-ahead applies only to that task’s own queue. [27:18 · Cross-component commit boundary](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_272.vtt) · [28:07 · Checking the pending queue](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_280.vtt) · [59:25 · Which queue is visible](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_593.vtt)

Picture a light panel to see the difference: a brightness component sets its own value to 4, indicator A reads 4, and control knob C then sets the same property to 9 and reads 9 back. Only after the event commits does the shared value become 9 for the next event. A debug log printing only a single "current brightness" can make A look faulty, whereas useful logging records the reader, the event, and whether the write has committed; these numbers come from the archive’s worked example.

Entity creation follows the same visibility discipline. A spawner needs to configure a new entity right away, while other components should never stumble onto a half-initialized entity. Velan’s query API knows the caller: completed entities can be returned, while an entity still being constructed is visible early only to its creating component. Locking a global entity list makes container access safe, yet it does not define when registration becomes visible to gameplay. [33:41 · Querying new entities](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_336.vtt)

<span id="how-can-the-scheduler-reduce-waiting" aria-hidden="true"></span>
## Ordering Queues and Testing Rules on One Thread

The scheduler tracks which component types frequently wait on which other types for a given event. When A genuinely waits on B, raising A’s sort key and lowering B’s orders future enqueues for that event so waits are less likely. As the Q&A notes, all tasks of type B do not need to finish before any task of type A starts, and individual components can still wait; turning that hint into a type-wide synchronization barrier would be a different design with different performance numbers. [38:36 · Learning the wait order](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_385.vtt) · [57:05 · Queue order versus execution](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_570.vtt)



## Work out two numbers before introducing worker threads

Before bringing in worker threads, work out the numbers on a single thread. In a plain Actor, set A and B to 2 and 5; when the event fires, each component reads the other and sets its own value to that reading plus one, with self-writes taking effect immediately and no other writes occurring. A Blueprint or plain C++ function on the game thread reproduces the resulting differences from the read rules alone.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/knockout-event-order-en.webp" width="900" height="570" loading="lazy" decoding="async" alt="A runs first and yields 6, 7. B runs first and yields 4, 3. Reading the same snapshot yields 6, 3.">
  <figcaption>Archive exercise. In the first two rows, the component that runs second sees the update made by the first.</figcaption>
</figure>

| Read contract | A’s calculation | B’s calculation | Final (A, B) |
| --- | --- | --- | --- |
| Select A first to break the cycle | Old B is 5, giving 6 | New A is 6, giving 7 | (6, 7) |
| Select B first to break the cycle | New B is 3, giving 4 | Old A is 2, giving 3 | (4, 3) |
| Both read a pre-event snapshot | Old B is 5, giving 6 | Old A is 2, giving 3 | (6, 3) |

Assign fixed logical IDs to A and B, reset to the same initial values, and build component lists in A-then-B and B-then-A registration orders. Running registration order first produces the first two outcomes; picking A first by lower logical ID yields `(6, 7)` for both lists; computing from a shared read-only input and committing both outputs together yields `(6, 3)` for both lists. These checks isolate visibility semantics rather than benchmarking a parallel scheduler.

The third row remains relevant for what it points toward. Near the end of the talk, McEvoy says that if building the system again, he would consider defaulting cross-component reads to the previous simulation step, which could suit many gameplay systems, and the pre-event snapshot in the table is a small experiment along those lines. Chain reactions that must propagate within the same event behave differently and belong in the interface contract. The team’s snapshot comparison tool likewise scopes its guarantee to replaying a step and flagging differing fields on the same machine, whereas cross-hardware bitwise floating-point agreement is a separate engineering goal. [43:57 · Replay comparison](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_439.vtt) · [45:14 · Same-machine scope](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_451.vtt) · [51:13 · A different default](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_511.vtt)
