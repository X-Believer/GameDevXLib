---
title: How does Rain World show a creature struggling to climb?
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

A creature climbs a wall. A few legs reach ahead while others cling to their holds. Its body drops slightly, and you can almost guess which support it lost. The *Rain World* talk poses a practical question. Which information must actually move the body, and which details are there to help an observer understand that movement?

**Reading material.** This study compares the official 2016 GDC Animation Bootcamp recording with 489 English machine-transcript entries covering 00:02–29:09, including the closing questions on the physics implementation. Speaker names follow the GDC session record. [Official session](https://www.gdcvault.com/play/1023475/Animation-Bootcamp-Rainworld-Animation) · [Full transcript](https://dklassic.github.io/GDC-transcript/?v=sVntwsrjNe4)

In Rain World, a slugcat finds food and shelter in ruins and tunnels shared with hostile creatures. The talk follows one of those creatures, the many-armed Daddy Long Legs. Watching it move makes it easier to separate the central body, the tentacles in contact with a surface and the decorative movement along a curve. The developers give each of these a different job. [The conference session](https://www.gdcvault.com/play/1023475/Animation-Bootcamp-Rainworld-Animation)

## How can a tentacle keep working off screen?

The speakers separate a tentacle into layers. A terrain path tells it how to pass around a wall. A small number of physical points describe where it actually is, with distance constraints acting when adjacent points move too far apart or too close together. Additional bends and hanging details are drawn from those states. The dependency runs from physics to appearance. A decorative tendril can sway without pulling the gripping tentacle off course. When the camera moves away, the game can skip corresponding visual updates while keeping a basis for interaction with terrain. [From 08:00 · Simulation and appearance](https://www.youtube.com/watch?v=sVntwsrjNe4&t=480s)

## A leg needs to remember three positions

During the Daddy Long Legs walkthrough, the speakers separate three positions. The **ideal point** comes from the pose and may sit in midair. The search samples a nearby point each frame and keeps it as the **candidate** if it can grip the terrain and scores better. The leg reaches for a third point, its **committed target**. Once it has a grip, it stays planted until the body has moved far enough ahead to release it and use a new candidate. Feeding every promising point straight to the tip would let small improvements redirect the leg and obscure the moment it takes hold. [From 17:00 · Ideal point, candidate, and grip](https://www.youtube.com/watch?v=sVntwsrjNe4&t=1020s)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/rain-world-grip-en.webp" width="900" height="570" loading="lazy" decoding="async" alt="A new candidate appears while the leg holds its old grip. The body moves forward, the leg releases, and the candidate becomes the target.">
  <figcaption>Original schematic based on the talk. In the left panel, finding a candidate leaves the current grip in place.</figcaption>
</figure>

Support also explains weight. The speakers change the effect of gravity and motion toward the destination according to the number of tentacles touching terrain. Without support the creature falls. With several grips it moves more effectively. Smooth curves and extra tendrils dress the finished creature, while the support relationships remain. Seeing contact decrease just before the body drops gives the player a visible cause. [From 21:00 · Contact count and motion](https://www.youtube.com/watch?v=sVntwsrjNe4&t=1260s)

Watch one limb when there is a better candidate foothold. Finding it does not require releasing a limb already bearing weight. The body first has to move far enough that the old contact becomes a constraint. Check when one limb releases and whether the loss of support is visible in what the body does next.

## Draw the debug points before adding skin

Use one sphere and two lines in a UE graybox. On the same wall, display ideal, candidate, and locked points as the body moves slowly upward. Disable decoration and see whether a better candidate leaves the locked point stable. Detach the lines in sequence and see whether the body falls. Only then turn on smoothing and tip motion and compare the body paths. This order is an archive exercise. If enabling cosmetic motion changes the route, inspect the data dependency before adjusting elasticity.
