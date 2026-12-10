---
title: "Why Moving Platforms in Celeste Remember Their Passengers First"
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

In Celeste, Madeline can stand atop moving platforms as well as cling to shifting walls. Suppose she is hanging onto the side of a moving wall: if the wall pulls away, the game needs to carry her in the same direction; if the wall moves toward her instead, that exact same one-pixel step must push her aside. These two opposite reactions hinge on the order of execution—a design rooted in the pixel-based collision system Celeste shares with TowerFall.

<span id="the-wall-is-at-the-fifth-pixel-and-the-character-moves-only-026-steps-per-step-how-can-it-reach-it" aria-hidden="true"></span>

## How Does a Sub-Pixel Speed Hit a Wall Five Pixels Away?

Maddy established a core constraint for both platformers: collision boxes for characters and solid platforms must align strictly to integer pixels, while movement speeds can use decimals. Under this setup, the movement layer accepts the requested displacement for the current frame and stores any leftover decimal remainder for the next frame, leaving gravity, velocity calculations, and post-collision reactions to the character's own logic. On axes containing obstacles, the movement layer checks the next grid cell pixel by pixel, allowing slow-moving characters to traverse smoothly without enlarging their collision boxes or jittering visually to fake sub-pixel positions. [The author's implementation of the Actor](https://www.maddymakesgames.com/articles/celeste_and_towerfall_physics/index.html)

You can trace this behavior with pen and paper: start at zero, add 0.26 on each step, round to the nearest integer to determine the actual step distance, and subtract that integer from the running remainder. Over four consecutive iterations, the actual step sizes come out to 0, 1, 0, and 0, leaving a remainder of 0.04. Now, place a solid wall in the grid cell the character is about to enter. The movement layer reports the exact same collision event whether the moving object is a walking character or a bouncing projectile, letting their respective callbacks decide whether to stop dead or bounce off. This separation turns "how far you want to go," "how far you actually go," and "what to do after hitting something" into three distinct, observable steps.

<span id="on-the-same-platform-how-far-can-passengers-and-the-pushed-person-move" aria-hidden="true"></span>

## How Far Do Passengers and Pushed Objects Move on the Same Platform?

When updating a moving platform, the author follows a strict three-step sequence: record everyone currently riding the platform first, move the platform itself second, and check for overlaps at the platform's new position last. This order dictates whether a character clinging to the side of a wall can ride along—if passenger detection were delayed until after the platform moved, those original side contact points would already be broken. Furthermore, if the same character appears in the initial passenger list and also overlaps with the platform's new position, the engine must prioritize pushing over carrying; otherwise, the same platform displacement gets applied twice. [Moving Solids and The Heavy Lifting](https://www.maddymakesgames.com/articles/celeste_and_towerfall_physics/index.html)

A simple number line illustrates why passengers and pushed objects travel different distances. Imagine a platform initially occupying the half-open interval [0, 4) that shifts three units right to occupy [3, 7). To its right sits a two-unit-wide box occupying [5, 7). As the platform advances, it only needs to push the box's left edge to 7, meaning the box should move two units; if the code blindly transfers the platform's full three-unit displacement to the box, the box will slide an extra unit too far. Conversely, a passenger standing on top of the platform requires the full three units to maintain their relative footing. Testing just these two actors—a top passenger and a side box—is enough to expose flaws in many implementations whose motion looks "mostly fine" at a glance.

<span id="how-to-conduct-acceptance-testing-for-ue-prototypes" aria-hidden="true"></span>

## How to Run Acceptance Tests for an Unreal Engine Prototype

To prototype and verify this platform behavior in Unreal Engine, set up an isolated greybox level containing one horizontally moving platform, one static obstacle, and two test characters. Enable debug drawing to simultaneously display the pre-movement contact boxes, the platform's updated position, and both the requested and achieved displacement vectors for each character. Run three test passes using the exact same platform trajectory while changing only the characters' starting positions: first test a passenger standing on top, next test a character placed exactly one grid unit away from the side, and finally place a stationary wall to block a riding passenger mid-transit.

Following the third proposed greybox test case—where a top-riding passenger is blocked by a static wall mid-carry—it is essential to distinguish how the author's reference implementation actually handles this boundary. During a standard carry pass, the moving solid invokes MoveX on the rider with a null collision callback; consequently, a blocked rider simply stops moving along that axis without triggering Squish from the carry obstruction alone. Only the push branch passes Squish as the collision callback. If a platform pushes an actor into a solid barrier with zero remaining pixels to retreat into, the Squish callback fires.

While the reference example's default Squish destroys the actor, production games can override it for context-specific outcomes; if the UE prototype intends to enforce a different rule, the expected behavior must be explicitly documented in the acceptance criteria and implemented directly rather than assuming carry-into-wall automatically triggers a squish death in the source model.

Finally, keep the scope constraints in view: the original architecture assumes a 2D axis-aligned integer pixel grid, so slopes, rotating platforms, continuous 3D collision, and networked multiplayer prediction all require separate, dedicated verification.

**Interview Follow-Up**: Suppose a character is standing on top of a moving platform while pressed flush against a side wall, and the movement bugs out. How can you tell from the logs whether the failure stems from contact classification, double-applied displacement, or post-obstruction handling? Log four values on every movement step: the initial passenger set before the platform moves, the overlap set after the platform moves, the final resolution branch chosen, and the character's actual resulting displacement. Compare the log frame by frame against your manual paper trace—the very first value that diverges tells you exactly which stage of the implementation to fix.
