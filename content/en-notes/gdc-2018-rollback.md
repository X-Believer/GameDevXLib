---
title: "Fitting Seven Frames of History into a Single-Frame Budget: NetherRealm’s Rollback Netcode"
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

In a 60 Hz, two-player peer-to-peer online fighting game, every frame has roughly sixteen milliseconds to finish its work, yet remote button presses frequently arrive after the local simulation has already moved ahead by several frames. Reflecting on replacing the networking model after *Mortal Kombat X* shipped, engineer Michael Stallone walked through how the team transitioned to a rollback architecture. This account draws on the full English machine transcript of Stallone’s talk—including the closing Q&A on PC performance and save sizes around the 59:27 mark—and cross-checks the timelines and save strategy against the original conference slides, with all implementation figures tied to this 60 Hz, two-player peer-to-peer system [Official recording](https://www.youtube.com/watch?v=7jb0FOcImdg) · [Conference slides](https://media.gdcvault.com/gdc2018/presentations/Stallone_Michael_8FramesIn16ms.pdf) ·. [Transcript](https://dklassic.github.io/GDC-transcript/?v=7jb0FOcImdg)

To see where those sixteen milliseconds actually go, it helps to lay out simulation, input transmission, and rendering on three separate lines. Under the older lockstep model, the engine had to wait for remote inputs before advancing the simulation; a rollback system instead steps forward using provisional inputs and restores an earlier replayable state whenever incoming data contradicts what was predicted. [Conference slides](https://media.gdcvault.com/gdc2018/presentations/Stallone_Michael_8FramesIn16ms.pdf)

<span id="players-practice-a-rhythm" aria-hidden="true"></span>
## Fixed Input Delay and Protecting Combo Rhythm

Fighting game players build muscle memory around consistent button timing. In the original lockstep build, both machines had to collect controller inputs for a given frame before advancing it, meaning that whenever remote network latency fluctuated, the interval between pressing a button locally and seeing the move execute shifted right along with it. A combo practiced offline could effectively demand a different input rhythm in every online match.

The updated network model kept a fixed three frames of input delay, allowed the local simulation to advance ahead of remote confirmation, and rolled back up to seven frames when corrections were required. Locking in that delay window made practice far easier to transfer from one match to the next, at the cost of occasionally displaying a provisional remote character pose on screen before the real input arrived to correct it. [03:00–11:59 · Input delay and prediction](https://www.youtube.com/watch?v=7jb0FOcImdg&t=180s)

## Eight Logic Steps Inside One Rendered Frame

Fitting seven frames of history into one frame budget means executing seven historical resimulation steps plus one current frame update—eight simulation steps in total—while rendering the final picture only once. Intermediate results exist strictly to feed the next simulation step rather than the display pipeline. [12:00–18:59 · Where the budget goes](https://www.youtube.com/watch?v=7jb0FOcImdg&t=720s)

Making eight updates fit inside sixteen milliseconds starts with mapping data dependencies: identifying which state variables govern the next gameplay rule check and which ones only need to be ready right before drawing. If hit detection reads the position of a character’s hand bone, skipping inverse kinematics (IK) during historical resimulation can alter whether an attack connects; conversely, if a particle effect is purely cosmetic, replaying it in full seven times burns frame budget and can introduce visible jumps. The team therefore preserved strict determinism for all gameplay-relevant state while deciding when to recompute visual effects based on the visual continuity each object required. [43:00–47:45 · Procedural systems and IK](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2580s)

<span id="why-can-one-fewer-save-make-the-game-faster-or-slower" aria-hidden="true"></span>
## Speculative Saves: Trading Spare Budget for Shallower Rollbacks

Because the two peers exchange only controller inputs over the network, the most recent historical frame for which both players’ inputs are known serves as a reliable recovery point. Saving exclusively at that confirmed frame minimizes worst-case per-frame save overhead, but when several subsequent predictions turn out to be right, rolling all the way back to that older confirmed point still forces unnecessary resimulation.

To reduce that redundant work, the team spent spare frame time saving speculative states, prioritizing frames located close to the confirmed boundary. Once incoming remote inputs confirm that the earlier predictions held up, those speculative snapshots become valid, closer starting points for future corrections. Stallone reported roughly 30% fewer rollbacks after adding speculative saves—particularly easing rollbacks triggered when an aging confirmed frame approached the edge of the history window—though that figure measures a drop in rollback count rather than a direct reduction in total frame time [30:00–31:40 · Confirmed saves](https://www.youtube.com/watch?v=7jb0FOcImdg&t=1800s) ·. [41:20–43:24 · Speculative saves](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2480s)

<span id="was-the-stress-test-too-harsh-or-did-it-predict-a-live-problem" aria-hidden="true"></span>
## Stress Testing, Feedback Loops, and Pacing the Leading Peer

To probe worst-case performance, the team built a toggle that forced the engine to roll back seven frames and replay them on every single frame. Internal QA found actual play far smoother than that synthetic benchmark because human players rarely change their button inputs on every consecutive frame. Public testing, however, surfaced a surprise: in live matches, one peer really could remain pinned at maximum rollback depth for an extended stretch.

Once triggered, that condition fed on itself: longer frame times widened the execution gap between the two machines, forcing the next frame into an even deeper rollback and slowing it down further. The team resolved this by adjusting the leading peer’s pacing so the two simulations would converge again. In hindsight, the synthetic stress test successfully established an upper cost ceiling, while live telemetry was still required to show how often real matches hit that ceiling and why. [36:48–41:40 · Testing and peer drift](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2208s)

When diagnosing spikes in a replay, it is useful to mark both the local frame when a remote input actually arrived and the first simulation frame that had advanced using a wrong prediction. The distance between those two points defines the replay depth, whereas the wall-clock time spent clearing it also depends on the individual costs of state copying and single-step simulation. Logging depth and frame-time cost separately prevents teams from assuming rollback counts alone reflect actual per-frame load.

<span id="find-the-first-divergence-in-an-unreal-engine-prototype" aria-hidden="true"></span>
## Isolating the First Divergence in an Unreal Engine Prototype

To reproduce and isolate similar synchronization bugs in an Unreal Engine prototype, start with a minimal two-player match and record both players’ inputs by frame, their local arrival frames, the random seed, and the build identifier. Run the exact same input log offline twice: deliver all inputs on time in the first pass, and delay a single block input by three frames in the second. At each confirmed frame, compare both characters’ positions, action phases, health, and random state; pinpointing whether the first discrepancy appears before or after hit detection narrows down the root cause far more effectively than looking at the final health difference.

Once core simulation state matches cleanly, add a single visual element—such as a block spark—and repeatedly resimulate the same historical frame to check for duplicated particle spawns, stacked audio, or flickering while verifying that authoritative health and action phases remain aligned. Stallone’s offline replay workflow allowed engineers to insert new checkpoints and re-run investigations specifically because it reproduced input arrival timing alongside the inputs themselves; if a prototype is not yet deterministic, the first priority is finding why two runs with identical inputs diverge locally. [42:54–45:46 · Isolating divergence](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2574s)
