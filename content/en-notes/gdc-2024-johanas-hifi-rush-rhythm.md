---
title: "How does Hi-Fi RUSH land an early attack on the beat?"
subtitle: "John Johanas follows a light attack through to a boss transition, showing how Tango fits freely triggered actions to a musical timeline."
year: "2024"
kind: "GDC 精读"
group: "GDC 2024"
categories: ["gdc","design","engine"]
speakers: ["John Johanas"]
keywords: ["Hi-Fi RUSH","rhythm action","John Johanas","Wwise","beat synchronization","level pacing"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · Session and speaker","url":"https://gdcvault.com/play/1034256/Developing-Hi-Fi-RUSH-Backwards"},{"label":"Official GDC recording","url":"https://www.youtube.com/watch?v=pG4UxqRMNX0"},{"label":"Public English machine transcript","url":"https://dklassic.github.io/GDC-transcript/?v=pG4UxqRMNX0"}]
related: ["tga-2023-hi-fi-rush","gdc-2021-naughty-dog-interactive-guitar"]
---

In *Hi-Fi RUSH*, you can press light attack ahead of the drumbeat and still hear the weapon connect on the next beat. Follow with another attack and the sound of the previous hit becomes a cue for the next input. At GDC 2024, Tango Gameworks game director John Johanas explained how the team built that feedback and why the same approach could structure a whole level. This study follows the public English machine transcript of the official recording from the opening at 00:07 through the end of Q&A at 1:01:53. [GDC session](https://gdcvault.com/play/1034256/Developing-Hi-Fi-RUSH-Backwards) · [Full transcript](https://dklassic.github.io/GDC-transcript/?v=pG4UxqRMNX0)

## Give the hit a beat to land on

The game reads music data from Wwise, turns BPM into a beat signal, and adjusts actions with its Rhythm Synchro System. Johanas demonstrates a light attack authored to take one beat. An on-beat press makes contact on the next beat, a slightly late press shortens the windup, and a slightly early press lengthens it. Watch for two events in the diagram: when you see the attack start and when the enemy is hit. In the Q&A, Johanas explains why he wanted to retain an action-game windup. Holding every input until the next beat before responding would move the timing cost into the controls. [11:55, the source of the beat signal](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=715s) · [12:46, the light-attack timeline](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=766s) · [58:49, keeping the windup](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=3529s)

## Let each hit help the player time the next

Hits land on the beat, so a player who attacks again at the moment of contact is already close to the intended timing. Better timing earns some extra feedback and damage. A well-timed dash, for instance, adds a hi-hat to the usual sound while the ordinary dash still works. Combo finishers and rhythm parries get explicit timing prompts because they ask for a specific response. Johanas also discusses the optional rhythm guide added late in development. To see how much your own system teaches through sound and movement, watch whether players with little musical experience recover their timing at the next hit after losing it. [14:45, using contact to cue the next input](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=885s) · [18:49, how timing affects score and combat](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=1129s) · [56:16, adding the optional guide](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=3376s)

## Fit a flexible movement sequence to a fixed chorus

When a chorus has to coincide with the start of a fight, the team cannot know which beat the player will hit the first grapple point. In the demo, three grapples and a three-beat landing or five grapples and a one-beat landing can reach the same musical transition. Boss fights use a related idea. The team marks instrumental sections that can loop and vocal passages that should finish, then fits phase changes to those boundaries. Moving the chorus later in production could mean rebuilding the grapples, the cutscene, and the fight timing. For a graybox, set up an eight-beat loop and trigger the transition from each beat. Record the delay to the first visible response and the landing error. That reveals where the sequence absorbs timing differences and whether players can feel it waiting. [31:36, breaking down the boss track](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=1896s) · [40:42, grapple and landing variants](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=2442s) · [45:29, the cost of late changes](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=2729s)
