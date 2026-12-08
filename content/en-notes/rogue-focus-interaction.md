---
title: "Two Chests Enter Range Together: Which One Gets the Prompt?"
subtitle: "A sphere sweep defines which actors can be considered, but the order of accepted hits decides which prompt appears."
kind: "课程对读"
group: "ActionRoguelike · 交互设计"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE interaction focus sphere sweep actor interface AttachedActor prompt camera"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Local pawn gating and sweep shape", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L27-L68"}, {"label": "Candidate filtering and prompt reuse", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113"}, {"label": "Interaction request and selected actor", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L116-L131"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

Standing between two adjacent chests and nudging the camera slightly can sometimes make the interaction prompt jump abruptly from one to the other. Making sense of this feel requires separating the volume that gathers valid candidates from the rule that picks a single winner among them.

<span id="how-is-a-focus-target-chosen" aria-hidden="true"></span>

## Sphere Sweeps and First-Hit Selection

Under the current implementation, only a locally controlled pawn runs the interaction search on each update. Starting from the character's eye viewpoint, the component sweeps a sphere of a set radius along the view direction, collecting hits against configured object channels.

Once the hit array returns, the component clears the previous focus, scans through the results sequentially, and halts at the very first actor that implements the interaction interface [Local pawn gating and sweep shape](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L27-L68). [Candidate filtering and prompt reuse](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113) The code neither scores the angle relative to the screen center nor applies extra weight to retain last frame's target. Consequently, widening the sweep radius admits more peripheral objects into the candidate pool without actually making a dead-center object easier to select.

When a valid focus exists, the component creates or reuses a single prompt widget and simply points its `AttachedActor` to that target; if no target is found, the widget is removed from the viewport. [Candidate filtering and prompt reuse](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113) Pressing the Interact key sends whichever actor is focused at that exact instant to the server, where the interface dispatches the underlying behavior. [Interaction request and selected actor](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L116-L131) When debugging target mismatches—especially while the camera is still in motion—it helps to log both the actor displayed by the UI prompt and the actor actually submitted on keypress.

<span id="compare-two-candidates-at-a-similar-distance" aria-hidden="true"></span>

## Testing and Refining the Selection Rule

To observe this selection behavior firsthand, place two interactable objects at a similar distance from the player—one near the center of the view and the other off to the side. Strafe slowly across them while logging both the raw hit result order and the resolved focus.

If the intended design favors objects closer to the screen center, the existing sphere sweep can still be used to gather candidates, while the post-sweep selection step is replaced with a scoring pass. Evaluating candidates by view angle and distance—and retaining the previous focus during near ties—would stabilize target switching. Notably, this change governs target selection alone and remains completely independent of how the prompt widget is rendered.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Reference Checkpoints

To cross-check the implementation details alongside the walkthrough, refer to the following timestamps and commit history:

* **Viewpoint lookup**: Lecture 4, lesson 2 at 09:07
* **Collision channels**: Lecture 18, lesson 3 at 10:45
* **Local/network query split**: Lecture 19, lesson 2 at 13:13
* **Source reference**: Shuyang Xing’s learning commit `be43c84`
