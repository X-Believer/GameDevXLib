---
title: "If a Snake Can Keep Moving After Hitting Itself, Is Its Body Still an Obstacle?"
subtitle: Changing one familiar failure rule turns the snake’s body into material for a spatial puzzle.
kind: Jam 作品分析
group: GMTK 2025 · Mark’s Favourites
year: '2025'
categories:
- jams
- design
sourceAuthors:
- emma
keywords: self-collision, snake, deformation, occupancy
status: 评委入选记录与作者说明对读
sources:
- label: Goop Snake · creator’s game page
  url: https://waeaves.itch.io/goop-snake
- label: GMTK 2025 · official category results
  url: https://itch.io/jam/gmtk-2025/results
---

<span id="a-familiar-input-produces-a-surprising-result" aria-hidden="true"></span>

## When Self-Collision Stops Ending the Run

You step into *Goop Snake* using the familiar arrow keys, expecting standard grid movement, only to watch the classic fail state disappear the moment your head pushes into your own body. Instead of terminating the run, the intersecting segments slide aside and rearrange the board into a new position worth inspecting, as you twist the snake around until it finally fits down the drain. Because shifting your own mass can quickly tangle a route, the creator also provides a dedicated reset key so you can immediately restart and test another line. [Creator’s game page](https://waeaves.itch.io/goop-snake)

<span id="what-should-the-first-corner-teach" aria-hidden="true"></span>

## Turning a Counterintuitive Rule into the First Lesson

When translating this mechanic into early level design, making self-contact optional easily backfires. Imagine building a tutorial stage with a straight path to the finish alongside a small recess where players are allowed to touch their own body: veteran Snake players may instinctively steer clear of that recess, clear the stage, and walk away completely unaware of the game's defining rule. In this archive’s alternative layout, the exit remains blocked until you deliberately bump into your own body once, keeping the displaced segments clearly in view so the mechanic teaches itself on the very first corner.

<span id="how-many-positions-share-the-same-head-coordinate" aria-hidden="true"></span>

## How Many Board States Share One Head Coordinate?

You can test the spatial weight of the snake's tail on a tabletop using five numbered counters: hold the counter representing the head still, arrange the remaining four into two distinct body shapes, and ask a playtester which segments the next step will displace. A player who tracks only the head while routing will struggle to diagnose their mistakes once the board grows more intricate. The same trap awaits anyone coding the underlying state logic—a save file, undo stack, or automated solver that stores only the head coordinate will falsely treat completely different board configurations as identical.

For context, *Goop Snake* was featured as one of several selections in Mark’s Favourites in 2025, and the mechanics analyzed here follow the creator’s public description. [Organizer’s results](https://itch.io/jam/gmtk-2025/results)
