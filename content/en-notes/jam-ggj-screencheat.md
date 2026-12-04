---
title: How do players read a map from someone else’s quarter of the screen in Screencheat?
subtitle: Color zones, building silhouettes, and local landmarks give Samurai Punk’s split-screen maps several scales of spatial clues.
kind: Jam 作品分析
group: Global Game Jam 2014 · 墨尔本
year: '2014'
categories:
- jams
- design
sourceAuthors:
- Nicholas McDonnell
- Samurai Punk
keywords: Screencheat, Melbourne, Samurai Punk, split screen, landmarks, PAX Australia
status: 作者材料与获奖记录对读
sources:
- label: Designer’s map account on PlayStation.Blog
  url: https://blog.playstation.com/archive/2015/04/16/cheat-way-victory-ps4-bound-shooter-screencheat/
- label: PAX Aus Indie Showcase archive
  url: https://aus.paxsite.com/en-us/features/indie-showcase/archive.html
- label: GGJ project history
  url: https://globalgamejam.org/ggj-success-stories
---

Screencheat is a split-screen shooter in which opponents' characters are invisible on your own view. You infer where somebody is by looking at the room shown on their part of the screen. A layout that ordinarily just separates views becomes a source of positional information, and the map must make that information readable.

Screencheat is a split-screen shooter in which opponents' characters are invisible on your own view. You infer where somebody is by looking at the room shown on their part of the screen. A layout that ordinarily just separates views becomes a source of positional information, and the map must make that information readable.

## What can a glimpse of someone else’s room tell you?

Other characters are invisible. The players can see the environment on each other’s screens. Designer Nicholas McDonnell describes maps divided into color zones, with distinctive structures and smaller landmarks to narrow down a location. Garden, for instance, has two facing mansions linked by an underground passage. Scenery must help someone place a single cropped view back onto the whole map. [Designer on maps and split screen](https://blog.playstation.com/archive/2015/04/16/cheat-way-victory-ps4-bound-shooter-screencheat/)

## From “which area?” to “which way?”

Give a campus graybox four courtyards. A blue wall can identify the eastern one, but four identical banks of windows cannot tell an observer which way the camera faces. An arcade on the north side provides orientation. Copy it to all four sides and the extra geometry destroys the clue’s value. This archive example separates region, position, and facing direction.

Take eight images along one route, scaled to the actual size of a four-way split screen. Have someone unfamiliar with the map mark each position and draw an arrow. First use color, then show only silhouettes. If areas are right but arrows point backwards, adjust how landmarks relate to each other. You now know which part of the map-reading task failed.

## Melbourne prototype and PAX showcase

GGJ lists the project at its Melbourne site. PAX Aus includes it among six entries in the **2014 Indie Showcase**. The map details above come from McDonnell’s 2015 article about the PS4 version. They do not establish the map lineup of the jam prototype. [GGJ archive](https://globalgamejam.org/ggj-success-stories) · [PAX 2014 selections](https://aus.paxsite.com/en-us/features/indie-showcase/archive.html)
