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

The same settings produce the same terrain, whoever is at the controls. Early builds exposed more parameters, but some barely changed the view. Millet kept controls whose effects you could see on the landscape. When two adjustments look alike, a player who happens upon an interesting map may have little idea how to make it again. [The author discusses landforms, color schemes, and parameter choices in game development or design.](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

## Provide the player with a target terrain, and then reset the knob to zero.

Let a player explore, keep a picture of a landscape they made, then reset the knobs and ask them to get close to it again. If the ridge slopes the wrong way, can they tell you which control to turn and in which direction? Try the same task with real-time preview disabled for a separate group. That shows how much the live view helps players learn what each control does.
