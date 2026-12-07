---
title: "How Celeste Allows Different Approaches While Preserving Each Room's Challenge"
subtitle: "Maddy Thorson uses a falling block, an optional teaching branch, and a dream chase to connect individual moves to a chapter's emotional arc."
year: "2017"
kind: "GDC 精读"
group: "GDC 2017"
categories: ["gdc","design"]
speakers: ["Maddy Thorson"]
keywords: ["Celeste","level design","playtesting","implicit teaching","safety","platforming"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · Session and speaker","url":"https://gdcvault.com/play/1024307/Level-Design-Workshop-Designing-Celeste"},{"label":"Official GDC recording","url":"https://www.youtube.com/watch?v=4RlpMhBKNr0"},{"label":"Public English machine transcript","url":"https://dklassic.github.io/GDC-transcript/?v=4RlpMhBKNr0"},{"label":"Maddy Thorson · Celeste & Forgiveness","url":"https://www.maddymakesgames.com/articles/celeste_and_forgiveness/index.html"}]
related: ["tga-2018-celeste","gdc-2017-menzel-level-pacing"]
---

Madeline dashes toward a suspended block and grabs its edge, immediately triggering the block to fall. Jumping too early sends her straight into the spikes overhead, while waiting too long carries her down into the pit with the block. During the GDC 2017 workshop on *Celeste*, Maddy Thorson uses this single room to break down which parts of a challenge deserve repeated attempts and which should leave room for a player's own approach. This archive cross-checks the official session against the public English machine transcript from the opening through the Q&A at 31:23, using Thorson's later movement notes as a companion source. [Official recording](https://www.youtube.com/watch?v=4RlpMhBKNr0) · [Public transcript](https://dklassic.github.io/GDC-transcript/?v=4RlpMhBKNr0)

<span id="allow-several-approaches-to-the-block-and-keep-the-timing-challenge" aria-hidden="true"></span>

## Tightening the Jump Window While Widening the Approach

Looking back through the room's version history, the first draft lacked the two spikes positioned above the falling block. Adding those spikes forced players to wait for a real opening before jumping as the block dropped, while making the block taller allowed players to reach and grab it from several different dash angles. [06:43, revising the falling-block room](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=403s)

Playtesting soon revealed a recurring distraction: testers kept trying to skip the first block entirely and jump straight to the second. That route looked reachable, yet players who managed to grab the second block had nowhere to escape once it began falling. The team adjusted the spike placement so the outcome of that shortcut became clear on the very first attempt. Later in the workshop, Thorson also highlighted deliberate skips built for expert players. Both approaches work side by side under a clear requirement: a first-time climber needs to recognize the intended route, while a repeat player with higher skill still has room to improvise. [10:28, expert skips](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=628s)

<span id="a-place-to-breathe-changes-the-pace-of-a-room" aria-hidden="true"></span>

## Pacing Rooms and Chapters Through Degrees of Safety

Different surfaces offer distinct levels of security, giving Thorson fine-grained control over how a room breathes:

* **Solid ground:** Restores both dash and grip stamina, providing a complete reset.
* **Walls:** Offer a temporary break to read the room, holding only until grip stamina runs out.
* **Crumbling platforms:** Restore resources on touch while immediately forcing the player to keep moving. [12:32, safety and pace](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=752s)

This rhythmic control scales up to the structure of an entire chapter. The dream sequence, for instance, builds from slower exploration and the exhilaration of new movement abilities into a sustained chase, then lets the player come down in a stretch carrying very little risk of death. [21:05, the dream sequence](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=1265s) Because long rooms force players to replay the opening repeatedly, the Q&A session also covers ways to soften that friction: cutting start-of-room waits, retaining certain collectible progress across failures, and leaving faster routes for repeat players to discover. [29:52, Q&A](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=1792s)

<span id="give-the-teaching-route-a-way-back" aria-hidden="true"></span>

## Turning Mechanics Tutorials into Returnable Side Branches

Elsewhere in testing, a gap requiring players to carry momentum off a moving platform stalled a large number of playtesters. Rather than nerfing the main obstacle, Thorson added a branch to the left that used two rooms to teach the maneuver before returning players directly to the gap. [23:50, teaching momentum through the level](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=1430s) Anyone who already recognized how the platform worked could cross immediately, while players who got stuck had a safer environment to figure out the timing.

When testing your own graybox levels, a practical diagnostic step is to record where players first stop and where their first attempts fail, then compare repetition counts with and without a teaching branch. If playtesters clearly understand the route but keep missing the input by a few frames, you can experiment with input buffering or grace windows of the kind Thorson documented in later movement notes. The side branch teaches the rule itself, whereas the grace window helps a player execute a rule they already understand. [Celeste & Forgiveness](https://www.maddymakesgames.com/articles/celeste_and_forgiveness/index.html)
