---
title: "A frame takes 29 ms. How many physics steps should run?"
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

## What does a hitch change?

Push a spring door twice with the same force and let a dust effect stall one frame on the second run. If the integrator receives each frame’s elapsed time directly, both runs may cover one second while taking different steps along the way. Even the point where the door strikes the frame can change. Fiedler uses the numerical problem to separate integration, scheduling and presentation. [Fiedler’s article](https://gafferongames.com/post/fix_your_timestep/)

One approach breaks a long frame into smaller pieces and immediately simulates the short remainder. Another advances by the same fixed step every time and carries unused time forward. Both can execute several steps in a long frame. Carrying the remainder gives the integrator a consistent step size, which makes replays easier to compare. Bit-for-bit agreement across machines also depends on input sampling, operation order, and floating-point behavior. [“Semi-fixed timestep” and “Free the physics”](https://gafferongames.com/post/fix_your_timestep/)

## Work through six rendering frames

In this exercise, the timestep is 10 ms and an object moves in a straight line from zero at one unit per millisecond. For each row, add the frame duration to the time left over, then run as many whole steps as it will cover. To draw the object, divide the new remainder by the step size. Use that fraction to interpolate between the last two **completed** physics states.

| Frame duration | Steps this frame | Remainder | Latest physics position | Rendered position |
| ---: | ---: | ---: | ---: | ---: |
| 10 ms | 1 | 0 ms | 10 | 0 |
| 4 ms | 0 | 4 ms | 10 | 4 |
| 29 ms | 3 | 3 ms | 40 | 33 |
| 7 ms | 1 | 0 ms | 50 | 40 |
| 16 ms | 1 | 6 ms | 60 | 56 |
| 34 ms | 4 | 0 ms | 100 | 90 |

The third row is worth doing by hand. The previous frame left 4 ms. Add 29 ms to get 33 ms, enough for three steps. The last two known positions are now 30 and 40. With three-tenths of a step left, the renderer draws 33. By then 43 ms of real time have passed. Interpolating between known endpoints places the picture one fixed step behind. If you write that smoothed position back into the physics state, it becomes the starting point for the next simulation step.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/fixed-step-29ms-en.svg" width="720" height="420" loading="lazy" decoding="async" alt="Four milliseconds carry in and the frame adds 29. Physics advances three full steps, then the remaining three milliseconds place the display between 30 and 40.">
  <figcaption>Original diagram · Four milliseconds carry in and the frame adds 29. Physics advances three full steps, then the remaining three milliseconds place the display between 30 and 40.</figcaption>
</figure>

## What can you give up when physics falls behind?

Suppose 10 ms of simulated time costs 13 ms of CPU time. As long as that remains true, the backlog grows. A cap on catch-up steps keeps a single update from growing indefinitely. You still need a policy for whether to preserve excess time and when to let simulation time fall behind. A good interview follow-up is to pause the debugger and resume ten seconds later. If the game immediately tries to simulate all ten seconds, how long must the player wait to regain control?

Try adding a two-step cap to the table. First retain the backlog, then repeat the calculation while discarding excess whole steps. Both policies execute two steps in the third row. They can give the fourth row different amounts of time to work with. Writing down the overload policy gives you something concrete to check when diagnosing a hitch.

## Which layer should you inspect in Unreal Engine?

Epic’s Physics Sub-Stepping documentation describes the maximum substep duration and maximum substep count. Collision callbacks reach game logic after substepping finishes, so a single rendered frame can contain both begin-contact and end-contact notifications for the same pair. With a swinging door, log the render frame number, callback type, and door angle. You can then check whether a hitch changed the contact or only its appearance before adjusting physics settings. If every callback plays a sound, count how many sounds a single contact produces within the same frame. [Epic on substep settings and callbacks](https://dev.epicgames.com/documentation/en-us/unreal-engine/physics-sub-stepping-in-unreal-engine)

The table is a checked, one-dimensional exercise. UE applies its own subdivision rules and limits. To investigate a specific engine version, record its settings and measure what it actually does. Network snapshot interpolation also uses two states, but their timing comes from server samples and a network buffer. Here, both endpoints come from physics on the same machine. [Further reading on snapshot interpolation](/notes/fiedler-snapshot-interpolation/)
