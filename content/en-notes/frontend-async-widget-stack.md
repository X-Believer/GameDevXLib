---
title: "After a player opens Settings, when should the menu receive its parameters?"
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

When the player opens the settings for the first time, resources may still be on the disk. There are only two clues in the command line: the Gameplay Tag of the target container, and the class reference of the page to be displayed. The former determines where the pages will be stacked, while the latter determines which class will be loaded. It's faster to write down these two values during debugging than to just stare at the blank screen.

FrontendUI uses CommonUI containers to arrange screens in a stack. The primary layout can hold both its ordinary pages and a confirmation panel above them. This chapter follows opening a confirmation widget in a particular container. The class may still need loading, and no instance may exist yet. The caller needs a point at which the title and button actions can be set.

## When can a page be used?

The main layout pairs tags with containers during runtime; repeated tags retain the objects registered initially. After asynchronous loading is completed, the subsystem obtains the actual classes and then searches the stack by tag. There are two clear prerequisites: the root layout has been registered, and the target tag exists. The project uses assertions to express these prerequisites, and if the opening fails, the initialization order of the layout can be checked. [Main Layout Registration and Query](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_PrimaryLayout.cpp#L7-L21) [Soft Class Loading and Two-Round Callback](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L40-L61)

The confirmation window provides a good example. When a container creates an instance, it first notifies the caller, at which point the title, button, and callback are specified. Only after the container completes the addition and returns does the caller receive the second notification. Both stages pass the same page instance. If the initialization logic is tied to both stages, there is a risk of two add listeners or two requests for business data. [Injecting initialization information into the confirmation window](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L85-L98)

For a prompt about saving changes, the first visible frame should already contain the right question and choices. Class loading only makes construction possible. The creation callback supplies an instance the caller can initialize. The later notification tells it the container has accepted the page. Separate logs for these points distinguish construction, initialization and presentation.

## Use a single cold start to identify faults

Log the page name when the request is issued, when the class finishes loading, during instance initialization and when the container returns. If the class loaded but the first initialization log never appears, inspect stack registration. If the page opens with incorrect first-frame text, find out when its parameters were set. Repeated fast clicks need their own test because this function does not deduplicate requests for the same page.

## read position

Chapter 02, Lesson 008 registers the stack at 04:11. Lesson 011 pushes onto it asynchronously at 14:47. The source is pinned to 26541ff in Shuyang Xing's learning repository.
