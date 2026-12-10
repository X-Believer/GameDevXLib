---
title: "A Frame Takes 29 ms—How Many Steps Should Physics Take?"
subtitle: "Work through six uneven rendering frames with Glenn Fiedler’s Fix Your Timestep!, then use Epic’s documentation to separate the accumulator’s job from the engine’s physics substeps."
kind: "文章精读"
group: "游戏物理"
year: "2004"
categories: ["engine", "authors"]
sourceAuthors: ["Glenn Fiedler"]
status: "原文精读"
keywords: ["fixed timestep", "physics substepping", "fixed-step simulation", "accumulator", "interpolation", "Chaos", "Max Substeps", "determinism", "spiral of death"]
related: ["fiedler-snapshot-interpolation", "thorson-moving-platforms", "ue-gameplay-timer-cadence"]
sources:
  - label: "Glenn Fiedler · Fix Your Timestep! · full article"
    url: "https://gafferongames.com/post/fix_your_timestep/"
  - label: "Epic · Physics Sub-Stepping · settings, callbacks, and cost"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/physics-sub-stepping-in-unreal-engine"
---

<span id="what-does-a-hitch-change" aria-hidden="true"></span>

## What a Single Hitch Changes in a Simulation

Imagine pushing the exact same spring door twice with identical force, except on the second run a burst of dust particles stalls a single frame. If your code feeds each frame's raw elapsed time directly into the physics integrator, both runs may span one second of wall-clock time while taking completely different step sizes along the way—and even the exact spot where the door strikes its frame can shift. Glenn Fiedler uses this classic numerical sensitivity problem to cleanly separate numerical integration, simulation scheduling, and visual presentation. [Fiedler’s article](https://gafferongames.com/post/fix_your_timestep/)

When a long frame hits, developers generally choose between two scheduling strategies. One approach subdivides the long frame into smaller chunks and immediately simulates whatever short remainder is left over; the other advances strictly by a fixed timestep every time and carries any unused time forward into the next frame. While both methods can execute multiple physics steps during a hitch, only carrying the remainder guarantees that the integrator receives an identical timestep on every single call. That consistency makes recorded replays far easier to compare, though achieving true bit-for-bit determinism across different machines also requires controlling input sampling, operation order, and floating-point behavior. [“Semi-fixed timestep” and “Free the physics”](https://gafferongames.com/post/fix_your_timestep/)

<span id="work-through-six-rendering-frames" aria-hidden="true"></span>

## Working Through Six Rendering Frames by Hand

To see how time accumulation and state interpolation interact, consider a controlled one-dimensional exercise: the fixed physics timestep is set to 10 ms, and an object moves in a straight line starting from zero at a constant speed of one unit per millisecond. On each rendered frame, you add the frame's duration to the leftover time from the previous row, then execute as many whole 10 ms steps as that total will cover. To compute the drawn position in the final column, divide the new remainder by the fixed step size and use that fraction to linearly interpolate between the last two completed physics states.

| Frame duration | Steps this frame | Remainder | Latest physics position | Rendered position |
| ---: | ---: | ---: | ---: | ---: |
| 10 ms | 1 | 0 ms | 10 | 0 |
| 4 ms | 0 | 4 ms | 10 | 4 |
| 29 ms | 3 | 3 ms | 40 | 33 |
| 7 ms | 1 | 0 ms | 50 | 40 |
| 16 ms | 1 | 6 ms | 60 | 56 |
| 34 ms | 4 | 0 ms | 100 | 90 |

Taking the third display row with a 29ms frame time as a worked example, consider an object moving at a constant velocity of 1 unit per millisecond along one dimension under a fixed physics step of 10ms. Entering this frame with 4ms already in the accumulator, the 29ms frame delta brings the total to 33ms; the physics loop steps forward three full 10ms increments, leaving a 3ms remainder and producing the two most recently completed physical positions at 30 and 40. Using the interpolation factor alpha = 3 / 10 = 0.3 between these two snapshots, the renderer draws the visual frame at position 33.

Placing this output on the timeline clarifies the distinction between two different references: the rendered position 33 trails the latest physics sample 40 by 7 units, which reflects only the remaining 3ms fraction across the known interval rather than lagging behind the newest simulation state by a full step. Meanwhile, cumulative wall-clock time has reached 43ms, putting the object's true continuous progress at 43; it is this 10-unit gap between the rendered 33 and the real-time 43 that corresponds to one full fixed-step latency in this constant-speed case.

This trade-off is the deliberate cost of interpolating strictly between confirmed states rather than extrapolating into the future, and because the interpolated coordinate is purely a presentation-layer estimate, the display position 33 must never be written back into the physics state, or it will corrupt the baseline for the next simulation step.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/fixed-step-29ms-en.svg" width="720" height="420" loading="lazy" decoding="async" alt="Four milliseconds carry in and the frame adds 29. Physics advances three full steps, then the remaining three milliseconds place the display between 30 and 40.">
  <figcaption>Original diagram · Four milliseconds carry in and the frame adds 29. Physics advances three full steps, then the remaining three milliseconds place the display between 30 and 40.</figcaption>
</figure>

<span id="what-can-you-give-up-when-physics-falls-behind" aria-hidden="true"></span>

## What to Give Up When Physics Falls Behind

Fixed-timestep loops work smoothly until hardware load pushes simulation cost past real time—for instance, if simulating 10 ms of world time starts costing 13 ms of CPU time, the accumulated time backlog will grow indefinitely. Placing a hard cap on catch-up steps per rendered frame prevents a single update from stalling forever, but you still have to define a clear policy for whether to preserve excess time and when to let simulation time fall behind wall-clock time. A sharp follow-up question in technical interviews is to imagine pausing a debugger and resuming ten seconds later: if the game immediately attempts to simulate all ten seconds in one burst, how long must the player sit staring at a frozen screen before regaining control?

Try adding a "maximum two steps per frame" column to the exercise table above, working through it once while retaining the time backlog and a second time while discarding excess whole steps. Both policies will execute two steps on that 29 ms third row, yet they hand completely different amounts of leftover time to the fourth row. Writing down your explicit overload policy gives the team something concrete to inspect when diagnosing frame hitches, far more useful than simply noting that "physics runs at a fixed rate."

<span id="which-layer-should-you-inspect-in-unreal-engine" aria-hidden="true"></span>

## Which Layer to Inspect in Unreal Engine

In a production engine like Unreal Engine, Epic's Physics Sub-Stepping documentation outlines parameters such as maximum substep duration and maximum substep count, while noting that collision callbacks are dispatched to game logic only after substepping finishes—meaning a single rendered frame can deliver both begin-contact and end-contact notifications for the exact same pair of actors. [Epic on substep settings and callbacks](https://dev.epicgames.com/documentation/en-us/unreal-engine/physics-sub-stepping-in-unreal-engine) When building a physics-driven swinging door, log the render frame number, callback type, and door angle together so you can verify whether a hitch altered the underlying contact event or merely shifted its visual interpolation before tweaking physics settings. If every callback triggers an audio cue, you should also check how many sounds a single physical contact fires within that same frame.

Keep in mind that the table above represents a checked, one-dimensional exercise, whereas Unreal Engine applies its own internal subdivision rules and limits; investigating a specific engine version requires recording its actual settings and measuring runtime behavior directly. [Further reading on snapshot interpolation](/notes/fiedler-snapshot-interpolation/) Similarly, while network snapshot interpolation also blends between two states, its timeline is driven by server samples and a network buffer, whereas both endpoints in this local loop come straight from physics running on the same machine.
