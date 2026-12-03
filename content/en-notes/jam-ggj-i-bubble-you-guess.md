---
title: Can a string of bubbles make someone guess a deer in I Bubble You Guess?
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

## A sphere is both brush and constraint

Suppose the prompt is “deer.” Use two large spheres for head and body and branches of small bubbles for antlers. A guesser may see long ears until a side view reveals the forks. This hypothetical round illustrates what 3D adds: clues have volume and occlude each other, so their silhouettes change with viewpoint. Use the mouse to place bubbles, the wheel to resize them, and right-click to switch building and deletion. The camera can move. Hong Kong Polytechnic University lists the entry as its 2025 Hong Kong site’s Most Unique Concept. The creators identify Kowloon & Kepler as the award presenter. [Creators’ controls](https://captainceleste.itch.io/i-bubble-you-guess) · [Host university’s record](https://www.polyu.edu.hk/comp/news-and-events/news/2025/0219_global-game-jam-2025/?sc_lang=en)

## Let one stroke become the surface for the next

The Unity script raycasts from the camera through the mouse position to find surfaces marked `CanBuildOnThis`. A preview moves to the hit point and aligns with the surface normal. On confirmation, the code copies the preview and gives the finished bubble the same marker. Now antlers can grow from the head instead of every sphere having to touch the floor. The wheel changes diameter within limits and the last confirmed size can seed the next bubble. [Placement script at the cited commit](https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs)

Deletion highlights a candidate by changing its material before confirmation shrinks and removes it. When several spheres lie on a single mouse ray, a preview of the selection helps prevent unintended deletions and makes revision part of drawing. [Deletion branch](https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs)

## What does another angle reveal?

Have an artist build one object from the front. Ask two guessers to describe clues from front and side respectively. Record the first disagreement, then let the artist add only three bubbles. Which shapes help recognition across views? The analysis draws on the creators’ instructions, public script, and award list. The archive did not run this version or test online multiplayer.
