---
title: 'Seven frames of history inside one frame budget: rollback at NetherRealm'
subtitle: Prediction stabilized the rhythm of local input, but left the CPU to catch up on history before the next picture.
kind: GDC 精读
group: GDC 2018
year: '2018'
categories:
- gdc
- engine
keywords:
- NetherRealm
- 8 Frames in 16ms
- rollback
- determinism
- fighting games
- input delay
- Mortal Kombat X
speakers:
- Michael Stallone
status: 全场转录精读
sources:
- label: GDC · official recording
  url: https://www.youtube.com/watch?v=7jb0FOcImdg
- label: Original conference slides
  url: https://media.gdcvault.com/gdc2018/presentations/Stallone_Michael_8FramesIn16ms.pdf
- label: Community-hosted machine transcript
  url: https://dklassic.github.io/GDC-transcript/?v=7jb0FOcImdg
related:
- gdc-2018
- gas-5
---

**Reading material.** Michael Stallone describes replacing the network model after *Mortal Kombat X* shipped. This study follows the full English machine transcript through the final questions about PC performance and save size, around 59:27, and cross-checks the timelines and save strategy against the conference slides. The implementation figures belong to this two-player, peer-to-peer, 60 Hz fighting game. [Official recording](https://www.youtube.com/watch?v=7jb0FOcImdg) · [Conference slides](https://media.gdcvault.com/gdc2018/presentations/Stallone_Michael_8FramesIn16ms.pdf) · [Transcript](https://dklassic.github.io/GDC-transcript/?v=7jb0FOcImdg)

In an online fighting game, two players press buttons on separate machines. An input can arrive after the local simulation has already advanced. Lockstep waits before proceeding. A rollback system can proceed using a provisional input and restore a replayable earlier state when the actual input disagrees. Michael Stallone describes one particular implementation. Keep simulation, transmission and rendering on separate lines to see where its sixteen-millisecond budget goes. [Conference slides](https://media.gdcvault.com/gdc2018/presentations/Stallone_Michael_8FramesIn16ms.pdf)

## Players practice a rhythm

In the lockstep version, both machines needed the controller inputs for a frame before advancing it. When remote delay varied, so did the interval between a local press and the move coming out. A practiced combo could require a new rhythm in every match. The replacement kept three fixed frames of input delay, advanced the simulation, and rolled back up to seven frames when needed. Stable delay helped practice transfer across matches. The trade-off was occasionally showing a remote pose that turned out to be wrong. [03:00–11:59 · Input delay and prediction](https://www.youtube.com/watch?v=7jb0FOcImdg&t=180s)

“Eight frames” means seven historical updates plus the current one. Intermediate results feed subsequent simulation. Only the final picture is rendered. If hit detection reads a hand bone, skipping IK during resimulation can change the hit. If particles are visual only, replaying them fully seven times can waste time or cause visible jumps. Trace which data the next gameplay step consumes and which data only needs to be ready for drawing. The team kept gameplay-relevant state deterministic and chose when to recompute effects according to the visual continuity each object needed. [12:00–18:59 · Where the budget goes](https://www.youtube.com/watch?v=7jb0FOcImdg&t=720s) · [43:00–47:45 · Procedural systems and IK](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2580s)

## Why can one fewer save make the game faster or slower?

The peers exchange controller input. The latest historical frame with both inputs known makes a reliable recovery point. Always saving it limits worst-case save cost. If several following predictions prove right, repeatedly restoring this older point still incurs unnecessary resimulation. The team later spent spare time saving speculative states, favoring frames close to the confirmed one. A speculative save becomes useful once incoming inputs validate the earlier predictions. Stallone reports roughly 30% fewer rollbacks, especially those forced when an old confirmed frame approached the edge of the history window. That is a reduction in rollback count. It cannot be read directly as a frame-time saving. [30:00–31:40 · Confirmed saves](https://www.youtube.com/watch?v=7jb0FOcImdg&t=1800s) · [41:20–43:24 · Speculative saves](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2480s)

## Was the stress test too harsh, or did it predict a live problem?

The team made a switch that rolled back seven frames and replayed them on every frame. Internal QA found real inputs much smoother because people rarely change their buttons every frame. In public testing, however, one peer really could remain at maximum rollback depth for an extended period. Longer frame times widened the gap between peers, making the next rollback deeper and the next frame slower. The team adjusted the leading peer’s pace to bring them together. The stress test measured a cost ceiling. Telemetry explained how often the live game reached it and why. [36:48–41:40 · Testing and peer drift](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2208s)

In a diagnostic replay, mark when an input actually arrived locally and the first simulation frame that used a different prediction. The distance gives a replay depth. Time spent doing that work still depends on the cost of state operations and simulation. Logging both makes it possible to discuss a frame-time spike separately from the count of rollbacks.

## Find the first divergence in an Unreal Engine prototype

In a minimal two-player match, record both players’ inputs by frame, their arrival frames, the random seed, and the build. Replay identical inputs offline twice. Deliver all inputs on time in one run and a single block three frames late in the other. On each confirmed frame, compare both characters’ positions, action phases, health, and random state. The first discrepancy before or after hit detection narrows the search more than the final health difference does.

Add just one visual effect, such as a block spark. Resimulate the same historical frame and watch for duplicated spawning, sound, or flicker while verifying that authoritative health and action phase still agree. Stallone’s offline replays made it possible to insert new checkpoints and investigate again because they reproduced arrival timing as well as inputs. If your prototype is not yet deterministic, first find why identical input sequences diverge. [42:54–45:46 · Isolating divergence](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2574s)
