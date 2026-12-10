---
title: "How Does FRU Turn One Player's Body into the Other Player's Platform?"
subtitle: The Kinect silhouette makes timing a shared problem between the person moving the character and the person revealing the terrain.
kind: Jam 作品分析
group: Global Game Jam 2014 · 布雷达
year: '2014'
categories:
- jams
- design
sourceAuthors:
- Through Games
- Christian Kokott
keywords: FRU, Kinect, silhouette, mask, co-op, Breda, A MAZE. Collider Award
status: 作者材料与获奖记录对读
sources:
- label: Developer’s project archive
  url: https://kokott.art/projects-fru-release.php
- label: UK National Videogame Museum · two-player rules
  url: https://thenvm.org/games/fru/
- label: A MAZE. · Collider Award history
  url: https://2025.amaze-berlin.de/awards-history/
- label: GGJ · project history
  url: https://globalgamejam.org/ggj-success-stories
---

In a two-player co-op session of FRU, one player grips the controller, ready to make the character leap, while their partner shifts posture in front of the camera. The partner's silhouette acts as a mask bridging two worlds, revealing platforms already pre-placed in the second layer so they become traversable pathways. Originally prototyped during Global Game Jam 2014, the commercial release utilized the Kinect depth camera on Xbox One. As the National Videogame Museum describes its two-player mode, both players share a single screen: one uses a controller to guide a girl wearing a fox mask, while the other stands before the Kinect, shaping the silhouette mask with their body. Following this single jump, we can trace how the two players divide their roles.

<span id="a-teammate-has-to-stand-in-the-shape-of-a-route" aria-hidden="true"></span>

## Using a Body Silhouette as a Mask Between Two Worlds

To see how a player's posture becomes traversable ground, look at how the UK National Videogame Museum outlines the two-player setup: one person controls a girl wearing a fox mask, while the other projects a body silhouette through Kinect to reveal platforms and create paths. [Museum’s description](https://thenvm.org/games/fru/) Developer Christian Kokott describes this silhouette as a mask between two worlds. [Developer’s project record](https://kokott.art/projects-fru-release.php)

Think of a foothold that is already sitting on a second layer behind the visible scene. On its own, the character cannot step onto it; the character player only gets to use that foothold when the other player's silhouette covers the exact spot. Rather than acting as passive scenery, the silhouette functions as a live boundary deciding which portions of the second layer become real enough to cross.

<span id="how-do-both-players-know-the-other-has-finished-moving" aria-hidden="true"></span>

## Why Both Players Need to Read Each Other's Timing

Because both players look at the same screen while controlling different halves of the interaction, each holds different real-time knowledge: the terrain player sees where their silhouette has arrived, while the character player knows when they intend to jump. If the terrain player shifts a hand away just before the character player lands, both may grasp the mask rule completely and still fail because their timing slips out of sync.

When designing comparable co-op levels, it helps to observe two separate conditions: whether a platform is actually available, which comes down to agreement between collision and visuals, and whether the other player realizes it is time to act by reading a shared signal off the screen.

To examine this cooperative rhythm without hardware, we can outline a tabletop paper exercise—one that our team has not yet conducted in practice. Fixed hidden platforms are drawn on a base sheet, while a piece of cardstock with a cutout hole simulates the silhouette mask; one participant moves the cardstock while the other moves a character token. The exercise can begin with unrestricted movement before introducing a shared rule to pause for a beat right before landing, allowing observers to note whether a missed jump stems from the platform not yet being revealed, the mask shifting away too soon, or one partner assuming the character has safely landed and withdrawing the mask prematurely. Throughout this process, only the mask moves, while the drawn platforms remain fixed in place. Because this paper exercise is strictly designed to test shared signals and handoff timing, it cannot measure actual Kinect recognition latency or physical range of motion, both of which require separate testing on the actual hardware.

If two failures look identical during the paper test, ask each participant separately where they expected the character to land and when they expected the jump to happen. The first answer checks how each person reads the level layout, while the second reveals how they read the handoff. Comparing those answers can show whether to signal a newly usable platform more clearly or slow down how quickly the mask can change.

<span id="prototype-release-and-award" aria-hidden="true"></span>

## From a 48-Hour Prototype to Commercial Release and Recognition

Official records from Global Game Jam trace the *FRU* prototype to Breda in 2014. Kokott records a 48-hour build for that prototype, followed by a commercial release on Xbox One in 2016. [GGJ project record](https://globalgamejam.org/ggj-success-stories) In A MAZE.’s official history, Through Games’ *FRU* is listed as the 2017 Collider Award recipient, a category spanning alternative controllers and interactive installations. [A MAZE. awards archive](https://2025.amaze-berlin.de/awards-history/)
