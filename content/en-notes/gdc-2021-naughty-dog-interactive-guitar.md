---
title: "Why does The Last of Us Part II let you pluck each string?"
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

Ellie picks up a guitar and the strings sound in sequence as you swipe across the controller's touchpad. Move slowly and the notes spread apart. You can also touch just one string. The player should hear their own gesture and the performance should still sound plausible for Ellie in the scene. At GDC 2021, Naughty Dog's Grant Hoechst and Mark Burroughs describe how they made those two requirements playable. This archive follows the published slides. The recording shows the prototypes in motion. [GDC session](https://gdcvault.com/play/1027141/-Swiping-on-the-Six) · [Original slides](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=1)

## Break a strum into several attacks

The touchpad offers an immediately understandable gesture. Divide it into six string regions and play the note for the current chord as the finger reaches each region. A tap can pick out one note. If every swipe started the same prerecorded chord, the player would have control over its start time alone. Triggering the strings separately preserves entry point, direction, and timing. An experienced player can pick out an arpeggio and a beginner can make a recognizable chord with one swipe. [Slides around page 19](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=19)

## Keep the progression and leave room for the player to pause

The song prototype kept the chord progression in order and let the player set the pace. This made it possible to linger on a note and still know where the melody could go next. Free play needed a broader chord vocabulary. The final prototype used five cycling wheels of six chords to cover all the major and minor triads, with at most two taps between wheels. More specialized options, such as seventh chords, were left out. A newcomer can experiment on the current wheel and a musician can move between wheels to find another progression. [Original slides and final prototype](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=1)

## Prototype the strings before adding a whole song

Make a six-region touch surface with two chords and one sample per string. Log successive touch positions, emit any crossed strings in order, and measure the time between a crossing and its sound. Ask one tester for a fast strum and another to pick a slow arpeggio, then ask which strings they expected to hear. A fast swipe that drops notes points to sampling across multiple regions. Wrong notes only when switching chords point to the handoff between the gesture and chord state. That also gives you a concrete place to decide whether strings already ringing should decay naturally.
