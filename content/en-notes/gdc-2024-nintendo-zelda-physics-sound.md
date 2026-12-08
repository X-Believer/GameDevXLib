---
title: "How Tears of the Kingdom Keeps the World Running When a Board Jams a Gate"
subtitle: "A shrine gate, a paddleboat, and sound traveling around a cave corner show how Nintendo built physics and audio around shared world rules."
year: "2024"
kind: "GDC 精读"
group: "GDC 2024"
categories: ["gdc","design","engine"]
speakers: ["Takuhiro Dohta","Takahiro Takayama","Junya Osada"]
keywords: ["Tears of the Kingdom","Ultrahand","multiplicative gameplay","rigid-body constraints","water resistance","audio occlusion","voxel pathfinding","reverberation"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · Session and speakers","url":"https://www.gdcvault.com/play/1034667/Tunes-of-the-Kingdom-Evolving"},{"label":"GDC · Official recording","url":"https://www.youtube.com/watch?v=N-dPDsLTrTE"},{"label":"Public English machine transcript","url":"https://dklassic.github.io/GDC-transcript/?v=N-dPDsLTrTE"}]
related: ["tga-2023-zelda-tears-of-the-kingdom","gdc-2015-foddy-physics","gdc-2024"]
---

In one shrine in *The Legend of Zelda: Tears of the Kingdom*, the intended puzzle asks players to resize a block of ice to weigh down a switch, raising a gate so they can pass through. After Nintendo changed how that gate moved under the hood, players could also wedge an object underneath to prop it open. What looks like an extra puzzle shortcut actually reflects a broader shift from scripted animations to systemic rules across both physics and audio.

At GDC 2024, technical director Takuhiro Dohta, lead physics programmer Takahiro Takayama, and lead sound engineer Junya Osada walked through how this change came about, and why an improvised wagon can sound convincing without a single recording of a complete wagon. This analysis cross-checks the session records against the full public English machine transcript of the official YouTube recording, covering the opening at 00:07 through the closing thanks at 1:02:29 (timestamps refer to the public recording with live English interpretation). [Official recording](https://www.youtube.com/watch?v=N-dPDsLTrTE) · [Public transcript](https://dklassic.github.io/GDC-transcript/?v=N-dPDsLTrTE)

<span id="let-collision-affect-the-gates-motion" aria-hidden="true"></span>

## Letting Collision Override a Gate's Path

Even in *Breath of the Wild*, Octo Balloons could already be attached to other objects to give them lift. During early prototyping for the sequel, the team forced existing props together in the previous game's engine and managed to build a working vehicle out of a board and gears borrowed from a dungeon. Once Ultrahand handed that same freedom of assembly to players, any mechanism that drove blindly through contact along a fixed animation path became a liability. [06:42, balloons and assembly prototypes](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=402s)

The original gate was implemented as a kinematic body, meaning the reaction force from a dynamic object underneath could not alter its motion—leaving the physics solver to resolve the overlap entirely at the expense of the object caught below. [13:41, the problem with kinematic bodies](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=821s) Takayama converted the gate into a dynamic rigid body, restricted its travel with a slider constraint, and added a motor to drive it. The gate could still open and close as designed, but contact was now resolved mutually between the gate and whatever obstructed it. The original ice-block puzzle remained intact, while propping the gate open became an equally valid solution. [17:14, changing the gate's drive](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1034s)

<span id="a-wheel-and-the-water-can-make-a-paddleboat-together" aria-hidden="true"></span>

## How Wheels and Water Jointly Drive a Paddleboat

The same component-driven design governs vehicle propulsion. In the talk, a wheel is broken down into three separate rigid bodies: the wheel itself, a motor, and a shaft. Torque from the motor spins the wheel, and friction against the ground generates traction. [23:25, paddleboats and wheel construction](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1405s) When a player attaches those exact same wheels to a board in water, the water system calculates drag based on the surface area projected along the direction of motion. A board pushing face-first through the water behaves very differently from one slicing edge-first. In effect, a paddleboat moves not because the game recognizes a "boat," but because the parts and the water each follow their own existing rules. [25:09, drag from projected area](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1509s)

Relying purely on raw geometry, however, does not always match human intuition. Boards were modeled thicker than real planks so players could spot and grab them easily; calculating their mass straight from that volume and material density made them feel far too heavy. Artists, designers, and programmers stepped in together to tune mass and inertia so the physical response matched what players expected from looking at the prop. A reusable set of systemic rules still depends on part properties calibrated to hold up in actual levels. [28:50, tuning material and shape](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1730s)

<span id="work-out-what-makes-a-sound-and-how-it-reaches-the-player" aria-hidden="true"></span>

## Splitting Audio into Generation and Propagation

When players can build vehicles of any shape, the audio engine can no longer rely on pre-recorded vehicle loops. Osada used an assembled wagon to illustrate how sound is divided into two distinct jobs. The first layer generates sounds dynamically based on how rigid bodies move, their size, and their material. A rolling wagon layers together the sounds of turning wheels, a rattling wooden bed, and clinking chains; swap to a paddleboat in water, and the contact between wheels, boards, and water produces an entirely different acoustic mix. [57:05, assembling a wagon's sound](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3425s)

The second layer governs how those sounds travel to the player. Air absorbs high frequencies more strongly over distance, naturally muffling faraway sources. Indoors, wall distances and material absorption values help estimate reverberation, while inside caves or irregular terrain, the engine searches through terrain voxels to find a valid propagation path around obstacles or through doorways—meaning an opening or closing gate directly alters the acoustic path. [47:15, air absorption](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=2835s) · [50:26, estimating reverberation](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3026s)

Crucially, the listener logic splits directional cues from occlusion checks. Orientation and spatial panning are calculated from the camera's position, whereas the sound-path search runs between the sound source and Link. This keeps third-person camera rotation feeling spatially grounded while ensuring that what you hear through a wall stays anchored to where the character actually stands. [52:23, voxel paths and the listener](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3143s)

<span id="put-the-physics-and-audio-together-in-one-corridor" aria-hidden="true"></span>

## Prototyping Tip: Testing Physics and Audio in One Corridor

To test how well physics and audio systems interlock in your own prototype, you can set up a compact testbed in a single short corridor containing a motorized gate, a wooden wedge, and a continuous sound source.

Start by locking the camera angle and source volume, then use the wedge to jam the descending gate. Record the lowest point the gate reaches, how far the wedge gets displaced, and how the audio shifts when the doorway is fully open, completely shut, or left slightly ajar. Next, walk the character along the wall while swinging the camera around to the opposite side to check whether the sound abruptly bleeds through the wall along with the camera. You can also use blind checks to test player intuition: ask testers where they expect the gate to stop before sliding the wedge underneath, and turn off the display while rotating the camera to see if audio cues alone tell them what stands between their character and the source.
