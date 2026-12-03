---
title: "How do players learn to operate the unexplained alien machine in Mu Cartographer?"
subtitle: "Titouan Millet started with a set of shader demonstrations, using repeatable results to turn trial-and-error adjustments into accumulable knowledge."
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2017"
categories: ["industry", "design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Titouan Millet"]
keywords: "Mu Cartographer ShaderForge Program Generates UI Tutorials, Discovers Parameters, and Provides Visual Feedback in a Game Jam"
status: "IGF 系列原创访谈专题研读 · 参数与地貌反馈"
sources: [{"label": "Titouan Millet · Alien Console and Programmatic Geopolitics Q&A", "url": "https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-", "interview": {"format": "Public Interview Text", "guest": "Titouan Millet"}}]
---

## A fun machine; the first time you touch it should be rewarding.

The origin of the game is a landscape created by Millet during a Unity shader tool demonstration at a Game Jam in 2015. Changing parameters can transform the world, and this demonstration gradually evolved into an exploration game. The author wanted to preserve two types of fun: the initial joy of adjusting knobs to create interesting visuals, and the ability to shape landscapes and uncover secrets after getting familiar with the tools. [Questions and Answers on Prototype and Interface in the Interview](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

## Remove parameters that cannot distinguish differences

When different players set the machine with the same set of parameters, they will see the same landscape. In earlier versions, there were more detailed values available, but Millet found during iterations that some changes in these values resulted in barely noticeable differences in the visuals. He wanted each retained control to have a tangible impact on the map. If two knobs are adjusted consecutively without knowing which one caused the change, it becomes difficult for players to turn random good results into repeatable discoveries. [The author discusses landforms, color schemes, and parameter choices in game development or design.](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

## Provide the player with a target terrain, and then reset the knob to zero.

Let the player explore freely first, then show them a certain type of terrain they just created and ask them to replicate it roughly. Record whether the player can identify which knob controls which type of change. It doesn't matter if you can't think of exact values; if you can predict the direction of the adjustment, then you are already beginning to understand the system. By comparing the two versions—one with a real-time preview and the other without—it becomes clear whether the interface is encouraging experimentation or simply allowing users to try buttons randomly.
