---
title: "Why does Left 4 Dead wait for the last threat before starting its rest timer?"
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

Suppose the scheduler stops introducing threats. A player is still waiting for a teammate to rescue them. For the scheduler, load has dropped; for the team, the break has yet to begin. Michael Booth's Left 4 Dead slides include a distinct Peak Fade phase for that gap. [Four pacing phases, p. 39](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=39)

**Reading scope.** The Vault lists this GDC talk as *From COUNTER-STRIKE to LEFT 4 DEAD: Creating Replayable Cooperative Experiences*. Valve's March 2009 listing calls the slide deck *Replayable Cooperative Game Design: Left 4 Dead*. This reading covers all 71 pages, including successive versions of the diagrams. The accessible full source was the deck; the complete spoken remarks and Q&A were unavailable. Valve's *The AI Systems of Left 4 Dead* was a separate AIIDE presentation that year. [GDC session](https://www.gdcvault.com/play/1422/From-COUNTER-STRIKE-to-LEFT) · [Valve publications](https://www.valvesoftware.com/en/publications) · [Deck title page](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=1)

## Why hand a scarce supply to a stranger?

Booth treats the four survivors as one design unit while giving individuals separate opportunities to help. Teammate needs are legible and assistance takes a simple action. Keeping a scarce item has immediate value; giving it away can preserve the team's ability to get through the next stretch. Automatic character calls, brief replies and acknowledgments can support a first exchange before strangers ever use voice chat. [The team as the design unit, p. 14](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=14) · [Character voice lines, p. 25](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=25) · [Sharing and asking for help, pp. 26–27](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=26)

In a prototype, distinguish noticing a teammate's need, initiating a transfer, and completing it. A failure at each stage suggests a different change. Completion rate alone can make an unreadable prompt look like selfishness.

## What should players remember about a familiar route?

Designers can choose plausible supply locations, then let the system decide which are active this time. Players remember that a storeroom is worth investigating without knowing the detour will pay off. Fully fixed triggers instead let experienced players memorize a sequence while newcomers struggle to keep up. [Fixed triggers and replay, p. 64](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=64) · [Authored supply locations, p. 65](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=65)

An alarm provides anticipation both before a player risks triggering it and after it sounds while the consequences approach. That interval gives four people time to decide whom to wait for and which item to leave behind. In a playtest, ask what the team discussed during those seconds. A surprise at the last instant and a telegraphed threat can both feel tense while creating entirely different opportunities to cooperate. [Anticipation and delay, p. 29](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=29) · [Anticipating an alarm twice, p. 31](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=31) · [Constrained uncertainty, p. 34](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=34)

## When has the team actually rested?

The Director estimates each survivor's intensity and uses the maximum of the four. Events such as damage, incapacitation and nearby action feed the estimate. Ongoing engagement can prevent ordinary decay. This is a proxy for conditions the game can observe. It takes player feedback to tell whether someone was silently lost, confused by a teammate, or enjoying the chaos. [Maximum survivor intensity, p. 37](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=37) · [Intensity events and decay, p. 38](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=38)

Crossing the peak threshold leads to a brief period of full threat density, shown as 3–5 seconds. Peak Fade reduces new threats while existing encounters finish and intensity drops out of peak range. Relax then lasts 30–45 seconds or can end after sufficient progress toward the next safe room. Already initiated special events can continue, and boss encounters have separate treatment. Pages 42–50 build up a comparison of scheduled threat distributions. The diagrams illustrate the mechanism; they do not establish a player success rate. [Stage transitions, p. 39](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=39) · [Existing events and exceptions, p. 40](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=40) · [Distribution comparison, p. 50](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=50)

## Ten seconds with no new events versus ten usable seconds

This archive exercise replaces threats with faults in a four-player exhibition repair game. Players can hand each other parts. Sample the same prerecorded intensity inputs every five seconds and omit route-based early exit. With a maximum of at least seven, sustain scheduling for five seconds. During fade, add no faults. Start ten full seconds of rest at the first sample with maximum intensity at most three and no unresolved fault. Apply each row's state until the next sample.

| Time (s) | Four intensity values | Unresolved fault? | State after sample | New fault allowed? |
| ---: | --- | --- | --- | --- |
| 0 | 2, 2, 1, 1 | No | Build up | Yes |
| 5 | 8, 2, 1, 1 | Yes | Sustain peak | Yes |
| 10 | 7, 2, 2, 1 | Yes | Fade | No |
| 15 | 7, 2, 1, 1 | Yes | Fade | No |
| 20 | 3, 2, 1, 1 | No | Start rest | No |
| 25 | 2, 2, 1, 1 | No | Rest | No |
| 30 | 2, 2, 1, 1 | No | Resume build-up | Yes |

Change one rule at a time. Using the mean at five seconds gives three, hiding the survivor at eight. Independently, starting the rest clock at the beginning of fade would allow scheduling again at 20 seconds, just as repairs finish. The original rule instead keeps 20–30 seconds free. The table establishes the opportunity to share parts, not whether people actually use it.

Replay the sequence in a UE Blueprint and log all four inputs, their maximum, the phase and the next schedulable time. Once the trace matches, try the same route and supply candidates with two human groups. Measure the interval after the last resolved fault, count transfers, and ask when players most needed a partner. If there were no transfers, revisit the visibility of need and the value of sharing. Booth also describes using teammate bots to tune and test at four-player scale. Bots help reproduce timing; human willingness to help needs its own observation. [Bots and testing, p. 67](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=67)
