---
title: "Why does an editor shortcut appear in the settings but do nothing when pressed?"
subtitle: "Follow a command definition into its action mapping, then check whether the active editor's command list includes the plugin."
kind: "课程对读"
group: "ExtendEditor · 编辑器命令"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "TCommands FUICommandList UI_COMMAND MapAction LevelEditor Shortcuts"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Command and Default Combination Keys", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomUICommand/SuperManagerUICommands.cpp#L8-L25"}, {"label": "Command mapping to actions", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L498-L523"}, {"label": "List of commands for accessing the level editor", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L280-L289"}, {"label": "Module Registration and Uninstallation", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

The plugin defines Alt+W for locking selections, and Alt+Shift+W for unlocking them. These shortcuts can be found in the shortcut settings, indicating that the editor knows the names of these actions. To execute the operation in the current viewport, it is also necessary for the command list processing to find the corresponding callback.

SuperManager is the ExtendEditor course plugin that adds tools to the UE editor. The locking command in this lesson operates on level selection. Registration makes a command visible in editor settings. When a key chord is pressed, the current window or control also participates in routing the input. That distinction gives a command with a visible shortcut and no visible effect an ordered path to debug.

## Follow the input from the definition

UI_COMMAND describes the label, action type and default shortcut. At startup the module registers its commands, creates an FUICommandList and uses MapAction to connect two commands to their respective callbacks. The plugin then appends this list to the level editor's existing command list. Without that last step, the commands and callbacks can both exist without ever reaching the active editor's dispatch path. The module unregisters its command definitions at shutdown. [Commands and default shortcuts](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomUICommand/SuperManagerUICommands.cpp#L8-L25) · [Mapping commands to actions](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L498-L523) · [Attaching to the level editor's command list](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L280-L289) · [Module startup and shutdown](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49)

Reuse the business functions for menu locking and unlocking in the callback, and print a log indicating that the command has been received. If the menu click is valid and there are no logs for shortcut keys, first check the editor where the focus is located, user-defined key mappings, and list access. If logs have already appeared, it indicates that the binding process is largely completed. Next, check the operation object and selection status. Do not use a statement like "nothing seems to have happened" to explain both situations simultaneously. [Command mapping to actions](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L498-L523)

In a level viewport, lock one test object through the menu and observe the selection state. Return focus to the viewport, press the shortcut, and compare the command callback log. Both entrances can reach the same operation, so a difference initially points toward input mapping and focus. Once the callback is known to run, inspect whether the selected actor is still a usable target.

## Perform a cross-window comparison

In the test level, select the test Actor. First, access the menu, then use the shortcut keys for the same action. Next, move the focus to a text box or another asset editor, and repeat the process while noting whether the callback is triggered. If the product explicitly requires global accessibility, it is necessary to review the command contexts that are actually supported. The access point shown here is the level editor, and it cannot be assumed that all windows will respond based on the default key mappings.

## read position

Chapter 09, Lesson 003 registers the command at 02:21. Lesson 004 binds its action at 02:56. The source is pinned to fcda5a9 in Shuyang Xing's learning repository.
