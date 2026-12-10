---
title: "Paving Platforms with Beats: Error Recovery and Debugging Insights from SongRunner"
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

<span id="the-player-building-the-route-also-performs-it" aria-hidden="true"></span>

## Playing Music and Traversing the Same Timeline

In most action platformers, level geometry exists before the player arrives, and music serves merely as a backdrop that urges movement forward. In SongRunner—a web game featured alongside other titles in Mark’s Favourites 2025—this relationship is turned inside out. According to the creator’s public notes, players use number keys to generate platforms while moving left and right and jumping, transforming their own musical loops into traversable paths. When a melody stops being mere atmosphere and directly dictates whether there is solid ground underfoot, both gameplay design and technical debugging converge onto a single timeline. [Creator’s game page](https://mattgoode.itch.io/songrunner) · [Organizer’s results](https://itch.io/jam/gmtk-2025/results)

<span id="give-editing-mistakes-a-short-way-back" aria-hidden="true"></span>

## Notes as Terrain: Balancing Error Recovery

Building a path through live input introduces an immediate risk: a single mistimed note can derail an entire sequence. If every small mistake forces a complete restart, players will quickly exhaust their patience on repetitive re-entry. To address this, the creator implemented two distinct levels of recovery: undoing the last note and resetting the entire level.

From an interaction standpoint, these two controls neatly separate different player needs. Undoing just the final note preserves the valid rhythm and pathing already established earlier in the loop, encouraging localized experimentation as players search for a viable landing spot. Conversely, a full level reset clears the slate when a route reaches a dead end and calls for a fresh structural concept. For developers building similar prototypes, we suggest tracking how many beats a player must replay during a single correction. Measuring this replay cost offers a practical way to tell whether a level's difficulty stems from genuine puzzle-solving and composition or from the friction of tedious re-input.

<span id="find-the-layer-where-timing-diverges" aria-hidden="true"></span>

## Timing Observations and Prototype Debugging on the Web

When musical input directly spawns physical terrain, tight synchronization between audio and collision becomes critical. The creator explicitly notes that web-based music synchronization can be affected by browser performance. Building on that caveat, we propose a targeted debugging perspective for similar mechanics: closely isolating and comparing three distinct moments—when the player hears the note, when the platform visually appears, and when the character actually makes physical contact with it.

To translate this observation into a concrete troubleshooting method, consider a hypothetical prototype test: set up a fixed four-beat loop, repeatedly spawn the same test platform on the third beat, and log the player's input timestamp, the corresponding musical beat, and the exact frame the platform becomes collidable. Under this setup, different bottlenecks reveal distinct signatures. If logs show that player inputs land consistently around the third beat, yet low framerates cause collision to activate one frame late, simply widening the input acceptance window will fail to fix that physical delay.

A second diagnostic scenario involves how players might adapt to output lag. Suppose testing shows that platform collision aligns tightly with visual rendering, while audio playback in the browser lags behind by a constant margin. After a few loops, players might intentionally press keys slightly early to compensate for the delayed sound. In that case, early inputs recorded in the telemetry do not necessarily point to poor rhythm on the player's part; instead, they may reflect a deliberate adjustment to audio-visual offset. Distinguishing between input timing, audio playback, and collision frames allows developers to pinpoint which layer actually needs calibration in unpredictable browser environments.
