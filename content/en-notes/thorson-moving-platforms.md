---
title: "Why do Celeste’s moving platforms remember their riders before they move?"
subtitle: "Following Maddy Thorson's two types of collision objects, there was one manual calculation for platform pushing, one side-hooking along with a wall collision."
kind: "文章精读"
group: "玩法程序"
categories: ["design", "authors", "engine"]
sourceAuthors: ["Maddy Thorson"]
status: "原文精读"
keywords: "Celeste TowerFall Blue Mobile Platform Pixel Collision Subpixel Integer AABB IsRiding Squish"
related: ["patel-pathfinding-astar", "gdc-2013-mark-of-the-ninja"]
sources: [{"label": "Maddy Makes Games · Celeste & TowerFall Physics · Author's Full Text and C# Pseudocode", "url": "https://www.maddymakesgames.com/articles/celeste_and_towerfall_physics/index.html"}]
---

In Celeste, Madeline can cling to walls and stand on moving platforms. If she hangs from the side of a moving wall, the wall needs to carry her when it shifts. If the wall instead moves into her, the same one-pixel step needs to push her aside. The two results depend on the order of the checks, part of a collision approach also used in TowerFall.

## The wall is at the fifth pixel, and the character moves only 0.26 steps per step. How can it reach it?

Maddy has chosen a constraint for two platform games: the collision boxes for characters and entities are positioned in integer pixels, while speeds can be represented with decimals. The movement layer receives the current displacement and stores the decimals for the next frame; the character determines its gravity, speed, and behavior after colliding with walls. On axes with obstacles, the movement layer checks every pixel as it moves. This way, slow-moving characters do not need to rely on enlarged collision boxes or jittering to represent decimal positions. [The author's implementation of the Actor](https://www.maddymakesgames.com/articles/celeste_and_towerfall_physics/index.html)

Starting from zero, add 0.26 each time. First, take the nearest integer, and then subtract that number from the remaining amount. The actual step sizes obtained in four consecutive trials are 0, 1, 0, 0, respectively. The remaining amount is 0.04. Now, place the wall in the cell that will be entered. The movement layer can report the same collision for normal walking and bouncing items. The respective callbacks will determine whether to stop or bounce. This experiment turns "how far you want to go," "how far you actually go," and "what to do after hitting something" into three observable questions.

## On the same platform, how far can passengers and the pushed person move?

The author will first record who is currently on the platform, then move the platform, and finally check who is overlapping. The sequence determines whether a side-hanging character can follow along. If the passenger detection is delayed, the old contact points may disappear after the platform moves. When the same character overlaps with a new position, pushing is prioritized; otherwise, the same movement might be counted twice. [Moving Solids and The Heavy Lifting](https://www.maddymakesgames.com/articles/celeste_and_towerfall_physics/index.html)

Draw a number line. The platform originally occupied the half-open interval [0, 4), and after shifting three grids, it now occupies [3, 7). There is a two-grid wide box on the right that originally occupied [5, 7). The platform only needs to push the left edge of the box to 7, which will require the box to move two grids. If the three-grid displacement of the platform is reversed, the box will slide one more grid. Conversely, the passenger standing at the top of the platform needs a complete three grids to maintain their relative position. These two scenarios reveal many aspects of how "smooth motion" can be achieved.

## How to conduct acceptance testing for UE prototypes

In the independent greybox level, place a horizontal platform, a fixed obstacle, and two test characters. Use debugging drawings to mark the contact box before movement, the new position of the platform, and the displacement required and achieved by each character. Start with testing the upper passenger, then the character positioned just one grid space away on the side, and finally have the passenger blocked by a wall. The three wheels only change the initial position, while keeping the same platform trajectory.

In the final round, it is necessary to make design decisions: both feedback options—slipping when carrying and triggering a squeezed state when there is nowhere to retreat—may be acceptable. Write down expectations for testing before choosing a specific strategy for the UE movement component. The original explanation refers to two-dimensional characters with axis alignment and integer grids. Asphalt surfaces, rotating platforms, continuous three-dimensional collisions, and multiplayer predictions all require their own acceptance cases.

**Interview Follow-up** If the character is standing on the top of the platform and close to the side wall, how can we determine from the logs whether the fault is due to contact issues, repeated displacement, or processing after obstruction? Record the old passenger set, the overlapping set after movement, the final branch used, and the actual displacement for each step. Identify the first value that differs from the theoretical analysis, and then modify the implementation accordingly.
