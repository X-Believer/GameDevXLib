---
title: "How Does Screencheat Let Players Read the Map Through Another Tiny Screen?"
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

Screencheat is a split-screen multiplayer shooter built around a simple twist: every player is completely invisible on their opponents' screens. This turns the split-screen feed itself into a primary spatial clue, meaning a map's color coding and landmarks must remain clearly legible even when compressed into a small quadrant. That said, screen-peeking is not the only way to locate rivals—as designer Nicholas McDonnell noted in his 2015 PlayStation Blog post, weapon trails and other visual cues can also give a player's position away.

<span id="what-can-a-glimpse-of-someone-elses-room-tell-you" aria-hidden="true"></span>

## Breaking Down Spatial Clues in a Glimpse

While other characters remain invisible in Screencheat, players can freely observe the environment rendered on each other's screens. Designer Nicholas McDonnell explains that the maps are divided into distinct color zones, supplemented by recognizable architectural structures and smaller landmarks to help players narrow down a location. [Designer on maps and split screen](https://blog.playstation.com/archive/2015/04/16/cheat-way-victory-ps4-bound-shooter-screencheat/) In the Garden map he cites, for example, two facing mansions are connected by an underground passage . Under these mechanics, environmental scenery takes on an extra responsibility: helping an observer place a single cropped view accurately back onto the whole map .

<span id="from-which-area-to-which-way" aria-hidden="true"></span>

## Moving From “Which Area?” to “Which Way?”

To break down this spatial design approach more concretely, the following section introduces a theoretical campus greybox concept created by our site. To be clear, this layout has not been built in-engine or playtested with human players; it is neither an actual map from Screencheat nor an experiment by the development team. In this hypothetical setup, imagine a map divided into four distinct courtyards, where a bright blue wall signals that a player is in the East Courtyard. Yet if all four walls of that courtyard feature identical rows of windows, a single screen still leaves the player's facing direction ambiguous. Adding a unique arcade along the north side resolves this by providing a clear directional anchor—whereas duplicating that same arcade across all four sides would strip away its ability to differentiate orientation. Walking through this thought experiment lets us isolate and examine zone, position, and orientation as separate layers of spatial information.

To test whether these layers hold up in practice, developers can capture eight images along a single route and scale them down to the actual size of a four-way split screen. Someone unfamiliar with the map is then asked to mark each position on a floor plan and draw an arrow indicating the camera's facing direction, testing first with full color and a second time using only silhouettes. If the tester identifies the color areas correctly but frequently points the arrows backward, the next iteration should focus on adjusting how landmarks relate to one another. Pinpointing which step of the map-reading task failed offers much clearer direction than vague feedback about scenery not standing out.

<span id="melbourne-prototype-and-pax-showcase" aria-hidden="true"></span>

## Tracing the Melbourne Prototype and Showcase Records

When reviewing the public timeline of the project, details from different stages must be kept within their proper boundaries. Global Game Jam (GGJ) lists the project under its Melbourne site, and PAX Aus archives include it among the six entries selected for the 2014 Indie Showcase. [GGJ archive](https://globalgamejam.org/ggj-success-stories) · [PAX 2014 selections](https://aus.paxsite.com/en-us/features/indie-showcase/archive.html) However, the color-zone methodology and Garden map details discussed above come from McDonnell’s 2015 article covering the PS4 version, and they do not establish that the earlier jam prototype already featured the same map lineup.
