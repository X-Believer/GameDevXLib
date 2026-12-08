---
title: "Inside | Signaling Safe Windows with Light and Occlusion"
subtitle: "Inside often places a rope, a mechanism and a possible threat in the same side-on frame. Running, jumping and grabbing are easy to understand. The challenge is distinguishing what is happening in the environment. Read its lighting as information and a visually restrained game reveals how much instruction its imagery carries."
kind: "游戏鉴赏"
group: "TGA 提名档案"
categories: ["game-appreciation", "design"]
status: "机制与评论"
sourceAuthors: ["Playdead"]
year: "2016"
award:
  name: "Game of the Year"
  winner: false
keywords: "TGA 2016 Inside Use light and occlusion to show a safe moment"
sources:
  - label: "Nomination record · Game Developer · The Game Awards 2016 nominees"
    url: "https://www.gamedeveloper.com/business/the-game-awards-lists-i-titanfall-2-i-and-i-overwatch-i-among-2016-goty-nominees"
  - label: "Reporting · Game Developer · Video: How Playdead rendered the unique visuals of Inside"
    url: "https://www.gamedeveloper.com/programming/video-how-playdead-rendered-the-unique-visuals-of-i-inside-i-"
  - label: "Review · PC Gamer · Inside review"
    url: "https://www.pcgamer.com/inside-review/"
---

[Nomination record](https://www.gamedeveloper.com/business/the-game-awards-lists-i-titanfall-2-i-and-i-overwatch-i-among-2016-goty-nominees)

<span id="the-boy-running-out-of-the-woods" aria-hidden="true"></span>

## Starting from the Escape at the Forest Edge

In the side-view puzzle platformer Inside, a boy flees out of the woods and into a series of heavily guarded buildings. The player operates with a compact vocabulary of verbs—running, jumping, grabbing, and dragging—leaving visual sightlines, audio cues, and the consequences of detection to explain how the world works.

What looks at first glance like a simple traversal problem often splits into two distinct questions. You have to identify a spot where the boy can physically stand, and you have to judge how long that spot will remain safe. The observations below focus on the kinds of encounters introduced during the game’s early and middle stretches rather than its conclusion.

<span id="use-light-and-occlusion-to-show-a-safe-moment" aria-hidden="true"></span>

## Slicing a Crossing into Rhythms with Beams and Cover

When a sentry’s spotlight sweeps across a corridor, the edge of the beam defines both the hazard zone and the shadow where you can wait. Repetition, stark lighting, and physical occlusion work together to communicate the underlying rule without interrupting the player's observation.

When approaching a sweeping beam, a reliable approach is to pause near the edge of cover and watch two full passes to gauge the window before the light turns back. Use the first opening to slip behind a crate, wait there until the beam looks away again, and take the next gap to sprint for the door.

Here, the crate and the wall establish clear safe positions, while the moving beam measures how long it is safe to step outside them. A single long crossing breaks down into a sequence of short dashes, turning basic platforming into an exercise in reading timing.

<figure class="appreciation-diagram">
  <img src="../../labs/game-appreciation/tga-2016-inside-en.webp" width="960" height="336" loading="lazy" decoding="async" alt="Notice the beam → Read its rhythm → Reach cover">
  <figcaption>Original diagram by GameDevXLib</figcaption>
</figure>

<p><a class="game-gallery" href="https://playdead.com/press/">View full-size game screenshots · Playdead · INSIDE screenshots (official press archive) ↗</a></p>

<span id="make-visual-hierarchy-part-of-the-puzzle" aria-hidden="true"></span>

## Making Visual Hierarchy Part of the Puzzle

Effective environmental cues focus attention on a small set of testable changes so players can verify what they have actually learned. If every prop is highlighted, or if the relevant motion blends into background noise, careful observation degrades into trial and error. When testing this kind of visual signaling, a practical check is to ask a new player why they believed a particular passage was safe to cross.

Muted color values leave ample room for key silhouettes and movement to read clearly. You can track a distant threat while still locating the boy’s feet the moment you need to move. A consistent light cycle lets you predict what comes next before committing to an input. Once a player masters reading that cycle, however, repeating the exact same composition loses its tension; subsequent encounters need a fresh decision, such as putting the cover in motion or attaching a new cost to pausing in places that were previously safe.

<span id="reporting-and-critical-reception" aria-hidden="true"></span>

## Pairing Rendering Control with Encounter Pacing

Looking at how these visuals are built, Game Developer covered Playdead’s GDC presentation detailing local volumetrics and lighting components that artists can tune separately. [Reporting · Game Developer · Video: How Playdead rendered the unique visuals of Inside](https://www.gamedeveloper.com/programming/video-how-playdead-rendered-the-unique-visuals-of-i-inside-i-) From a critical perspective, PC Gamer noted the palpable menace of the sentry spotlights while pointing out that an extended underwater sequence feels less varied. [Review · PC Gamer · Inside review](https://www.pcgamer.com/inside-review/)

Taken together, these accounts highlight a clear division of labor: rendering tools give the team fine-grained control over the image, while encounter pacing determines when that control delivers something new for the player to read.
