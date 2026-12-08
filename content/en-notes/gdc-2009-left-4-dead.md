---
title: "Why Left 4 Dead Waits for Loose Ends Before Counting Rest"
subtitle: "Michael Booth's GDC slides connect the timing of a rescue, the choice to share supplies and the AI Director's pacing rules."
kind: "GDC 精读"
group: "GDC 2009"
year: "2009"
categories: ["gdc","design"]
keywords: ["Left 4 Dead", "Michael Booth", "Valve", "AI Director", "cooperation", "Peak Fade", "replayability", "intensity estimate", "pacing"]
speakers: ["Michael Booth"]
status: "讲义精读"
sources: [{"label": "Valve's 71-slide GDC deck", "url": "https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf"}, {"label": "GDC Vault session, speaker and recording", "url": "https://www.gdcvault.com/play/1422/From-COUNTER-STRIKE-to-LEFT"}, {"label": "Valve's publications index distinguishes GDC from AIIDE", "url": "https://www.valvesoftware.com/en/publications"}]
related: ["gdc-2009","gdc-2010-social-context","design-blockout-playtest"]
---

Picture the scheduler stopping new threats right now while a survivor is still waiting to be pulled up. For the scheduler, incoming load has already dropped; for the squad, a single second of break has yet to start. Michael Booth's Left 4 Dead presentation includes a dedicated Peak Fade phase for that exact gap. [Four pacing phases, p. 39](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=39)

Before getting into mechanics, here is what this reading covers. GDC Vault indexes the session as From COUNTER-STRIKE to LEFT 4 DEAD: Creating Replayable Cooperative Experiences with Michael Booth of Valve, while Valve's March 2009 publications list titles it Replayable Cooperative Game Design: Left 4 Dead. This review covers all 71 pages of the slide deck from cover to acknowledgments, including progressive diagram layers; the full text accessible for verification was the deck itself, without a full transcript of spoken remarks or Q&A. Valve's The AI Systems of Left 4 Dead from the same year was a separate AIIDE talk rather than this presentation. [GDC session](https://www.gdcvault.com/play/1422/From-COUNTER-STRIKE-to-LEFT) · [Valve publications](https://www.valvesoftware.com/en/publications) · [Deck title page](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=1)



## Why Hand a Scarce Supply to a Stranger?

Booth treats the four survivors as a single design unit while giving each teammate separate moments to help out. In play, a teammate needing assistance is clearly legible, and the action to help is straightforward. [The team as the design unit, p. 14](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=14) When supplies are scarce, holding onto an item brings immediate benefit, whereas passing it to a teammate can protect the group's ability to push through the next stretch. [Sharing and asking for help, pp. 26–27](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=26) Automatic character callouts, short replies, and acknowledgments can also carry an early exchange before strangers ever speak on voice chat. [Character voice lines, p. 25](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=25)

In a prototype, it helps to separate noticing a teammate's need, starting a transfer, and completing that transfer. A breakdown at each step points to a different fix, whereas looking only at completion rate can make an unclear cue look like selfishness.

<span id="what-should-players-remember-about-a-familiar-route" aria-hidden="true"></span>

## On a Familiar Route, What Should Stick and What Should Stay Uncertain?

Level authors can pick plausible supply spots and let the system decide which ones are active on a given run. Coming back to the same map a second time, players remember that a storeroom is worth checking without knowing whether the detour will pay off this run, keeping that side trip a genuine team choice. [Authored supply locations, p. 65](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=65) By contrast, if every event's timing and spot are fixed in advance, veterans can memorize the sequence while newer players are left trying to catch up. [Fixed triggers and replay, p. 64](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=64)

The slides also point to alarms as a source of anticipation both before a player risks setting one off and after it sounds while consequences build. [Anticipation and delay, p. 29](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=29) · [Anticipating an alarm twice, p. 31](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=31) · [Constrained uncertainty, p. 34](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=34) That window gives four people room to decide whom to wait for and which item to leave behind, letting designers build two tense versions with very different play: one hiding the shift until the last moment, and another giving readable cues so the squad has seconds to talk it through. In a playtest, asking what the team said during those seconds often reveals more than asking whether the moment felt intense.

<span id="when-has-the-team-actually-rested" aria-hidden="true"></span>

## How Does the Director Know to Ease Off and Know Rest Has Begun?

For scheduling, the Director estimates intensity per survivor and takes the maximum across all four. Events such as taking damage, getting incapacitated, or nearby action feed that estimate, and active engagement can keep intensity from decaying over time. [Maximum survivor intensity, p. 37](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=37) · [Intensity events and decay, p. 38](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=38) This number is an observable proxy inside the game; figuring out whether someone is quietly lost, confused by a teammate, or enjoying the chaos still depends on player feedback.

Once intensity crosses the peak threshold, the system briefly sustains full threat density, shown as 3–5 seconds in the deck. Peak Fade then dials back new threats while existing encounters wrap up and intensity drops out of the peak band. [Stage transitions, p. 39](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=39) Relax starts after that, running 30–45 seconds or ending early once the squad advances far enough toward the next safe room. Already active special events can keep running, boss encounters follow separate handling, and pages 42–50 layer up diagrams comparing scheduled threat distributions to illustrate how gaps form rather than to establish player success rates. [Existing events and exceptions, p. 40](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=40) · [Distribution comparison, p. 50](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=50)

<span id="ten-seconds-with-no-new-events-versus-ten-usable-seconds" aria-hidden="true"></span>

## Ten Seconds Without New Events Versus Ten Usable Seconds

This archive exercise swaps threats for faults in a four-player exhibition repair game where players can pass parts and the Director schedules urgent equipment faults. Intensity inputs are sampled every five seconds from one prerecorded sequence to isolate the scheduling rules, using custom thresholds and durations and omitting early exit from route progress.

Three rules govern the run: at maximum intensity 7 or higher, sustain scheduling for five seconds; add no new faults during fade; and start a full ten-second rest at the first sample with maximum intensity at most 3 and no unresolved fault, resuming scheduling once that timer completes. Each row's sampled state governs behavior until the next sample.

| Time (s) | Four intensity values | Unresolved fault? | State after sample | New fault allowed? |
| ---: | --- | --- | --- | --- |
| 0 | 2, 2, 1, 1 | No | Build up | Yes |
| 5 | 8, 2, 1, 1 | Yes | Sustain peak | Yes |
| 10 | 7, 2, 2, 1 | Yes | Fade | No |
| 15 | 7, 2, 1, 1 | Yes | Fade | No |
| 20 | 3, 2, 1, 1 | No | Start rest | No |
| 25 | 2, 2, 1, 1 | No | Rest | No |
| 30 | 2, 2, 1, 1 | No | Resume build-up | Yes |

Changing one rule at a time shows what shifts. Averaging the four intensities at five seconds yields 3—well below 7—so the hardest-hit player gets masked by the other three. Independently, starting the ten-second rest clock at the ten-second fade boundary would allow scheduling again at 20 seconds right as repairs finish, whereas the original rule keeps 20–30 seconds open as a clear window for passing parts; whether teammates actually use that window requires observing players rather than reading it off the table.

To take the test into Unreal Engine, drive a Blueprint with a fixed input sequence and log all four values, their maximum, the current phase, and the next allowed scheduling timestamp. Once the log matches the table, run two human groups across the same route and supply candidates, recording seconds from last resolved fault to next allowed scheduling, part transfers, and when players most needed a partner; if neither group trades items, revisit whether supplies are worth giving up and whether needs are visible. The slides also note using teammate bots to tune at four-player scale and run automated tests—helpful for reproducing timing, though willingness to help strangers still needs its own observation. [Bots and testing, p. 67](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=67)
