---
title: "Two chests enter interaction range. Which one gets the prompt?"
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

Stand between two adjacent chests and turn the camera slightly. The prompt can jump to the other chest. To understand the change, inspect the volume that gathers candidates separately from the rule that picks among them.

## How is a focus target chosen?

Only a locally controlled pawn searches on update. From the eye viewpoint, the component sweeps a sphere along the view direction against the configured object channels. It clears the old focus, scans the results, and stops at the first actor implementing the interaction interface. The code does not score screen-center angle or favor last frame's target. A wider sweep can admit more actors at the edges without making the centered one easier to select. [Local pawn gating and sweep shape](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L27-L68) · [Candidate filtering and prompt reuse](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113)

With a focus, the component creates or reuses a prompt widget and points its `AttachedActor` at that actor. Without one it removes the widget from the viewport. Pressing Interact sends the actor focused at that moment to the server, where the interface dispatches the behavior. Log both the actor shown by the prompt and the one selected on keypress, especially while the camera moves. [Candidate filtering and prompt reuse](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113) · [Interaction request and selected actor](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L116-L131)

## Compare two candidates at a similar distance

Place one object near the center of the view and one off to the side. Move slowly across them and record result order and focus. If the intended design favors the center, the same sweep could feed a scoring rule based on angle and distance, retaining the previous focus for near ties. That would change selection independently of widget rendering.

## Where to follow along

Lecture 4, lesson 2 reads the viewpoint at 09:07. Lecture 18, lesson 3 covers channels at 10:45, and lecture 19, lesson 2 covers the local/network split at 13:13. The source links point to Shuyang Xing’s learning commit `be43c84`.
