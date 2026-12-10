---
title: "Between Responsiveness and Fairness: How Overwatch Handles Movement Prediction, Correction, and Hit Registration"
subtitle: A kill cam, an ice wall, and an invulnerability ability distinguish movement correction, hit feedback, and server-authoritative damage.
kind: GDC 精读
group: GDC 2017
categories:
- gdc
- engine
year: '2017'
keywords:
- Overwatch
- netcode
- ECS
- client prediction
- rollback
- network synchronization
- kill cam
speakers:
- Timothy Ford
status: 全场转录精读
related:
- gas-5
- gdc-2017
sources:
- label: GDC Vault session
  url: https://gdcvault.com/play/1024001/-Overwatch-Gameplay-Architecture-and
- label: GDC · official recording
  url: https://www.youtube.com/watch?v=W3aieHjyNvw
- label: Community-hosted machine transcript
  url: https://dklassic.github.io/GDC-transcript/?v=W3aieHjyNvw
---

In fast-paced first-person shooters, every millisecond between a player pressing a button and seeing a response on screen shapes the feel of the game. If a game client had to wait for a network packet to travel to the server and return with confirmation before letting a character jump or fire, even a few dozen milliseconds of latency would make standard controls feel sluggish, as if wading through mud. To solve this, modern multiplayer action games rely on client-side prediction: executing actions locally right away, then reconciling and correcting the game state once authoritative data arrives from the server.

In his GDC 2017 talk, Blizzard Lead Software Engineer Timothy Ford used Overwatch to discuss prediction, reconciliation, and cases where local hit feedback fails to receive server-side damage confirmation. Our editorial team reviewed the full English machine transcript of the official recording, spanning from the opening remarks to the Q&A wrap-up at roughly the 63-minute mark; while minor phrases are missing from the transcript, our analysis relies strictly on clearly locatable cases (note that although the official channel uploaded the video in 2019, the presentation belongs to the 2017 conference). [GDC session](https://gdcvault.com/play/1024001/-Overwatch-Gameplay-Architecture-and) · [Official recording](https://www.youtube.com/watch?v=W3aieHjyNvw) · [Time-coded transcript](https://dklassic.github.io/GDC-transcript/?v=W3aieHjyNvw)

<span id="the-server-confirms-a-frame-from-the-past" aria-hidden="true"></span>

## Client-Side Prediction and Movement Correction: Rewinding Without Losing New Inputs

To keep gameplay logic modular and maintainable, the Overwatch engineering team structured the simulation around decoupled functional modules (commonly known as an Entity Component System, or ECS, where data lives in components and logic runs sequentially through systems). In a multiplayer match, both the client and the server advance their own simulation ticks. Because network packets take time to arrive, the client’s local timeline always runs ahead of the latest authoritative state it receives from the server.

Consider Winston’s Jump Pack leap. A player presses the jump key locally, and the client immediately launches Winston into the air. A few frames later, however, an update arrives from the server indicating that on the server’s timeline, Mei had already frozen Winston before he ever left the ground. At that moment, the client must bow to the server’s authority and pull Winston back. [22:10–24:10 · Winston’s leap](https://www.youtube.com/watch?v=W3aieHjyNvw&t=1330s)

Pulling the character back is far more sophisticated than simply overwriting the screen with old coordinates. Within Overwatch’s simulation loop, the client might already be simulating tick 27 when it receives the server’s authoritative state for tick 17. Simply snapping the character’s visual position back to tick 17 would erase ten frames of subsequent player inputs, causing severe visual stuttering and unresponsive controls.

Instead, accurate correction relies on maintaining two distinct logs: a state history and an input history. Upon receiving tick 17’s authoritative state, the client looks up its own saved movement state from tick 17 and compares the two. If they match, the prediction was spot-on and nothing changes. If a divergence appears—such as the server ruling that the hero was frozen or blocked—the client rewinds its simulation state back to tick 17’s authoritative snapshot. It then takes the saved player inputs from tick 17 through tick 27 and rapidly re-simulates them locally, arriving at a corrected position for tick 27. [24:15–29:09 · Comparing and replaying](https://www.youtube.com/watch?v=W3aieHjyNvw&t=1455s)

This approach fixes past discrepancies while preserving the client's ability to keep accepting new player inputs uninterrupted. To minimize tiny discrepancies between client and server math, the team used fixed simulation timesteps and data quantization, decoupling rendering framerates from logic ticks so multiple simulation steps can run between two rendered frames. Even so, absolute determinism across all hardware configurations is never guaranteed, making state comparison and input replay the essential safety net. [56:53–58:35 · Simulation and render rates](https://www.youtube.com/watch?v=W3aieHjyNvw&t=3413s)

<span id="a-kill-cam-exposes-a-global-variable" aria-hidden="true"></span>

## State Isolation and Write Timing: Keeping Multi-World Simulations and Rendering Clean

Managing inputs and state becomes even trickier when a single client must run multiple independent simulations at once. Overwatch’s Kill Cam feature, for instance, requires the client to simultaneously maintain two separate simulation worlds—the live ongoing match and the historical replay—with the replay world fed directly by a saved network stream from the server.

Early in development, the team stored player input states inside functional systems and read them via global accessors. Introducing the Kill Cam immediately exposed a flaw in this setup: a global "current input" lacked clear ownership, risking cross-contamination between the live match and the replay world. To decouple the systems and establish clean boundaries, the team moved input data into a per-world singleton component. The input system writes hardware actions into that specific world's component, and the command system later reads it during its own update to generate network commands for the server. [09:21–14:48 · Input and the replay world](https://www.youtube.com/watch?v=W3aieHjyNvw&t=561s)

Beyond ownership, the timing of data writes and reads heavily impacts both visual accuracy and performance. When multiple weapons fire simultaneously, projectiles striking walls and floors generate bursts of impact decals. If every weapon module spawned visual effects the instant it detected a collision, side effects would scatter across the codebase and rendering budgets would easily spiral out of control. To prevent this, the team introduced a deferred collection pattern: weapon collisions merely record surface contact data, while a dedicated system consumes those records right before rendering. This centralizes global rules, such as letting large scorch marks overwrite smaller bullet holes, enforcing effect budgets, and clearing backlogs. [18:27–21:36 · Surface effects](https://www.youtube.com/watch?v=W3aieHjyNvw&t=1107s)

However, deferring writes is not a universal solution. The team initially tried deferring entity creation as well, only to find that downstream systems running later in the same frame could not see the newly requested entities, causing logic bugs. They ultimately had to move entity creation back to an earlier execution point. Ultimately, every system design must answer a fundamental question: Who is the consumer of this written data, and what is the latest point in time they must see it? [45:14–46:11 · Entity lifetime](https://www.youtube.com/watch?v=W3aieHjyNvw&t=2714s)

<span id="why-can-a-blood-effect-appear-without-a-change-in-health" aria-hidden="true"></span>

## Why Local Hit Effects Don't Always Equal Server Damage

Understanding movement correction and execution order clarifies why shooters occasionally display blood splatters or hit sparks locally without reducing the enemy’s health bar. This discrepancy stems from two separate pipelines operating on different data at different stages: local client presentation and server-side bounded hit lag compensation.

When an owning client corrects its own movement, it replays its own past inputs. Conversely, when the server evaluates whether a shot landed, it reconstructs the target scene as the shooter saw it at the moment of firing—a process known as hit lag compensation. The server must rewind not only enemy character positions, but also moving map geometry like doors, platforms, and payloads; even though these objects cannot take damage, their historical positions can block a line of fire. [34:44–37:16 · Rewinding the shot](https://www.youtube.com/watch?v=W3aieHjyNvw&t=2084s)

Crucially, a ray intersecting a target's rewound hitbox does not automatically deduct health. Actual damage resolution depends on separate checks for team affiliation, target vulnerability, and active ability states. During his GDC talk, Timothy Ford highlighted two classic scenarios where local hit feedback occurs without server-confirmed damage:

Between 41:08 and 41:21 of the official talk recording, Timothy Ford uses an ice wall example to illustrate mismatched firing origins. As the ice wall lifts the shooter upward, the client still assumes it is firing from ground level, whereas the server simulates the shot from the shooter's actual, elevated position. Because the two ends calculate different firing origins, the client initially renders blood splatter locally, but the server does not confirm any hit damage.

Last-Millisecond Ability State Changes: Hanzo fires an arrow, and the client predicts a direct hit on Reaper, triggering local hit visuals. Yet at the exact moment the arrow arrives on the server, Reaper activates Wraith Form and becomes invulnerable. Because Reaper’s vulnerability status changed before server resolution, the server rejects the damage. [38:54–42:14 · Two apparent hits](https://www.youtube.com/watch?v=W3aieHjyNvw&t=2334s)

Furthermore, to prevent high-latency players from pulling opponents who have already ducked safely behind cover back into their crosshairs, the team capped the maximum time window for hit lag compensation (a specific balance threshold chosen for Overwatch rather than a universal constant) and required certain hit effects to wait for server confirmation before playing. Hit lag compensation is ultimately a bounded, approximate compensation mechanism—not an unconditional, pixel-perfect reconstruction of everything on the shooter's screen.

<span id="an-unreal-engine-test-for-a-reproducible-prediction-error" aria-hidden="true"></span>

## Practical Takeaway: Testing Your Prediction Boundaries in UE and GAS

While Timothy Ford’s presentation detailed architectural trade-offs inside Overwatch’s custom engine, the same diagnostic principles apply directly to modern teams working in Unreal Engine and its Gameplay Ability System (GAS)—though Overwatch’s behaviors should never be mistaken for built-in guarantees provided out of the box by GAS.

To isolate shooter position divergence from target state divergence when local hit feedback yields no actual damage, we propose an unexecuted UE/GAS control exercise. This planned test will repeat two control groups under both normal network conditions and an artificially simulated 120ms latency—note that 120ms is strictly a chosen test parameter here, rather than a latency cap, a rewind limit, or a universal constant from the talk. Specific procedures, logging, and verification methods are detailed in the following sections.

Isolating Shooter Position Corrections: Keep the target stationary and permanently vulnerable, while introducing external forces or elevation shifts right as the shooter fires to force a client-server position mismatch. For each shot, log the local input timestamp, the first local visual feedback frame, the server’s hit ruling, and the shooter’s position and firing timestamp on both ends.

Isolating Target State Tag Transitions: Lock both the shooter and target in fixed positions to eliminate spatial error, then toggle an invulnerability Gameplay Tag on the target immediately before and after the fire input is pressed. Record the same per-shot timeline, paying close attention to the target’s active tags at the exact tick the server resolves damage.

Simply counting misses cannot tell these two failures apart: the first test requires comparing client and server shooter coordinates and firing timestamps to debug movement reconciliation, while the second inspects ability tag replication order and server resolution priority. Teams should also use these tests to verify rollback or cancellation rules for local visual cues when the server rejects a hit, and ensure a single server confirmation never triggers more than one health deduction. Ultimately, your game's true prediction boundaries depend on your own Gameplay Abilities, projectile replication, and damage execution code.
