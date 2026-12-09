---
title: "Unreal Engine 5.3 Editor Tooling: Mapping a Batch Transform to a Single Undo Step"
subtitle: "Read the contract of Shuyang's UE 5.3 batch-transform tool, then measure coordinates in the editor after a move, an undo and a redo."
group: "UE 编辑器工具"
kind: "源码走读"
categories: ["engine", "source"]
keywords: ["ExtendEditor", "Editor Utility Widget", "editor extensions", "Batch editing", "revoke", "redo", "transaction", "FScopedTransaction", "UObject::Modify", "Root Component", "transformation", "Ctrl+Z"]
sourceAuthors: ["Shuyang Xing", "Epic Games"]
status: "源码与编辑器实测"
sources: [{"label": "Shuyang Xing · QuickActorActionsWidget.cpp · Fixed Submission", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/ActorAction/QuickActorActionsWidget.cpp#L110"}, {"label": "Epic · UE 5.3 ScopedEditorTransaction", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/ScopedEditorTransaction?application_version=5.3"}, {"label": "Epic · UObject::Modify", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/CoreUObject/UObject/Modify"}, {"label": "Epic · FScopedTransaction", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Editor/UnrealEd/FScopedTransaction"}]
related: ["shuyang-projects", "looman-framework-lifetime"]
---

In daily level-editing workflows, batch operations are among the biggest productivity multipliers. Consider a classic scenario: a level designer selects two point lights in the viewport, clicks a custom tool button to randomize their transforms in bulk, decides the result isn't quite right, and presses Ctrl+Z once. The designer's expectation is crystal clear—both lights should return to their exact starting positions in a single undo step.

To make custom batch tools honor this intuition reliably, we need to look under the hood of Unreal Engine's transaction system and align our batch modification logic, object state recording, and undo stack boundaries.

<span id="what-does-a-click-in-the-source-code-do" aria-hidden="true"></span>

## Analyzing the Boundaries of Batch Randomization

In a pinned commit of the open-source learning repository Learning_ExtendEditor, UQuickActorActionsWidget::RandomizeActorTransform provides a clean example of a batch editor widget. Before wiring undo support into a tool like this, we first need to inspect the exact boundaries of what it modifies on selected actors. [Implementation of tools, starting from line 110](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/ActorAction/QuickActorActionsWidget.cpp#L110)

When triggered, the function checks which transform options are enabled in the UI, queries the Editor Actor Subsystem for currently selected actors, and safely skips any null pointers during iteration. Across each transform dimension, its behavior follows distinct rules:

Rotation: Reads the current rotation angles and adds an independent random delta to each enabled axis (Yaw, Pitch, or Roll).

Scale: Samples a single random float and overwrites all three axes (X, Y, and Z) with that identical value. For example, if an actor starts with a scale of (2, 1, 1) and the tool samples 0.5, the resulting scale becomes (0.5, 0.5, 0.5). Preserving original proportions via uniform multiplication would be a separate, deliberate design specification. [Implementation of Scaling and Translation](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/ActorAction/QuickActorActionsWidget.cpp#L162)

Location Offset: Samples random offset values strictly along the world X and Y axes, while explicitly passing 0 for the Z axis in this code path. Even if the editor UI exposes minimum and maximum input fields for Z, having those UI controls does not mean this specific execution path applies a Z-axis offset. [Offset range declaration](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Public/ActorAction/QuickActorActionsWidget.h#L99)

| options | actual write | Meaning for the user |
| --- | --- | --- |
| Yaw, Pitch, Roll | Each enabled axis is sampled once, and the readings from each are added together at the angle read back at that time. | Axes can be enabled individually, and adjustments will be affected by the object's original orientation. |
| zooming | Sample a value, setting all three axes to this value | If an object with the original ratio of (2, 1, 1) is drawn with a probability of 0.5, the result will be (0.5, 0.5, 0.5). |
| offset | Select a random value for X and Y in the world coordinates, and set Z to 0 explicitly. | The upper and lower limits of the header are both three-dimensional vectors. Even if both Z values are set to 50, this path will not elevate the object. |

Pinpointing these exact data flows matters because the undo system only tracks the underlying property states that your code actually mutates.

<span id="how-to-access-the-undo-history-for-a-batch-operation" aria-hidden="true"></span>

## Transaction Scopes and Pre-Modification State Recording

Inspecting the body of RandomizeActorTransform reveals that it does not explicitly construct a transaction scope inside the function itself. In practice, however, you should never declare a UI button incapable of undo solely because a single inner function lacks transaction code—you must audit both the outer call chain and the specific objects whose properties are being mutated.

In Unreal Engine, grouping multiple loop iterations into a single undo history entry relies on two mechanisms working together:

Defining the Transaction Scope: In C++, FScopedTransaction establishes the lifecycle boundary for a batch operation. In Python editor scripts, unreal.ScopedEditorTransaction paired with a with statement wraps the entire loop inside a single transaction context. [FScopedTransaction](https://dev.epicgames.com/documentation/unreal-engine/API/Editor/UnrealEd/FScopedTransaction) · [Python transaction scope in UE 5.3](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/ScopedEditorTransaction?application_version=5.3)

Snapshotting Before Mutation: Opening a transaction alone does not tell the engine which data changed. Every UObject about to be altered must have Modify() called on it before its properties are written, instructing the transaction system to archive its pre-edit snapshot. [UObject::Modify](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/CoreUObject/UObject/Modify)

> This applies to the objects participating in the editor transaction. The return value from `Modify()` indicates whether the object was actually saved to the transaction buffer.

For actors with scene hierarchies such as point lights, world location is directly tied to the actor's root component. Consequently, a robust batch location loop should invoke Modify() on both the actor and its root component inside the active transaction prior to assigning new coordinates.

```python
with unreal.ScopedEditorTransaction("Move two lights"):
    for actor in actors:  # Both lights share one undo operation because the loop is inside the transaction.
        root = actor.get_editor_property("root_component")
        actor.modify()
        root.modify()     # Record the component state before writing the new position.
        p = actor.get_actor_location()
        actor.set_actor_location(unreal.Vector(p.x, p.y + 20, p.z), False, False)
```

<span id="reading-the-position-back-four-times-in-ue-532" aria-hidden="true"></span>

## Isolated Verification in a Clean Project

To isolate transaction behavior from complex UI state, we ran a standalone verification in a blank test project on Unreal Engine 5.3.2, completely separate from the learning repository's widget buttons.

Two point lights were placed in the level at initial world coordinates (in centimeters) of A (0, 0, 40) and B (120, 30, 40). Using a Python test script, we wrapped the batch update inside a single ScopedEditorTransaction: iterating over both lights, calling actor.modify() and root.modify() first, and then shifting both actors by +20 cm along the world Y axis to reach A (0, 20, 40) and B (120, 50, 40).

After applying the offset, executing TRANSACTION UNDO once and reading the coordinates back via get_actor_location confirmed that lights A and B returned simultaneously to (0, 0, 40) and (120, 30, 40). Executing TRANSACTION REDO once immediately restored both lights to (0, 20, 40) and (120, 50, 40).

| moment | Light A | Light B |
| --- | --- | --- |
| Before operating | (0, 0, 40) | (120, 30, 40) |
| Move to Y Mobile 20 worldwide | (0, 20, 40) | (120, 50, 40) |
| undo once | (0, 0, 40) | (120, 30, 40) |
| redo | (0, 20, 40) | (120, 50, 40) |

## Migrating to Randomization Tools and Hierarchy Edge Cases

When porting this verified transaction pattern back into a randomized batch tool, two engineering details require careful attention.

First is how you validate Redo behavior. Because a randomization tool generates random numbers during the initial execution, triggering Redo after an Undo must restore the exact state produced by that first pass. Validation must compare each actor against its saved post-transform snapshot rather than re-running the random number generator on redo.

Second is accounting for parent-child hierarchies and coordinate spaces. If the two lights are parented under rotated objects, the specification must first define whether the batch transform operates in World Space, Parent Space, or Local Space. When debugging transform discrepancies inside nested hierarchies, set up a test case with a parent node rotated by 90 degrees and log both world locations and relative locations across transform, undo, and redo steps—this cleanly separates coordinate-space math issues from transaction snapshot bugs (note: this rotated-parent test case is outlined here as a diagnostic design and has not yet been executed).
