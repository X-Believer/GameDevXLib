---
title: "I Bubble You Guess: How Do You Help a Friend Guess a Deer Using Only Spheres?"
subtitle: A Hong Kong jam entry brings drawing-and-guessing into 3D. Its Unity implementation lets each confirmed bubble support the next stroke.
kind: Jam 作品分析
group: Global Game Jam · 香港站
year: '2025'
categories:
- jams
- design
sourceAuthors:
- Jiaqi
- I Bubble You Guess 团队
keywords: guessing game, spatial reasoning, building, Unity, raycast, Hong Kong
status: 作者源码与站点奖项对读
sources:
- label: Creators’ controls
  url: https://captainceleste.itch.io/i-bubble-you-guess
- label: Hong Kong Polytechnic University · award list
  url: https://www.polyu.edu.hk/comp/news-and-events/news/2025/0219_global-game-jam-2025/?sc_lang=en
- label: Team source · BubbleSpawnPC.cs
  url: https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs
---

Picture a hypothetical round where the secret prompt is “deer.” Working strictly with spherical primitives in 3D space, the artist drops two large spheres for the head and torso, then branches two trails of smaller bubbles upward to suggest antlers. Looking straight on, a guesser might first mistake those clusters for long ears—only changing their answer once they orbit to the side and spot the forks. That shift in perception captures how *I Bubble You Guess* reworks traditional drawing-and-guessing games: clues carry physical volume and occlude one another, meaning the silhouette transforms as the viewer moves.

<span id="a-sphere-is-both-brush-and-constraint" aria-hidden="true"></span>

## A Sphere Acts as Both Brush and Constraint

The creators build the interaction around a compact control loop: click the mouse to place a bubble, scroll the wheel to scale it, right-click to toggle between building and deleting, and move the camera freely around the scene. Stripped of freehand strokes or varied meshes, players have to rely on proportion and spatial stacking to communicate recognizable anatomy. Hong Kong Polytechnic University’s 2025 Hong Kong site award listing recognizes the project for Most Unique Concept, and the creators’ page notes Kowloon & Kepler as the award presenter. [Creators’ controls](https://captainceleste.itch.io/i-bubble-you-guess) · [Host university’s record](https://www.polyu.edu.hk/comp/news-and-events/news/2025/0219_global-game-jam-2025/?sc_lang=en)

<span id="let-one-stroke-become-the-surface-for-the-next" aria-hidden="true"></span>

## Letting One Stroke Become the Surface for the Next

For antlers to sprout directly from a sculpted head rather than forcing every sphere to rest on the floor, bubbles need to stack onto one another reliably. On each frame, the script casts a ray from the camera through the mouse cursor, checking hit surfaces via TryGetComponent for a CanBuildOnThis component. When a valid surface is found, a preview bubble snaps to the hit point and aligns with the surface normal. Upon confirmation, the code duplicates the preview and calls AddComponent to attach CanBuildOnThis to the newly placed sphere as well. That single step turns every finished bubble into a buildable foundation, allowing antlers to sprout directly from a deer’s head.

Sizing stays controlled during rapid construction: the scroll wheel adjusts sphere diameter within defined minimum and maximum limits, and the last confirmed size can carry over to seed the next bubble. Switching to deletion mode introduces a deliberate safeguard. Rather than erasing a sphere immediately, the script highlights the targeted candidate by swapping its material, shrinking and removing the object only after confirmation. Because a single mouse ray frequently intersects multiple overlapping spheres in a 3D build, previewing which bubble is queued for removal curbs accidental deletions and keeps revision fluid. [Placement script at the cited commit](https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs) · [Deletion branch](https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs)

<span id="what-does-another-angle-reveal" aria-hidden="true"></span>

## What Does Another Camera Angle Reveal?

To examine how heavily recognition depends on viewpoint, one practical exercise is to have an artist construct an object strictly from a front-facing camera, then ask two guessers to describe the visual clues they see from the front and side respectively. Pinpointing the exact feature where their descriptions first diverge—and limiting the artist to just three additional bubbles to resolve it—helps isolate which volumes carry cross-angle readability and exposes shapes that only convince from the builder’s original perspective. This analysis is based on the creators’ instructions, public script, and award records; the archive did not run this build or test its online multiplayer functionality.
