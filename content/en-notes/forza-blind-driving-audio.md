---
title: "Cornering by Ear: Inside the Audio Driving Design of Forza Motorsport (2023)"
subtitle: "Turn 10 has transformed the positioning, course progression, and deceleration requirements into separately adjustable sounds, providing players with a place to learn to understand these cues."
kind: "行业报道"
group: "Turn 10 Studios · 无障碍制作手记"
year: "2023"
categories: ["industry", "design"]
sourceAuthors: ["Neha Chintala"]
keywords: "Forza Motorsport Turn 10: Audio Navigation for Visually Impaired Racers – Accessible Gaming Audio for Tracks"
status: "团队原文专题研读 · Blind Driving Assists 与 One Touch Driving"
sources: [{"label": "Turn 10 · Xbox Wire, Blind Driving Assists and One Touch Driving", "url": "https://news.xbox.com/en-us/2023/04/27/forza-motorsport-accessibility-features-blind-driving/"}]
---

In traditional racing games, vision monopolizes nearly every split-second decision: players fixate on distant braking markers, red-and-white curbing, and the apex of a turn to judge when to hit the brakes and how to clip the corner. Take away the screen, however, and a fundamental question emerges: can a player still drive the car using their own judgment? In a developer blog post on Xbox Wire, Turn 10 Studios detailed how Forza Motorsport (2023) tackles this challenge through Blind Driving Assists (BDA) and One Touch Driving. Rather than handing control over to an automated chauffeur, the team translated spatial and dynamic track data into an audible, learnable language.

<span id="before-turning-the-driver-needs-to-understand-the-relationship-between-themselves-and-the-road" aria-hidden="true"></span>

## Building Non-Visual Spatial Awareness Amid the Engine Roar

Throughout development, Turn 10’s audio team worked closely with accessibility specialists, gathering continuous feedback from blind accessibility consultant Brandon Cole alongside other blind and low-vision players. Their guiding principle was clear: empower players to make their own driving decisions rather than automating the race for them.

To make this possible, BDA breaks down the car’s real-time telemetry into distinct audio cues. As the car charges down a straight, cues communicate the vehicle's lateral position on the track—whether it is drifting toward the left or right edge—as well as its heading relative to the track's direction. As a corner approaches, dedicated sounds convey turn proximity, progression through the bend, and how much deceleration is required. For those driving with a manual transmission, audio cues also signal when to shift gears. Crucially, when a deceleration cue sounds, the system does not brake on the player's behalf; the driver must interpret the cue, decide the exact moment to apply the brakes, and execute the maneuver themselves. [Xbox Wire's Blind Driving Assists section](https://news.xbox.com/en-us/2023/04/27/forza-motorsport-accessibility-features-blind-driving/)

*Scenario conditions: this passage follows a player who brakes manually using BDA cues. If One Touch Driving braking assists are also enabled, those settings determine how braking is executed.*

<span id="the-more-hints-there-are-the-more-a-quiet-learning-environment-is-needed" aria-hidden="true"></span>

## From Isolated Previews to the Learning Curve on Track

Layering multiple streams of telemetry audio over roaring engines and screeching tires can easily become overwhelming. To prevent sensory overload, Turn 10 built a thorough preparation space directly into the settings menu. Before hitting the asphalt, players can read or listen to detailed descriptions of each cue and audition the sounds individually. From there, they can toggle specific cues on or off and customize the pitch and volume of each sound so that vital information cuts cleanly through the ambient race audio.

Even with tailored settings, learning what each cue means in isolation is only the beginning. Merging those signals together at high speed while simultaneously managing the car requires a genuine learning curve, with no guarantee of instant mastery. To address physical input barriers alongside perceptual ones, Turn 10 also introduced One Touch Driving. This separate suite of assists lets players combine braking, steering, and throttle inputs to reduce the burden of managing multiple simultaneous controls. While BDA tackles perceptual navigation and One Touch Driving eases motor execution, the two systems can be used independently or combined to suit each player's specific needs. [Taste testing, adjustment, and single-key operation instructions](https://news.xbox.com/en-us/2023/04/27/forza-motorsport-accessibility-features-blind-driving/)

<span id="observe-whether-players-can-migrate-their-experience-at-the-second-unfamiliar-curve" aria-hidden="true"></span>

## Our Proposed Evaluation: A Minimal Two-Corner Prototype

For designers or researchers looking to study how drivers build this kind of auditory intuition, we propose testing with a minimal prototype. Instead of a full circuit, the test track would feature just two turns—one sweeping gentle corner and one tight hairpin—paired with an audition menu where every audio cue can be replayed on demand at any time.

During a session, participants would first configure their own cue toggles, pitch, and volume levels before driving. Observers could then track whether the player can articulate the car's lateral offset on the track, anticipate upcoming deceleration needs, and time their actual braking inputs. When logging results, it would be helpful to separate comprehending an audio cue from executing the physical action, making it easier to pinpoint whether friction lies in auditory decoding or motor response. Finally, evaluators could observe whether players can transfer what they learned on the first corner to a second, unfamiliar turn—ideally conducting these sessions with players who actively rely on non-visual navigation in daily life.
