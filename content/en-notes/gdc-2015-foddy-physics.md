---
title: "A weightless crate and a pole that bends just right: diagnosing game physics"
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

“It feels floaty.” A player could mean that the character takes too long to fall, that a nudge sends a crate flying, or that their feet slide after landing. In his own game *QWOP*, Bennett Foddy points to low gravity, slippery feet and soft joints on a single character. Adjust gravity and ask for feedback again, and you may still have no idea which of the three your player meant. [01:17 · Different readings of “floaty”](https://www.youtube.com/watch?v=NwPIoVW65pE&t=77s) · [02:10 · Revisiting QWOP](https://www.youtube.com/watch?v=NwPIoVW65pE&t=130s)

**Reading material.** This study follows all 527 English machine-caption entries for the official video, from the opening to the closing thanks at 23:58, where the available transcript ends. Foddy’s separate reference sheet is labelled as course material for autumn 2018 and helps with terminology. The UE experiment below was run independently for this archive in version 5.3.2. [GDC session](https://www.gdcvault.com/play/1021921/Designing-with-Physics-Bend-the) · [Full transcript](https://dklassic.github.io/GDC-transcript/?v=NwPIoVW65pE) · [Foddy’s reading material](https://foddy.net/blog/2017/01/physics-tips-for-game-developers/)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/foddy-gdc-2018.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Bennett Foddy at GDC 2018">
  <figcaption>Bennett Foddy at GDC 2018. This article studies a separate talk he gave in 2015.<br>Official GDC · CC BY 2.0 · Resized proportionally and encoded as WebP<br><a href="https://commons.wikimedia.org/wiki/File:Bennett_foddy_gdc_2018.jpeg">Source photo</a> · <a href="https://creativecommons.org/licenses/by/2.0/">License</a></figcaption>
</figure>

## Before changing gravity, identify what looks wrong

Record a character falling from a platform. Measure the time to land and the distance travelled in character heights. Foddy observes that oversized scenery can make the same gravitational acceleration look slow on screen. He then estimates Mario’s jump using an assumed character height. Once the scale is consistent, the designer can deliberately choose a faster-than-real fall. [04:28 · Gravity and units](https://www.youtube.com/watch?v=NwPIoVW65pE&t=268s) · [05:09 · Gravity in platformers](https://www.youtube.com/watch?v=NwPIoVW65pE&t=309s)

Now watch a box collide with a small ball. Viewers infer which one is heavier from how much each velocity changes. A carefully chosen mass for the box can be hard to read in a scene that gives the player nothing to compare it with. Conversely, trapping a very light ball between two heavy blocks asks the solver to satisfy adjacent contacts together. Level layout gives the designer some discretion here. A contact that conveys mass does not have to occur in a tight corner. [14:40 · How mass reads on screen](https://www.youtube.com/watch?v=NwPIoVW65pE&t=880s) · [16:00 · A light object between heavy ones](https://www.youtube.com/watch?v=NwPIoVW65pE&t=960s)

## Two different requests for more accuracy

Foddy sketches a physics step in two parts. Predict where bodies will go, then resolve contacts and joint constraints. In this simplified model, if the samples at both ends of a step miss a thin wall, the solver may never receive a contact for that pair. Additional iterations over existing constraints cannot recover a contact the system never detected. Smaller timesteps or a query along the entire path directly address that failure. [06:08 · The two-stage sketch](https://www.youtube.com/watch?v=NwPIoVW65pE&t=368s) · [08:16 · Tunnelling and update frequency](https://www.youtube.com/watch?v=NwPIoVW65pE&t=496s) · [09:10 · Cost of checking the path](https://www.youtube.com/watch?v=NwPIoVW65pE&t=550s)

The pole in *Super Pole Riders* presents a different problem. It consists of a chain of links intended to hold rigidly together. Correct one pair of neighbouring segments, and a later correction can disturb the earlier pair. The pole takes time to regain its shape. That bend happens to be exactly what Foddy wanted the player to see. For a genuinely stiff pole, first ask whether the same number of segments is necessary, then try more solver iterations. Record whether contact was detected and how far the joint stretched as separate observations. Frame rate alone tells you neither. [11:48 · Pole segments](https://www.youtube.com/watch?v=NwPIoVW65pE&t=708s) · [12:52 · Solver iterations](https://www.youtube.com/watch?v=NwPIoVW65pE&t=772s) · [13:41 · A stuck configuration](https://www.youtube.com/watch?v=NwPIoVW65pE&t=821s)

## A reproducible comparison in UE 5.3.2

In a separate, empty editor world, scale down an engine cube to form a thin blocking wall from X = 9 to X = 11 cm. Move a query sphere of radius 1 cm from X = 0 to X = 20 cm at the height of the wall. Run both queries in this world against the same wall. For each reported hit, verify the actor returned by the query.

| Query | Observed editor result |
| --- | --- |
| Does the sphere overlap the wall at X = 0, 10 and 20? | No, yes, no |
| Where does a Sphere Trace from 0 to 20 first report a blocking hit? | Fraction 0.40, centre X ≈ 8, contact point X = 9 |

At 1,000 cm/s, the sphere travels the full distance in one 20 ms frame. Checking its two endpoints misses the wall both times. A 10 ms step adds a sample inside the wall. A sweep over the original 20 ms path reports the first blocking contact when the centre reaches X = 8 and the sphere’s surface reaches the wall at X = 9. Here is the query, with `world` set to the editor world used for the test. This measures explicit geometric queries. A rigid body with CCD enabled would need a separate test of contact response, velocity and subsequent simulation. [UE 5.3 sphere trace API](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/SystemLibrary?application_version=5.3#unreal.SystemLibrary.sphere_trace_single) · [HitResult fields](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/HitResult?application_version=5.3)

```python
hit = unreal.SystemLibrary.sphere_trace_single(
    world, unreal.Vector(0, 0, 200), unreal.Vector(20, 0, 200),
    1.0, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1,  # 1 cm radius. The wall blocks this channel.
    False, [], unreal.DrawDebugTrace.NONE, False,  # Simple collision. Keep the wall in the query.
)
```

## Some physics problems belong in the level

The later examples cover drag at high speed, collision shapes for crossing seams, and a scripted platform driving a ball into a corner. The last example makes a good design review. If there is less than a ball’s width between the platform’s endpoint and the wall, decide what the player should expect. Should the platform stop? Should the ball escape sideways? Should the route change? Agreeing on that outcome can save an afternoon spent tuning damping. [18:33 · Drag curves](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1113s) · [19:55 · A platform traps a ball](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1195s)

At the end, Foddy maps sixteen physics parameters to the knobs and sliders on a MIDI controller so he can adjust interacting values together. Try the same idea in a UE review. Record an input sequence that reproduces the problem, expose gravity, speed and collider dimensions, and save replayable parameter sets for comparison. Give the review an observable target, such as landing sooner while letting the crate settle without tiny repeated hops. [21:49 · The sixteen-parameter panel](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1309s) · [23:00 · Closing remarks](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1380s)
