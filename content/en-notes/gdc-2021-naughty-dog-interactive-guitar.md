---
title: "Why Does The Last of Us Part II Let Players Strum the Guitar Themselves?"
subtitle: "Grant Hoechst and Mark Burroughs explain how a touchpad and chord wheels let players shape a performance."
year: "2021"
kind: "GDC 精读"
group: "GDC 2021"
categories: ["gdc","design"]
speakers: ["Grant Hoechst","Mark Burroughs"]
keywords: ["The Last of Us Part II","Naughty Dog","interactive guitar","interactive audio","touchpad","chord wheel","free play"]
status: "讲义精读"
sources: [{"label":"GDC Vault · Session and speakers","url":"https://gdcvault.com/play/1027141/-Swiping-on-the-Six"},{"label":"Official GDC recording","url":"https://www.youtube.com/watch?v=bEjUIHEeKQU"},{"label":"Naughty Dog · Original slides","url":"https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=1"}]
related: ["tga-2020-the-last-of-us-part-ii","gdc-2017-menzel-level-pacing"]
---

When Ellie picks up a guitar in *The Last of Us Part II*, swiping a finger across the controller's touchpad makes the strings ring out in sequence. Slowing the swipe spreads the notes further apart, while a single tap plucks just one string. This mechanic has to satisfy two demands at once: players need to hear their own physical gestures reflected in the audio, yet the resulting performance must still sound plausible for Ellie within the scene. At GDC 2021, Naughty Dog's Grant Hoechst and Mark Burroughs detailed how the team turned these dual constraints into playable prototypes; this archive follows their published slides, while the recorded talk shows those prototypes in motion [GDC session](https://gdcvault.com/play/1027141/-Swiping-on-the-Six). [Original slides](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=1)

<span id="break-a-strum-into-several-attacks" aria-hidden="true"></span>

## Breaking a Single Strum into Distinct Attacks

The controller's touchpad offers a physical gesture that players understand immediately without heavy tutorials. By dividing the touch surface into six string regions, the system plays the corresponding note of the active chord the moment a finger enters each region, and a direct tap can pick out an individual note. If every swipe simply triggered the same prerecorded chord sample, player input would be reduced to controlling its start time alone.

Triggering each string separately preserves the gesture's entry point, swipe direction, and micro-timing. As a result, experienced players can deliberately pick out an arpeggio, while beginners can still produce a recognizable, cohesive chord with a single casual swipe. [Slides around page 19](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=19)

<span id="keep-the-progression-and-leave-room-for-the-player-to-pause" aria-hidden="true"></span>

## Keeping the Chord Progression While Handing Over the Pace

When prototyping scripted songs, the team locked in the order of the chord progression while leaving the pacing entirely up to the performer. This allowed players to linger on a specific note for dramatic effect and still have a clear, predictable place for the melody to go next.

Free play, however, required a much broader chord vocabulary. The final prototype solved this with five cycling wheels of six chords each—covering every major and minor triad while ensuring any wheel could be reached within at most two taps. More specialized harmonies, such as seventh chords, were intentionally left out. This trade-off separates two different tiers of complexity: newcomers can comfortably experiment within a single active wheel, while players with musical knowledge can jump across wheels to construct alternative progressions. [Original slides and final prototype](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=1)

<span id="prototype-the-strings-before-adding-a-whole-song" aria-hidden="true"></span>

## Prototyping the Strings Before Building a Full Song

To test a similar system from scratch, start by building a six-region touch surface backed by just two chords and one isolated audio sample per string. Under the hood, log successive touch coordinates, emit any strings crossed between adjacent polling events in exact order, and measure the latency between a string crossing and its audio playback.

During playtesting, ask one tester to perform fast strums and another to pick out slow arpeggios, then compare which strings each tester expected to hear. If fast swipes drop notes, inspect how touch sampling handles crossing multiple regions within a single frame. If wrong notes occur only during chord transitions, examine the handoff between active gesture tracking and chord state updates—which also gives you a concrete spot to decide whether strings already ringing should decay naturally or cut off.
