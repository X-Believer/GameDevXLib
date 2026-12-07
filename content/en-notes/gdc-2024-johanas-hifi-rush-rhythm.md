---
title: "Absorbing Input Timing into the Wind-Up: Engineering Rhythm-Action in Hi-Fi RUSH"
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

In conventional action games, pressing the attack button triggers an immediate strike. Bind that combat loop to a strict musical grid, however, and naive beat-locking quickly ruins game feel—either punishing every slightly off-beat press with failure or holding the player's input hostage until the next downbeat arrives. At GDC 2024, Tango Gameworks game director John Johanas detailed how *Hi-Fi RUSH* resolved this tension through elastic action choreography. [GDC session](https://gdcvault.com/play/1034256/Developing-Hi-Fi-RUSH-Backwards) Based on an English machine transcript of the official 00:07–1:01:53 recording (including the Q&A session), this archive outlines the team's engineering choices across animation timing, audio feedback, and musical level transitions. [Full transcript](https://dklassic.github.io/GDC-transcript/?v=pG4UxqRMNX0)

<span id="give-the-hit-a-beat-to-land-on" aria-hidden="true"></span>

## Stretching the Wind-Up to Preserve Responsiveness

The underlying timeline is driven by Wwise, which feeds musical data so the system can establish a beat grid from the track's BPM and hand it off to the Rhythm Synchro System (RSS) to adjust character actions. [11:55, the source of the beat signal](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=715s) Using a one-beat light attack as a concrete example, Johanas showed how the strike normally lands on the following beat: pressing the button slightly early stretches the pre-swing wind-up animation, whereas pressing slightly late compresses that wind-up so irregular inputs still converge on the target beat. [12:46, the light-attack timeline](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=766s)

This approach relies on separating the moment the player sees the character initiate an attack from the moment the blow connects with an enemy. During the Q&A, Johanas emphasized that keeping the physical preparation of a weapon swing is essential; locking an input until the next beat before letting the character move would introduce noticeable input latency. [58:49, keeping the windup](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=3529s) By letting the anticipation frames absorb the timing variance, the character reacts immediately to the button press while still delivering the impact on rhythm.

<span id="let-each-hit-help-the-player-time-the-next" aria-hidden="true"></span>

## Guiding Players Through Layered Feedback Rather Than Punishing Off-Beat Inputs

With animation elasticity protecting basic responsiveness, the game still needed a way to nudge players toward the ideal tempo without turning every single press into a strict rhythm-game pass/fail check. To accomplish this, the team designed the impact sound of the previous hit to act as an acoustic cue, helping players anticipate when to press the button for the next strike. [14:45, using contact to cue the next input](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=885s)

Landing inputs on the beat layers on extra audiovisual flair and bonus damage—dashing on the beat adds a hi-hat sound, for example—while pressing off-beat still lets the character move normally without stalling. Explicit timing prompts are reserved for combo finishers and rhythm parries, moments specifically designed to test targeted inputs. [18:49, how timing affects score and combat](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=1129s) Later in development, the team also added an optional beat-assist feature; as a practical benchmark for developers, you can observe whether players with little musical background can find their way back onto the beat simply by listening to the sound of the next hit. [56:16, adding the optional guide](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=3376s)

<span id="fit-a-flexible-movement-sequence-to-a-fixed-chorus" aria-hidden="true"></span>

## Aligning Level Transitions and Boss Phases to Musical Boundaries

Synchronizing gameplay with music becomes significantly harder when scaling up to level transitions and multi-phase boss encounters, where song structure imposes rigid constraints. When building boss fights, the team first mapped out the track to identify instrumental sections that could loop indefinitely alongside vocal passages that needed to play through uninterrupted, placing phase transitions at those structural boundaries. [31:36, breaking down the boss track](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=1896s)

A magnetic-grapple level transition illustrated how unpredictable player arrival times complicate this alignment. The designers wanted the music's chorus to kick in at the exact moment the player landed and combat began, yet players reached the first magnet point on varying beats. To hit the same musical seam, the team relied on two distinct sequences to absorb the entry offset: three magnet pulls paired with a three-beat landing, or five magnet pulls paired with a one-beat landing (though the recorded material does not support inferring which group of players felt less rushed). [40:42, grapple and landing variants](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=2442s) Consequently, shifting a chorus late in production risks forcing a cascade of revisions across grapple points, cutscenes, and combat pacing. [45:29, the cost of late changes](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=2729s)

To validate similar beat-aligned mechanics early on, this archive suggests building an eight-beat looping greybox test: trigger the sequence from different starting beats within the loop, measure both the delay from initial input to visible response and any landing offset, and ask playtesters afterward whether they noticed any unnatural waiting during the alignment.
