---
title: "How Does Rain World Make You See a Creature Struggling to Climb?"
subtitle: Build Daddy Long Legs from a dot and tentacles to separate its destination, physical support, and the details that make its weight readable.
year: '2016'
kind: GDC 精读
group: GDC 2016
categories:
- gdc
- design
speakers:
- Joar Jakobsson
- James Therrien
keywords:
- Rain World
- procedural animation
- grip points
- contact
- off-screen simulation
- behavior readability
- Daddy Long Legs
status: 全场转录精读
sources:
- label: GDC · official recording
  url: https://www.youtube.com/watch?v=sVntwsrjNe4
- label: GDC Vault · session and speakers
  url: https://www.gdcvault.com/play/1023475/Animation-Bootcamp-Rainworld-Animation
- label: English machine transcript of the recording
  url: https://dklassic.github.io/GDC-transcript/?v=sVntwsrjNe4
related:
- gdc-2016
- gdc-2015-foddy-physics
---

Watch a creature scale a wall: a few limbs reach forward while others stay planted on their holds. When its body dips slightly, you can almost tell which support just gave way. The two speakers from *Rain World* start from this simple observation to unpack a practical engineering question: in procedural animation, what data must actually drive movement, and what details exist purely to help an observer read that movement?

This cross-check compares the official GDC 2016 Animation Bootcamp recording against 489 English machine-transcript entries covering 00:02–29:09, including the closing Q&A on physics implementation, with speaker names verified against the GDC session record. [Official session](https://www.gdcvault.com/play/1023475/Animation-Bootcamp-Rainworld-Animation) · [Full transcript](https://dklassic.github.io/GDC-transcript/?v=sVntwsrjNe4)

In *Rain World*, you control a slugcat scavenging for food and shelter through ruins and pipes shared with hostile predators. The talk centers on one of those predators—the many-armed Daddy Long Legs, whose limbs are autonomous rather than player-controlled. Watching its footage becomes much clearer once you separate three distinct layers: the central body, the few tentacles actively touching a surface, and the decorative motion rippling along a curve. The developers assign each layer a completely separate job. [The conference session](https://www.gdcvault.com/play/1023475/Animation-Bootcamp-Rainworld-Animation)



## How Can a Tentacle Keep Working Off Screen?

To decouple physical simulation from visual rendering, the speakers divide each tentacle into discrete layers. At the base, a terrain path guides the tentacle around walls. Above that, a small set of physical points tracks where the limb actually is, applying distance constraints whenever adjacent points drift too far apart or bunch too close together. Additional bends and hanging details are drawn strictly from those underlying states.

This architecture enforces a one-way dependency from physics to appearance. A decorative tendril can sway convincingly on screen without ever pulling the load-bearing tentacle off course. That contract also saves performance: when the camera moves away, the game can skip corresponding visual updates while keeping the creature's terrain interactions intact. [From 08:00 · Simulation and appearance](https://www.youtube.com/watch?v=sVntwsrjNe4&t=480s)



## A Leg Needs to Remember Three Positions

Breaking down how the Daddy Long Legs grips surfaces, the speakers separate a foot's target into three distinct positions:

* **Ideal point:** Calculated directly from the current body pose, this point may sit in midair.
* **Candidate point:** Each frame, the search samples a nearby spot and updates the candidate if it can grip terrain and scores higher.
* **Committed target:** The third position that the limb actually reaches toward and locks onto.

Once a tentacle takes hold, it remains planted on its committed target until the body moves far enough ahead to warrant releasing it and adopting a new candidate. Feeding every incremental improvement straight to the tip would make the leg constantly redirect mid-air, obscuring the exact moment it catches weight. [From 17:00 · Ideal point, candidate, and grip](https://www.youtube.com/watch?v=sVntwsrjNe4&t=1020s)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/rain-world-grip-en.webp" width="900" height="570" loading="lazy" decoding="async" alt="A new candidate appears while the leg holds its old grip. The body moves forward, the leg releases, and the candidate becomes the target.">
  <figcaption>Original schematic based on the talk. In the left panel, finding a candidate leaves the current grip in place.</figcaption>
</figure>

The sense of physical weight relies on an equally legible cause-and-effect loop. The speakers scale both gravity and propulsion toward the destination based on how many tentacles are currently touching terrain. With zero support, the creature drops; with multiple grips, it climbs far more efficiently. Smooth curves and extra tendrils dress up the finished creature, but the exact same support relationships govern the motion underneath. Seeing surface contacts drop right before the body dips gives the player an immediate, visible cause. [From 21:00 · Contact count and motion](https://www.youtube.com/watch?v=sVntwsrjNe4&t=1260s)

You can trace these three positions clearly by watching a single slip. Finding a superior candidate foothold does not trigger an immediate release of a weight-bearing limb. Instead, the body must travel far enough that the old contact turns into a physical constraint that needs to be dropped. When reviewing footage, track the exact frame a limb lets go, then watch whether the body visibly dips from temporarily losing that point of support.



## Draw the Debug Points Before Adding Skin

To verify this setup in your own prototype, this archive recommends building a minimal test in a UE graybox using just one sphere and two lines:

1. **Test the core logic bare:** On a single wall segment, render the ideal, candidate, and locked points while moving the sphere slowly upward. Keep all cosmetic motion disabled and verify that an improving candidate leaves the locked point completely stable.
2. **Verify support-driven gravity:** Detach the two lines from the wall one after another and confirm that the sphere drops right after losing contact.
3. **Layer on visuals and compare paths:** Enable curve smoothing and tip sway last, then compare the body's trajectory with cosmetics toggled off versus on.

If enabling cosmetic motion alters the route the body takes, inspect your data dependencies to ensure they remain strictly one-way before tuning tentacle elasticity.
