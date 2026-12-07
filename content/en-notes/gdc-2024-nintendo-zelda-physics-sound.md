---
title: "How did Tears of the Kingdom keep its world working when a player jammed a gate?"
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

In one shrine in *The Legend of Zelda: Tears of the Kingdom*, players can resize a block of ice to weigh down a switch, then pass through the raised gate. When Nintendo changed how the gate moved, a player could also wedge something under it to keep it open. At GDC 2024, technical director Takuhiro Dohta, lead physics programmer Takahiro Takayama, and lead sound engineer Junya Osada explained how that change happened and why a wagon could sound convincing without a recording of a complete wagon. This study follows the full public English machine transcript from the opening at 00:07 through the closing thanks at 1:02:29. Timestamps refer to the public recording with live English interpretation. [Official recording](https://www.youtube.com/watch?v=N-dPDsLTrTE) · [Public transcript](https://dklassic.github.io/GDC-transcript/?v=N-dPDsLTrTE)

## Let collision affect the gate's motion

Octo Balloons in *Breath of the Wild* could already be attached to other objects to lift them. For an early sequel prototype, the team forced existing props together in the previous game's engine and made a vehicle from a board and gears borrowed from a dungeon. Ultrahand gave players that ability to improvise, and mechanisms that drove through contact on a prescribed path became liabilities. The original gate was a kinematic body, so the reaction from a dynamic object underneath could not change the gate's motion. Resolving the overlap was left to the solver and the object caught underneath. Takayama made the gate dynamic, used a slider constraint to restrict its travel, and added a motor to move it. It could still open and close as intended, with contact now resolved between the gate and the obstruction. The ice-block puzzle still worked, and propping the gate open became a viable solution. [06:42, balloons and assembly prototypes](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=402s) · [13:41, the problem with kinematic bodies](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=821s) · [17:14, changing the gate's drive](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1034s)

## A wheel and the water can make a paddleboat together

The talk breaks a wheel down into three rigid bodies, with a wheel, motor, and shaft. Torque from the motor turns the wheel, and friction at the ground produces traction. Attach wheels and a board in water and drag is calculated using the area projected along the direction of motion. A board moving face first through water behaves differently from one moving edge first. Each part contributes its existing behavior to the craft. The team still tuned how each prop felt. Boards were made thicker to help players see and handle them, but calculating their mass directly from the resulting volume and material density made them feel too heavy. Artists, designers, and programmers adjusted mass and inertia to match what players expected from looking at the object. A reusable set of rules still needs parts with properties that hold up in levels. [23:25, paddleboats and wheel construction](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1405s) · [25:09, drag from projected area](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1509s) · [28:50, tuning material and shape](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1730s)

## Work out what makes a sound and how it reaches the player

Osada uses an assembled wagon to explain two jobs. Sounds arise from how bodies move, their size, and their material. A wagon gets rolling wheels, a rattling bed, and chains. A paddleboat gets a different mixture from the wheels and boards meeting the water. Propagation does its own work. Air absorbs high frequencies more strongly, wall distances and absorption help estimate indoor reverberation, and a search through terrain voxels establishes a path around obstructions or through a doorway. Listener calculations use the camera position, while the sound-path search runs between the source and Link. A third-person camera can swing to keep the action in view, and the question of whether a wall obstructs the sound still follows the character. [47:15, air absorption](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=2835s) · [50:26, estimating reverberation](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3026s) · [52:23, voxel paths and the listener](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3143s) · [57:05, assembling a wagon's sound](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3425s)

## Put the physics and audio together in one corridor

For a small prototype, put a motorized gate, a wedge, and a continuous sound source in one short corridor. Fix the camera and source volume, then jam the gate and record how far the gate falls, how far the wedge moves, and what changes in the sound when the opening is clear, blocked, or left ajar. Walk the character along the wall while swinging the camera to the other side. Ask the player where they expect the gate to stop before they place the wedge. With the picture switched off, see whether the sound alone tells them what stands between their character and the source as the camera moves.
