---
title: "Why Does a Shortcut Do Nothing When It Already Appears in Editor Settings?"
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

<span id="follow-the-input-from-the-definition" aria-hidden="true"></span>
## Tracing Input From Command Definition to List Attachment

In the SuperManager plugin, Alt+W locks the current selection and Alt+Shift+W unlocks it. You can already find both actions in the shortcut settings, yet pressing the keys in the level viewport produces no response. A practical first check is to press the same key combination once in the Content Browser and once in the level viewport; if it only works in one of those windows, following that window's active command list helps locate where the binding actually landed. [Commands and default shortcuts](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomUICommand/SuperManagerUICommands.cpp#L8-L25)

In the implementation flow, registration, mapping, and list attachment form a sequence that cannot skip its final link. The plugin defines the label, action type, and default chord with UI_COMMAND and registers the commands when the module starts up; it then creates its own FUICommandList, uses MapAction to connect both commands to their respective callbacks, and appends that list to the level editor's existing command list. [Mapping commands to actions](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L498-L523) Leaving out that final append step means the commands and callbacks can both be in place while never reaching the active editor's dispatch path [Attaching to the level editor's command list](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L280-L289), and at module shutdown the project unregisters the command definitions. [Module startup and shutdown](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49)

<span id="perform-a-cross-window-comparison" aria-hidden="true"></span>
## Comparing Against Menu Logs and Checking Focus Across Windows

When debugging, the callbacks can reuse the same business functions used by the menu lock and unlock actions while printing a log message that the command has arrived. Separating "menu works with no shortcut log" from "log appears with no visible state change" keeps diagnosis focused: when clicking the menu works but pressing the shortcut logs nothing, check which editor currently holds focus, whether custom key mappings exist, and whether the command list was attached; once the log does appear, the input binding path is largely working, so the next check shifts to the target object and selection state rather than lumping both cases under a vague "nothing seems to have happened". [Command mapping to actions](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L498-L523)

In a test level, select a test Actor, trigger the lock through the menu first to observe the selection state, and then return focus to the level viewport to press the shortcut and compare the callback log. Because both entry points can reach the same underlying operation, a mismatch initially points toward key mapping and focus conditions, and only after confirming the callback runs does it make sense to check whether the selected Actor is still a valid target.

Testing across windows clarifies how far the binding reaches. With a test Actor selected, run the action via the menu and then via the shortcut, then move focus to a text box or another asset editor and repeat while noting whether the callback fires. If a product explicitly requires global availability, the command contexts that are actually supported need to be reviewed; the integration shown here hooks into the level editor, so you cannot assume every window will respond just because a default shortcut is defined.

<span id="read-position" aria-hidden="true"></span>
## Checking Lesson Timestamps and Source Commit Reference

To cross-check the implementation details against the reference material, command registration appears in the English captions at Chapter 09, Lesson 003, 02:21, and action binding appears in Lesson 004 at 02:56, with the source pinned to commit fcda5a9 in Shuyang Xing's learning repository.
