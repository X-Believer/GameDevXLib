---
title: "At Which Point Should a Menu Receive Parameters After Pressing the Settings Key?"
subtitle: "Follow a soft class reference from its load request until CommonUI pushes the page onto its designated stack."
kind: "课程对读"
group: "FrontendUI · 菜单栈"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "CommonUI Asynchronous Resources: GameplayTag, AddWidget, OnCreatedBeforePush"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Main Layout Registration and Query", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_PrimaryLayout.cpp#L7-L21"}, {"label": "Soft Class Loading and Two-Round Callback", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L40-L61"}, {"label": "Injecting initialization information into the confirmation window", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L85-L98"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

When a player opens the settings for the first time, the required resources may still sit on disk. At that moment, the open command only carries two clues: the Gameplay Tag of the target container and the soft class reference of the page to display. The tag determines where pages stack, while the class reference determines which class must be loaded; writing down both values during debugging gets you to the answer faster than staring at a blank screen. FrontendUI uses CommonUI containers to arrange screens in a stack, with the primary layout managing both ordinary pages and an upper confirmation panel. Opening a confirmation widget in a specific container—when the class may still need loading and no instance exists yet—requires waiting for the right moment to pass in the title, buttons, and action callbacks.

<span id="when-can-a-page-be-used" aria-hidden="true"></span>
## Stack Prerequisites and Instance Initialization Timing

At runtime, the primary layout pairs tags with containers and keeps the initially registered object if a duplicate tag appears; once asynchronous loading finishes, the subsystem retrieves the actual class and searches the stack by tag. [Main Layout Registration and Query](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_PrimaryLayout.cpp#L7-L21) Two clear prerequisites govern this flow: the root layout has been registered, and the target Gameplay Tag exists. The project expresses these prerequisites with assertions, so if opening fails, you can trace back through the layout initialization order. [Soft Class Loading and Two-Round Callback](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L40-L61)

A confirmation window illustrates the lifecycle clearly. When a container creates an instance, it notifies the caller first, giving a spot to set the title, buttons, and callback; only after the container finishes adding the widget and returns does the caller receive the second notification. [Injecting initialization information into the confirmation window](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L85-L98) Because both stages pass the same page instance, attaching initialization logic to both risks adding listeners twice or requesting business data twice.

<span id="use-a-single-cold-start-to-identify-faults" aria-hidden="true"></span>
## Cold-Start Log Diagnosis and Rapid-Click Behavior

Suppose the game needs to ask whether to save changes before exiting settings—the prompt should already show the right question and button behavior on its very first visible frame. Finishing a class load only makes construction possible: the creation callback supplies an instance where the caller can initialize title and handling logic, whereas the later container notification fits actions after the page has been accepted into the stack.

Logging the page name when the request is issued, when the class finishes loading, during instance initialization, and when the container returns helps separate construction, initialization, and presentation issues in a single cold start. If the class loads yet the first initialization log never appears, inspect stack registration; if the page opens with the wrong first-frame text, check which stage sets its parameters. Repeated fast clicks also warrant a dedicated test because this function does not deduplicate requests for the same page.

<span id="read-position" aria-hidden="true"></span>

## Lesson Timestamps and Source Reference

English subtitles locate stack registration at 04:11 in Chapter 02, Lesson 008, and asynchronous push onto the stack at 14:47 in Lesson 011, with the source pinned to commit 26541ff in Shuyang Xing's learning repository.
