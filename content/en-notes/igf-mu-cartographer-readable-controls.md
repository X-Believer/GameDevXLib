---
title: "How Players Learn the Unexplained Alien Machine in Mu Cartographer"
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

Booting up *Mu Cartographer* drops you in front of an alien console covered in cryptic glyphs, without a single line of tutorial text or labeled button to guide your hands. Yet you do not need to understand what any of those parts mean before touching them; turning a couple of dials at random immediately warps the terrain into striking new formations.

<span id="a-fun-machine-the-first-time-you-touch-it-should-be-rewarding" aria-hidden="true"></span>

## Rewarding the Very First Touch

The project did not start out as an exploration game, originating instead as a procedural landscape that developer Millet built during a 2015 Game Jam to demonstrate a Unity shader tool. Watching the entire world reshape itself simply by tweaking parameters sparked the idea of turning that shader demo into a playable experience. Throughout development, Millet focused on preserving two distinct layers of enjoyment: giving newcomers immediate visual rewards the very first time they fiddle with the knobs, while allowing experienced players to deliberately sculpt the terrain and uncover hidden secrets once they learn how the machine behaves. [Questions and Answers on Prototype and Interface in the Interview](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

<span id="remove-parameters-that-cannot-distinguish-differences" aria-hidden="true"></span>

## Cutting Controls That Hide Their Visual Impact

For players to build intuition without an instruction manual, the link between turning a control and seeing the landscape respond must remain deterministic and legible. Whoever sits at the controls, dialing the machine into the exact same set of parameters will always render the exact same terrain. Earlier builds actually exposed a wider range of fine-grained parameters, until Millet noticed during iteration that tweaking some of those values barely altered the view on screen. He stripped away those subtle variables and kept only the controls capable of producing clear, visible shifts across the map. When two different adjustments produce nearly identical visual results, a player who stumbles onto a compelling landscape has almost no way to trace what caused it or recreate that discovery on purpose. [The author discusses landforms, color schemes, and parameter choices in game development or design.](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

<span id="provide-the-player-with-a-target-terrain-and-then-reset-the-knob-to-zero" aria-hidden="true"></span>

## The Zero-Reset Test for Machine Intuition

To observe how well players actually internalize this interface, we suggest running a straightforward reconstruction exercise. Let a player experiment freely with the console, save a screenshot of one of the landscapes they generate, and then reset every knob back to zero before asking them to roughly recreate the target image. As they adjust the terrain, if a ridge starts sloping in the wrong direction and they can immediately tell which control to turn and which way to spin it, they have already grasped the logic of the machine. Running the exact same reconstruction task with a separate group while disabling the real-time preview offers a clear baseline for how much continuous visual feedback helps players map each control to its effect.
