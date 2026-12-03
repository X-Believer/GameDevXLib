---
title: "If you move two lights together, how do you make one Undo put both back?"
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

The level designer selected two lights and pressed the batch offset button once. This action disrupted the original composition, so he pressed Ctrl+Z. He needs to bring the two lights back to their original positions simultaneously. To achieve this, it's necessary to first understand what the button actually changed, and then decide how to incorporate this operation into the editor's undo history.

## What does a click in the source code do?

In the Shuyang's UE 5.3 learning project, `UQuickActorActionsWidget::RandomizeActorTransform` first checks whether a certain transformation option is enabled, then retrieves the selected object from the Editor Actor Subsystem. It iterates through each actor, skips any null pointers, and applies the enabled options to rotate, scale, and position. [Implementation of tools, starting from line 110](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/ActorAction/QuickActorActionsWidget.cpp#L110)

| options | actual write | Meaning for the user |
| --- | --- | --- |
| Yaw, Pitch, Roll | Each enabled axis is sampled once, and the readings from each are added together at the angle read back at that time. | Axes can be enabled individually, and adjustments will be affected by the object's original orientation. |
| zooming | Sample a value, setting all three axes to this value | If an object with the original ratio of (2, 1, 1) is drawn with a probability of 0.5, the result will be (0.5, 0.5, 0.5). |
| offset | Select a random value for X and Y in the world coordinates, and set Z to 0 explicitly. | The upper and lower limits of the header are both three-dimensional vectors. Even if both Z values are set to 50, this path will not elevate the object. |

Here is a follow-up question suitable for an interview. Suppose the artist stretches the model along the X-axis to fit the door frame, and then performs a "random scaling" operation. What would they want to keep? During the interview, you can first repeat the existing action, and then discuss another specification—multiplying the original three axes by the same coefficient while maintaining the length-to-width ratio. To evaluate any design, you can use the inputs from the table to check the results in the Details panel. [Implementation of Scaling and Translation](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/ActorAction/QuickActorActionsWidget.cpp#L162) · [Offset range declaration](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Public/ActorAction/QuickActorActionsWidget.h#L99)

## How to access the undo history for a batch operation

The C++ function does not explicitly open an editor transaction. To tell whether a particular button can be undone, inspect its surrounding call and the objects it modifies. Epic's `FScopedTransaction` uses C++ scope to delimit an editor action. The Python counterpart starts and ends the transaction when execution enters and leaves the `with` block. `UObject::Modify` records an eligible object's state before it changes. For these point lights, location is part of the root component's transform. [FScopedTransaction](https://dev.epicgames.com/documentation/unreal-engine/API/Editor/UnrealEd/FScopedTransaction) · [UObject::Modify](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/CoreUObject/UObject/Modify) · [Python transaction scope in UE 5.3](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/ScopedEditorTransaction?application_version=5.3)

The following is the operation part of the verification script on this website. `actors` are two point light sources in the same temporary level. Using a fixed distance of 20 centimeters instead of a random value allows for direct comparison of the coordinates retrieved each time. This demonstrates the independent editor transaction. For details on the execution paths of original controls in the learning repository, see the previous section.

```python
with unreal.ScopedEditorTransaction("Move two lights"):
    for actor in actors:  # Both lights share one undo operation because the loop is inside the transaction.
        root = actor.get_editor_property("root_component")
        actor.modify()
        root.modify()     # Record the component state before writing the new position.
        p = actor.get_actor_location()
        actor.set_actor_location(unreal.Vector(p.x, p.y + 20, p.z), False, False)
```

## Reading the position back four times in UE 5.3.2

Generate two point light sources in the empty experiment project, and perform the above operations. After exiting the scope, execute the editor commands `TRANSACTION UNDO` and `TRANSACTION REDO` each time, and call `get_actor_location()` for each step. Below are the actual world coordinates returned in centimeters.

| moment | Light A | Light B |
| --- | --- | --- |
| Before operating | (0, 0, 40) | (120, 30, 40) |
| Move to Y Mobile 20 worldwide | (0, 20, 40) | (120, 50, 40) |
| undo once | (0, 0, 40) | (120, 30, 40) |
| redo | (0, 20, 40) | (120, 50, 40) |

This experiment verified two things: the restoration of both objects' starting points in one undo operation, and the restoration of both objects' ending points in one redo operation. When applying the same test to random tools, it is necessary to save the transformations after the first sampling, and then compare the redo results for each object individually. Redrawing random numbers may still fall within the valid range, but it could potentially disrupt the composition that the designer has just chosen.

**Can continue asking questions.** If two lights are hung under a parent object that is rotating, does the "move to the right" mentioned in the specifications refer to the right side of the world, the right side of their respective parent objects, or the local right side? First, fix one of them, then select a parent object that has been rotated 90 degrees, and record the world and relative coordinates before and after the operation on the child object. This will separate the errors in selecting the transformation space and undoing the records into two issues that can be reproduced independently.
