---
title: "Crates Like Foam, Poles Just Bendy Enough: Diagnosing Physics Feel"
subtitle: "QWOP creator Bennett Foddy unpacks what players mean by “floaty.” A UE 5.3.2 test then compares three overlap checks with a sphere sweep against the same thin wall."
year: "2015"
kind: "GDC 精读"
group: "GDC 2015"
categories: ["gdc","design","engine"]
speakers: ["Bennett Foddy"]
keywords: ["QWOP","Super Pole Riders","game feel","collision detection","physics solver","mass ratio","tunnelling","fixed timestep","sweep","sphere sweep","constraints","game physics","MIDI"]
status: "全场转录精读"
sources:
  - label: "GDC · Designing with Physics · official recording"
    url: "https://www.youtube.com/watch?v=NwPIoVW65pE"
  - label: "GDC Vault · Independent Games Summit 2015"
    url: "https://www.gdcvault.com/play/1021921/Designing-with-Physics-Bend-the"
  - label: "Bennett Foddy · recording and reference sheet"
    url: "https://foddy.net/blog/2017/01/physics-tips-for-game-developers/"
  - label: "Complete English machine transcript of this recording"
    url: "https://dklassic.github.io/GDC-transcript/?v=NwPIoVW65pE"
  - label: "Epic · sphere sweeps and overlap queries in UE 5.3"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/SystemLibrary?application_version=5.3"
related: ["fiedler-fixed-timestep","gdc-2015","gdc-2014-camera-mistakes"]
---

“It feels floaty” can point to very different problems once you look closely at what happens on screen. A character taking too long to fall, a crate shooting off after a light tap, or feet sliding after landing can all trigger the same remark. Pointing to his own game QWOP, Bennett Foddy notes that low gravity, slippery feet and soft joints can appear on a single character, so changing gravity alone and asking for another round of feedback leaves you guessing which issue the player meant. [01:17 · Different readings of “floaty”](https://www.youtube.com/watch?v=NwPIoVW65pE&t=77s) · [02:10 · Revisiting QWOP](https://www.youtube.com/watch?v=NwPIoVW65pE&t=130s)

This write-up follows all 527 English machine-caption entries from the official talk recording, running from the opening through the closing thanks at 23:58 where the available transcript ends. Foddy’s separate reference sheet carries an autumn 2018 course-material label and helps check terminology, while the Unreal Engine test below was run independently for this archive on version 5.3.2. [GDC session](https://www.gdcvault.com/play/1021921/Designing-with-Physics-Bend-the) · [Full transcript](https://dklassic.github.io/GDC-transcript/?v=NwPIoVW65pE) · [Foddy’s reading material](https://foddy.net/blog/2017/01/physics-tips-for-game-developers/)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/foddy-gdc-2018.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Bennett Foddy at GDC 2018">
  <figcaption>Bennett Foddy at GDC 2018. This article studies a separate talk he gave in 2015.<br>Official GDC · CC BY 2.0 · Resized proportionally and encoded as WebP<br><a href="https://commons.wikimedia.org/wiki/File:Bennett_foddy_gdc_2018.jpeg">Source photo</a> · <a href="https://creativecommons.org/licenses/by/2.0/">License</a></figcaption>
</figure>

<span id="before-changing-gravity-identify-what-looks-wrong" aria-hidden="true"></span>

## Check Scale and Contrast Before Touching Gravity

To inspect a fall, record a character dropping from a ledge and note both the time to land and the drop distance measured in character heights. Foddy observes that oversized scenery can make the same gravitational acceleration look slow on screen, and he estimates Mario’s jump from an assumed character height to show that once scale is consistent, a designer can deliberately pick a faster-than-real fall. [04:28 · Gravity and units](https://www.youtube.com/watch?v=NwPIoVW65pE&t=268s) · [05:09 · Gravity in platformers](https://www.youtube.com/watch?v=NwPIoVW65pE&t=309s)

Reading weight depends on comparing velocity changes across a collision rather than picking a mass number in isolation. A box can have a sensible mass yet fail to read as heavy if the scene gives players nothing to compare it against, whereas trapping a very light ball between two heavy blocks forces the solver to handle adjacent contacts together. Level layout gives room to maneuver here, since a contact that shows mass does not have to sit inside a tight corner. [14:40 · How mass reads on screen](https://www.youtube.com/watch?v=NwPIoVW65pE&t=880s) · [16:00 · A light object between heavy ones](https://www.youtube.com/watch?v=NwPIoVW65pE&t=960s)

<span id="two-different-requests-for-more-accuracy" aria-hidden="true"></span>

## Separate Missed Contacts From Constraint Lag

Foddy sketches a physics step in two parts: predicting where bodies move next, then resolving contact and joint constraints. Under that simplified picture, if samples at both ends of a step miss a thin wall, the solver never receives a contact for that pair, so extra constraint iterations cannot recover an undetected hit—smaller timesteps or a query along the path address that directly. [06:08 · The two-stage sketch](https://www.youtube.com/watch?v=NwPIoVW65pE&t=368s) · [08:16 · Tunnelling and update frequency](https://www.youtube.com/watch?v=NwPIoVW65pE&t=496s) · [09:10 · Cost of checking the path](https://www.youtube.com/watch?v=NwPIoVW65pE&t=550s)

The pole in Super Pole Riders is a different case, built from a chain of links meant to stay rigid. Adjusting one pair of neighbouring segments can disturb an earlier pair, so the pole takes time to regain its shape—a bend Foddy specifically wanted players to see. For a genuinely stiff pole, ask first whether that many segments are needed before adding solver iterations, and log contact detection separately from joint stretch rather than relying on frame rate alone. [11:48 · Pole segments](https://www.youtube.com/watch?v=NwPIoVW65pE&t=708s) · [12:52 · Solver iterations](https://www.youtube.com/watch?v=NwPIoVW65pE&t=772s) · [13:41 · A stuck configuration](https://www.youtube.com/watch?v=NwPIoVW65pE&t=821s)

<span id="a-reproducible-comparison-in-ue-532" aria-hidden="true"></span>

## Run a Repeatable Query Check in Unreal Engine 5.3.2

In a separate, empty editor world, scale an engine cube into a thin blocking wall spanning X = 9 to X = 11 cm, then move a query sphere of radius 1 cm from X = 0 to X = 20 cm at the wall’s height. Run both queries against that same wall in the same world and verify that reported hits come back from the wall.

| Query | Observed editor result |
| --- | --- |
| Does the sphere overlap the wall at X = 0, 10 and 20? | No, yes, no |
| Where does a Sphere Trace from 0 to 20 first report a blocking hit? | Fraction 0.40, centre X ≈ 8, contact point X = 9 |

At 1,000 cm/s, a 20 ms frame covers the full span, so checking only the two endpoints misses the wall on both ends, whereas a 10 ms step adds a sample inside the wall. A sweep across the original 20 ms path reports the first blocking hit once the centre reaches X = 8 and the sphere surface meets the wall at X = 9; the snippet below runs on the test editor `world` for explicit geometric queries, while a rigid body with CCD enabled requires separate testing for contact response, velocity and subsequent simulation. [UE 5.3 sphere trace API](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/SystemLibrary?application_version=5.3#unreal.SystemLibrary.sphere_trace_single) · [HitResult fields](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/HitResult?application_version=5.3)

```python
hit = unreal.SystemLibrary.sphere_trace_single(
    world, unreal.Vector(0, 0, 200), unreal.Vector(20, 0, 200),
    1.0, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1,  # 1 cm radius. The wall blocks this channel.
    False, [], unreal.DrawDebugTrace.NONE, False,  # Simple collision. Keep the wall in the query.
)
```

<span id="some-physics-problems-belong-in-the-level" aria-hidden="true"></span>

## Set Level Rules for Tight Spots, Then Review Replayable Tunings

Later parts of the talk also touch on drag at high speed, collision shapes across seams, and a scripted platform pushing a ball into a corner. That corner case fits a design review well: if less than a ball’s width remains between the platform’s end and the wall, decide first what the player should expect—stopping the platform, letting the ball slip out sideways, or changing the path—since agreeing on the outcome often beats tuning damping blindly. [18:33 · Drag curves](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1113s) · [19:55 · A platform traps a ball](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1195s)

At the end, Foddy maps sixteen physics parameters to knobs and sliders on a MIDI controller so coupled values can move together during live tuning. You can bring a similar habit into an Unreal Engine review by recording an input sequence that reproduces the issue, exposing gravity, speed and collider sizes, saving replayable parameter sets side by side, and setting an observable target such as landing sooner while letting a crate settle without tiny repeated hops. [21:49 · The sixteen-parameter panel](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1309s) · [23:00 · Closing remarks](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1380s)
