---
title: "Beginner Game Math: Removing Distance Bias in Planar Field-of-View Checks with Dot Products"
subtitle: Use two characters from the Game Engine Architecture math exercises to find where distance sneaks into a dot product.
kind: 章节研读
group: 游戏引擎架构 · 3D 数学习题
categories:
- books
- engine
sourceAuthors:
- Jason Gregory
keywords: vectors, dot product, view cone, normalization, angle, perception
status: 作者站公开习题对读
sources:
- label: Author’s site · 3D Math Problems, Problem 2
  url: https://www.gameenginebook.com/resources/GEA_MathProblems.pdf
- label: Book contents and 3D math chapter
  url: https://www.gameenginebook.com/toc.html
---

When building stealth or action mechanics, one of the most common tasks is determining whether a player has entered a guard’s field of view (FOV). Many beginners studying game math encounter the publicly available 3D Math Problems exercises hosted on Game Engine Architecture author Jason Gregory’s website (specifically Problem 2 on page 3 of the PDF). This classic exercise provides two characters' positions and forward unit vectors, asking you to first determine whether a target is in front or behind using the sign of a dot product, and then check if the target falls within a horizontal vision cone of `θmax` to the left and right—with the added constraint of avoiding expensive inverse cosine (`arccos`) calls. [Companion exercises, Problem 2](https://www.gameenginebook.com/resources/GEA_MathProblems.pdf#page=3)

When translating this math into game code, beginners often successfully avoid `arccos` only to fall into another subtle trap: forgetting to normalize the displacement vector, allowing the distance to the target to corrupt the angle check.

<span id="separate-direction-from-distance" aria-hidden="true"></span>

## Why Distance Pollutes Angle Checks

Imagine a sentry standing in a level with two collinear targets positioned along the exact same ray in front of him. Intuitively, because both targets share the exact same azimuth angle relative to the sentry, they should either both be visible or both be outside the vision cone (assuming infinite sight range).

By geometric definition, the dot product of two vectors `A` and `B` equals the product of their magnitudes and the cosine of the angle between them: `A · B = |A| |B| cos(θ)`. If you only care whether a target is in front of or behind the sentry, checking the sign of the dot product is sufficient (assuming a non-zero forward vector). Because vector lengths are always positive, they do not flip the sign; a positive dot product guarantees an angle under 90 degrees.

However, the moment you narrow the vision cone to a half-angle of `θmax` and compare the dot product against a fixed cosine threshold `cos(θmax)`, unnormalized lengths ruin the math. Using a raw displacement vector multiplies the cosine by the distance to the target. You must normalize both the sentry’s forward vector and the vector pointing to the target so that their lengths equal 1, isolating the pure cosine of the angle.

<span id="put-two-targets-on-the-same-ray" aria-hidden="true"></span>

## A Numerical Example of the Error

To see how unnormalized vectors break game logic, let us walk through a concrete 2D mathematical example. Suppose a sentry stands at the origin `(0, 0)` facing straight right along the forward unit vector `(1, 0)`. The sentry’s vision cone spans 45 degrees to the left and right, giving a cosine threshold of `cos(45°) ≈ 0.707`.

Now place two targets along the same directional ray: Target A is close by at `(1, 2)`, and Target B is much farther away at `(10, 20)`.

First, look at the correct normalized approach. The displacement vector to Target A has a length of `√(1² + 2²) = √5`. After normalizing it and taking the dot product with `(1, 0)`, we get a direction cosine of `1 / √5 ≈ 0.447`. Even though Target B is ten times farther away, normalizing its displacement yields the exact same direction cosine of `1 / √5 ≈ 0.447`. Because `0.447` is less than the threshold of `0.707`, both targets lie outside the 45-degree cone, and the system rightly rejects both.

Next, see what happens if we skip normalization and compute the raw dot product directly. For Target A, we get `1 × 1 + 2 × 0 = 1`. For Target B, we get `10 × 1 + 20 × 0 = 10`. Because both `1` and `10` exceed `0.707`, the code falsely concludes that both targets are inside the field of view.

Worse still, suppose we keep the exact same direction but move Target A closer to `(0.1, 0.2)`. The raw dot product drops to `0.1`, which is less than `0.707`, causing the system to suddenly reject the target. Changing nothing except distance causes the visibility result along the exact same bearing to flip completely.

![A at (1, 2) and B at (10, 20) lie on the same ray, outside the 45-degree threshold.](/labs/archive-figures/book-gea-vision-cone-en.svg)

*Original geometry diagram showing the upper half of the view cone. Moving along the highlighted ray does not change the angular result.*

## Planar Implementation in Unreal Engine

In Unreal Engine, when implementing top-down or strictly horizontal vision checks, you can express this mathematical deduction cleanly using built-in vector utilities. Note that the following snippet is a theoretical planar example rather than a full production benchmark:

First, compute the normalized direction to the target via ToTarget = (Target - Eye).GetSafeNormal2D(), and apply the same safe 2D normalization to the character’s facing direction via Look = Forward.GetSafeNormal2D().

Calling GetSafeNormal2D() accomplishes two things at once: it scales the vector length to 1 and strips away the vertical Z component, making it ideal for flat, horizontal FOV checks. Before evaluating the angle, verify that both ToTarget and Look are non-zero vectors. Once confirmed, evaluate DotProduct(Look, ToTarget) >= Cos(HalfAngleRadians). Edge cases—such as a target overlapping the sentry’s exact position (resulting in a zero vector) or degenerate facing data—should be handled by higher-level AI perception rules; this small math snippet cannot make architectural decisions for your entire project.

```cpp
// For a top-down UE view cone, safely normalize in the plane to remove distance and pitch.
const FVector ToTarget = (Target - Eye).GetSafeNormal2D();
const FVector Look = Forward.GetSafeNormal2D();
// Let other perception rules handle a coincident target or a degenerate facing direction.
const bool bInside = !ToTarget.IsNearlyZero() && !Look.IsNearlyZero()
    && FVector::DotProduct(Look, ToTarget) >= FMath::Cos(HalfAngleRadians);
```

<span id="what-else-must-pass-before-the-observer-sees-the-target" aria-hidden="true"></span>

## Engineering Boundaries of a Complete AI Perception System

Finally, beginners should be careful not to mistake this planar FOV snippet for a complete 3D AI perception system.

In full 3D levels—such as a sniper perched on a high ledge looking down, or a turret tracking aerial drones—discarding the height component ignores vertical pitch limits. In those scenarios, you must preserve the Z component and perform full 3D vector normalization.

Furthermore, passing the angle check only confirms that a target lies within the directional cone. A robust perception pipeline must evaluate three separate conditions independently: view angle, maximum sight distance, and line-of-sight wall occlusion. Logging these three boolean checks separately in your debug tools is essential—otherwise, when a playtester reports that an NPC spotted them through a solid wall, you will have no way to tell whether the bug came from a broken raycast, an oversized sight radius, or a flawed angle threshold.
