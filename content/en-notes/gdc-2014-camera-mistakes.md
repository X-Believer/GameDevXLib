---
title: "Why does the camera fight your turn near a wall?"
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

In Journey, you guide a traveler across a desert and through ruins toward a distant mountaintop. Picture the traveler rounding the corner of a ruined wall. The character gets through while the orbiting camera loses its line of sight. An automatic turn can bring the traveler back into view while taking the exit you were following out of the frame. John Nesky designed Journey’s dynamic camera. His talk asks what an automatic correction should preserve in moments like this. [thatgamecompany’s game overview](https://thatgamecompany.com/journey/) · [GDC session](https://www.gdcvault.com/play/1020460/)

This study follows the talk from the opening through the audience questions. The last caption is timestamped 1:00:41. The machine transcript mishears some names and technical terms. The speaker credit follows the GDC program. The discussion below groups examples by design decision, with timestamps linking to the conference recording.

## Start with what the player needs to see

In *Journey*, players need to see their character’s body and look freely around it. A freely orbiting third-person camera asks the level designer to leave room for two moving things, the character and the camera. Nesky discusses choosing a camera and building levels for it before he gets to collision or interpolation. Try that order in a level review. At the edge of a narrow bridge, can players judge how much room remains underfoot? Use the answer to decide how much rotation to allow. Route direction, visible footholds, and landmarks in the background shape the experience before the smoothness of a camera spline enters the picture. [02:53 · Three camera approaches](https://www.youtube.com/watch?v=C7307qRmlMI&t=173s) · [06:00 · Cameras and level design](https://www.youtube.com/watch?v=C7307qRmlMI&t=360s)

## Three ways to run into a wall

| Situation | Nesky’s approach | What to check in your game |
| --- | --- | --- |
| An obstacle is about to enter the view from one side. | Probe sideways before the line between player and camera is fully blocked. That gives the camera time to move around the obstacle. | Draw the camera path through a corner. If the first correction is a large retraction in a single frame, the probe is responding too late to do more than prevent clipping. |
| The player wants to look toward the obstacle. | Preserve the requested turn and let the camera move closer to avoid the wall. | Hold the stick to the right and record the direction of output yaw. The framing can tighten while the player still sees the camera respond. |
| A narrow pillar briefly hides the character. | Allow a brief interruption to the sightline while keeping the camera itself out of the pillar. | Log character occlusion time separately from near-plane clipping. Requiring a clear sightline on every frame can make the camera jump back and forth in tight spaces. |

One way to apply these examples is to decide who controls yaw on this frame, then resolve the remaining constraints with distance, pitch, or sideways movement. A sand dune, a corner behind the character, and an obstacle to one side each call for a different evasive move. Near the end, Nesky argues against collapsing every constraint into one unpredictable optimization problem. A designer needs to know which behavior the next adjustment will affect. [12:54 · Side probes and player input](https://www.youtube.com/watch?v=C7307qRmlMI&t=774s) · [15:40 · Seven degrees of freedom and thin pillars](https://www.youtube.com/watch?v=C7307qRmlMI&t=940s) · [18:00 · Slopes and corners](https://www.youtube.com/watch?v=C7307qRmlMI&t=1080s) · [56:37 · Mistake 50](https://www.youtube.com/watch?v=C7307qRmlMI&t=3397s)

## How can a clearer view send the player the wrong way?

A camera cut can change which world direction corresponds to “forward” on the stick. The player’s thumb is still in the same place, but the movement now uses a different frame of reference. Even after adapting to the controls, the player needs landmarks to recover their bearings. The rule of thirds gives a subtler example. *Journey* can place a stationary character off-center, then return them to the middle as they run. Nesky points to riding a horse in *Shadow of the Colossus* as a case where separate forward and turning inputs allow different framing. [24:00 · Cuts and orientation](https://www.youtube.com/watch?v=C7307qRmlMI&t=1440s) · [33:00 · A counterexample to the rule of thirds](https://www.youtube.com/watch?v=C7307qRmlMI&t=1980s)

Try replaying a character crossing a narrow bridge. Hold the same stick vector as they pass through a camera trigger. For each frame, plot the direction of world velocity, the character’s distance from screen center, and whether the exit is visible. If the character drifts toward the edge, rerun once with the camera transition disabled and again with movement-input remapping disabled. Those comparisons can help separate a misjudgment caused by framing from a real change in the path produced by the input vector.

## When should the automatic camera yield?

Code can detect geometry. The level author knows why a distant mountain, a companion, or the next foothold deserves attention. Nesky uses target distance to choose how to reframe. Pulling back a little can keep two nearby characters in view as they cross. Rotating is more effective for bringing a distant point on the horizon into shot. When players turn the camera themselves, leave a delay before applying the authored cue again. Otherwise they lose their chosen view the moment they let go of the stick. [36:36 · Authored camera cues](https://www.youtube.com/watch?v=C7307qRmlMI&t=2196s) · [39:16 · Near and distant targets](https://www.youtube.com/watch?v=C7307qRmlMI&t=2356s) · [42:10 · Delay after manual control](https://www.youtube.com/watch?v=C7307qRmlMI&t=2530s)

In the section on comfort, Nesky distinguishes screen shake, head bob, field-of-view changes, and fast transitions. Adding shake to an important impact and choosing how much shake each player experiences are separate decisions you can test. In the Q&A he notes that different people can have different triggers. Let participants stop at their own pace and describe which kind of camera movement caused discomfort. [48:00 · Field of view and shake](https://www.youtube.com/watch?v=C7307qRmlMI&t=2880s) · [53:16 · Fast transitions](https://www.youtube.com/watch?v=C7307qRmlMI&t=3196s) · [58:12 · Audience questions](https://www.youtube.com/watch?v=C7307qRmlMI&t=3492s)

## A repeatable camera conflict in Unreal Engine

Build a graybox with a corner, a thin pillar, a sandy slope, and a space where two characters pass one another. In version A, use the Spring Arm’s basic collision handling. In version B, add side probes and give manual yaw priority. Replay the same movement and look inputs in both. Each frame, record manual yaw, automatic yaw, actual camera distance, sightline obstruction, and geometry clipping. How often does the camera turn against the stick? Does it intersect scenery more often? When a pillar briefly blocks the view, can the player still judge where the character is going?

Save the debug display beside the actual camera view. Then run the same rules while aiming, riding, or flying. Each mode asks the player to do something different. If pulling closer keeps the character visible but hides the landing point, that mode needs a different priority. This is a proposed exercise for the archive. It has yet to produce measurements in this project.
