---
title: "Why Does the Camera Fight Player Direction Near Walls?"
subtitle: "John Nesky’s 50 Camera Mistakes uses Journey to explore obstacle avoidance, framing, and authored cues. Those examples suggest a repeatable test for a third-person camera."
kind: "GDC 精读"
group: "GDC 2014"
year: "2014"
categories: ["gdc","design","engine"]
speakers: ["John Nesky"]
keywords: ["50 Camera Mistakes","Journey","thatgamecompany","SpringArm","third-person camera","camera collision avoidance","FOV","simulation sickness"]
status: "全场转录精读"
related: ["gdc-2014","gas-8","gdc-2016"]
sources: [{"label":"GDC Vault · 50 Camera Mistakes","url":"https://www.gdcvault.com/play/1020460/"},{"label":"GDC · complete official recording","url":"https://www.youtube.com/watch?v=C7307qRmlMI"},{"label":"Machine transcript matched to the official video ID","url":"https://dklassic.github.io/GDC-transcript/?v=C7307qRmlMI"}]
---

Guiding a traveler across the desert and ruins of Journey toward a distant mountaintop highlights a familiar camera dilemma right as you round a ruined wall: the character makes it past the corner while the orbiting camera loses line of sight. An automatic turn can pull the traveler back into frame while swinging the exit you were tracking out of view. [thatgamecompany’s game overview](https://thatgamecompany.com/journey/) John Nesky designed Journey’s dynamic camera, and his talk—spanning the opening through the 1:00:41 Q&A—asks what an automatic correction should preserve in moments like these, with speaker attribution verified against the GDC program and timestamps pointing to the conference recording. [GDC session](https://www.gdcvault.com/play/1020460/)

> The machine transcript mishears some names and technical terms.

<span id="start-with-what-the-player-needs-to-see" aria-hidden="true"></span>

## Start With What the Player Needs to See Before Tuning Collision

Because Journey asks players to see their character’s body while looking freely around it, level design has to leave room for both the character and the camera to move. [02:53 · Three camera approaches](https://www.youtube.com/watch?v=C7307qRmlMI&t=173s) Nesky addresses camera choice and level layout before collision or interpolation, which suggests a practical order for level reviews: check whether players at the edge of a narrow bridge can judge how much footing remains before deciding how much rotation to allow. Path direction, visible footholds, and background landmarks shape the read earlier than camera spline smoothness. [06:00 · Cameras and level design](https://www.youtube.com/watch?v=C7307qRmlMI&t=360s)

<span id="three-ways-to-run-into-a-wall" aria-hidden="true"></span>

## Separate Wall Scenarios and Arbitrate Yaw First

Different spatial relationships call for different evasion moves: a sand dune, a corner behind the character, and an obstacle to one side do not behave the same way, and near the end of the talk Nesky argues against folding every constraint into one opaque optimization objective because designers need to know which behavior the next adjustment will change. [12:54 · Side probes and player input](https://www.youtube.com/watch?v=C7307qRmlMI&t=774s) One way to put his examples into practice is to decide on each frame who has authority over yaw, then resolve remaining constraints through distance, pitch, or lateral offset. [15:40 · Seven degrees of freedom and thin pillars](https://www.youtube.com/watch?v=C7307qRmlMI&t=940s)

| Situation | Nesky’s approach | What to check in your game |
| --- | --- | --- |
| An obstacle is about to enter the view from one side. | Probe sideways before the line between player and camera is fully blocked. That gives the camera time to move around the obstacle. | Draw the camera path through a corner. If the first correction is a large retraction in a single frame, the probe is responding too late to do more than prevent clipping. |
| The player wants to look toward the obstacle. | Preserve the requested turn and let the camera move closer to avoid the wall. | Hold the stick to the right and record the direction of output yaw. The framing can tighten while the player still sees the camera respond. |
| A narrow pillar briefly hides the character. | Allow a brief interruption to the sightline while keeping the camera itself out of the pillar. | Log character occlusion time separately from near-plane clipping. Requiring a clear sightline on every frame can make the camera jump back and forth in tight spaces. |

When an obstacle is about to enter from the side, the camera should probe sideways before the player-to-camera line is fully blocked so there is time to route around it; plotting camera trajectory around corners shows whether the first adjustment is an abrupt single-frame pull-in that only fixes clipping. [18:00 · Slopes and corners](https://www.youtube.com/watch?v=C7307qRmlMI&t=1080s) If the player actively pushes the stick toward the obstacle side, keeping manual turning intent and letting camera distance handle avoidance—such as logging output yaw while holding the stick right—helps verify whether automation overrides the player. [56:37 · Mistake 50](https://www.youtube.com/watch?v=C7307qRmlMI&t=3397s)

<span id="how-can-a-clearer-view-send-the-player-the-wrong-way" aria-hidden="true"></span>

## Why Clearer Framing Can Still Send Players Off Course

A camera cut can shift which world direction “forward” on the stick maps to, leaving the thumb in place while moving in a different frame of reference, where landmarks remain necessary to regain bearings. [24:00 · Cuts and orientation](https://www.youtube.com/watch?v=C7307qRmlMI&t=1440s) Framing offset adds another nuance: Journey can place a stationary character off-center and return them toward the middle when running, while Nesky’s reference to mounted movement in Shadow of the Colossus shows that separating forward and turning inputs allows different framing choices. [33:00 · A counterexample to the rule of thirds](https://www.youtube.com/watch?v=C7307qRmlMI&t=1980s)

To separate framing misreads from input-vector drift, replay a character crossing a narrow bridge under a constant stick vector through a camera trigger while logging world velocity direction, distance from screen center, and exit visibility per frame. If the character drifts toward the edge, re-run once with camera transitions disabled and once with movement-input remapping disabled to isolate visual framing effects from coordinate shifts.

<span id="when-should-the-automatic-camera-yield" aria-hidden="true"></span>

## Know When Automation and Comfort Cues Should Yield

Code can detect geometry, yet only the level author knows why a distant mountain, a companion, or the next foothold matters in context. [36:36 · Authored camera cues](https://www.youtube.com/watch?v=C7307qRmlMI&t=2196s) Nesky uses target distance to choose how to reframe: pulling back slightly can keep two passing characters together, whereas rotating works better for bringing a distant horizon target into shot. [39:16 · Near and distant targets](https://www.youtube.com/watch?v=C7307qRmlMI&t=2356s) After players steer the camera manually, authored cues should wait before re-applying so players do not lose their chosen view the moment they release the stick. [42:10 · Delay after manual control](https://www.youtube.com/watch?v=C7307qRmlMI&t=2530s)

In his comfort discussion, Nesky separates screen shake, head bob, field-of-view shifts, and fast transitions. [48:00 · Field of view and shake](https://www.youtube.com/watch?v=C7307qRmlMI&t=2880s) Adding shake to an impactful beat and deciding how much shake each player gets are distinct choices that can be tested independently. [53:16 · Fast transitions](https://www.youtube.com/watch?v=C7307qRmlMI&t=3196s) Because triggers vary across individuals in Q&A, playtests should let participants pause at their own pace and note which specific camera motion caused discomfort. [58:12 · Audience questions](https://www.youtube.com/watch?v=C7307qRmlMI&t=3492s)

<span id="a-repeatable-camera-conflict-in-unreal-engine" aria-hidden="true"></span>

## Reproducing Camera Conflicts in Unreal Engine Across Modes

To make conflicts repeatable, place a corner, a thin pillar, a sandy slope, and a two-character passing area in one graybox map, comparing basic Spring Arm collision (Version A) against side probes plus manual yaw priority (Version B) using identical movement and look inputs. Log manual yaw, automatic yaw, actual camera distance, sightline blockage, and geometry clipping per frame, then check three questions: whether frames opposing manual input drop, whether scenery intersections rise, and whether brief pillar occlusion still lets players read character motion.

Save the debug view alongside the actual camera feed, then test the same rules in aiming, riding, or flying modes where player goals differ and pulling in to keep the character visible could hide the landing target—requiring mode-specific priorities; this exercise is a proposed archive test and has not yet produced runtime data in this project.
