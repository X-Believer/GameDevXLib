---
title: Did the player jump early, or did the platform miss the beat?
subtitle: SongRunner turns notes into platforms, bringing composition, performance, and movement together in a single missed jump.
kind: Jam 作品分析
group: GMTK 2025 · Mark’s Favourites
year: '2025'
categories:
- jams
- design
sourceAuthors:
- MattGoode
keywords: music sync, platformer, notes, latency, undo
status: 评委入选记录与作者说明对读
sources:
- label: SongRunner · creator’s game page
  url: https://mattgoode.itch.io/songrunner
- label: GMTK 2025 · official category results
  url: https://itch.io/jam/gmtk-2025/results
---

## The player building the route also performs it

Number keys create platforms. Players move and jump through a music loop of their own making. The creator provides separate controls to undo the last note or reset the level and warns that browser performance can affect synchronization. Log when the sound is heard, when a platform appears, and when the character makes contact. Those are three distinct events. [Creator’s game page](https://mattgoode.itch.io/songrunner)

## Find the layer where timing diverges

In a four-beat prototype, spawn the same platform on beat three. Record the input time, musical beat, and first frame when the platform accepts collisions. If input consistently lands near beat three but collision starts one frame late at low frame rates, a wider input window misses the problem. If graphics and collision agree while audio consistently lags, an apparent early press might be a player’s compensation.

## Give editing mistakes a short way back

Undoing the last note preserves the useful rhythm and route the player already built. A full reset suits a different idea. Count how many beats must be entered again to correct one error. That separates the cost of solving a puzzle from the cost of repeating its input.

*SongRunner* was one of several Mark’s Favourites in 2025. The rules follow the creator’s description. [Organizer’s results](https://itch.io/jam/gmtk-2025/results)
