---
title: "Why Did the Camera Turn When Players Only Wanted to Use an Item? Wii Controls in Twilight Princess"
subtitle: "Eiji Aonuma compares two touch-screen prototypes and the Twilight Princess Wii controls that made some players turn the camera unintentionally."
kind: "GDC 精读"
group: "GDC 2007"
year: "2007"
categories: ["gdc", "design"]
keywords: ["Eiji Aonuma", "The Legend of Zelda", "Twilight Princess", "Phantom Hourglass", "Wii Remote", "input mapping", "mode switching", "camera control"]
speakers: ["Eiji Aonuma"]
status: "全场转录精读"
related: ["gdc-2014-camera-mistakes", "ue53-input-contexts", "design-blockout-playtest"]
sources: [{"label": "GDC Vault session and original recording", "url": "https://www.gdcvault.com/play/753/Reflections-of"}, {"label": "Nintendo World Report's 15-part transcript of the live English interpretation", "url": "https://www.nintendoworldreport.com/feature/13085/eiji-aonumas-gdc-2007-presentation"}, {"label": "Nintendo's Wii Twilight Princess manual, PDF p. 2, printed p. 4", "url": "https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/Wii_Legend_of_Zelda_Twilight_Princess#page=2"}]
---

At E3 2006, some players switched to first-person item use and watched the camera turn away even though the Wii Remote pointer was being read accurately. Looking back at the change, Eiji Aonuma noted a detail that is easy to overlook: during third-person exploration, players had no reason to track where their pointer was aimed, yet the moment they entered first-person item view, that same coordinate took on a new meaning [Section 9, E3 feedback](https://www.nintendoworldreport.com/feature/13093/eiji-aonumas-gdc-2007-presentation-e3-2006-lesson). [Section 10, switching modes](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

This article reads Eiji Aonuma's GDC 2007 session *Reflections of Zelda* (archived on GDC Vault) across all 15 sections transcribed from live English interpretation by *Nintendo World Report* reporter Aaron Kaluszka, spanning from *The Wind Waker* to the *Phantom Hourglass* trailer. Aonuma spoke in Japanese, descriptions of onstage demonstrations follow the transcribed interpretation, and a full session recording is separately available [GDC session and recording](https://www.gdcvault.com/play/753/Reflections-of). [Transcript and language note](https://www.nintendoworldreport.com/feature/13085/eiji-aonumas-gdc-2007-presentation)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/aonuma-gdc-2007.webp" width="1200" height="900" loading="lazy" decoding="async" alt="Eiji Aonuma at GDC 2007">
  <figcaption>Eiji Aonuma at the 2007 conference, the same edition as the Zelda talk discussed in this article.<br>Rich Lem (image correction by Wilfredor) · CC BY 2.0 · Resized proportionally and encoded as WebP<br><a href="https://commons.wikimedia.org/wiki/File:Eiji_Aonuma.jpg">Source photo</a> · <a href="https://creativecommons.org/licenses/by/2.0/">License</a></figcaption>
</figure>

<span id="which-object-does-the-player-mean-to-touch" aria-hidden="true"></span>
## Direct Manipulation Starts with Matching Object and Task

After *The Wind Waker*, the team split between a realistic console *Zelda* and DS experiments. An early DS prototype showed the hardware could render the world and the stylus could move the character on a map, yet those capabilities were split across screens while the player's eyes followed Link above and their hand moved his map icon below. Moving the 3D view to the touch screen let players tap objects or characters directly, draw boomerang paths, and annotate the map so stylus input matched their immediate intent. [Section 4, two DS prototypes](https://www.nintendoworldreport.com/feature/13088/eiji-aonumas-gdc-2007-presentation-zelda-ds-prototype)

A map can still serve direct control when the task calls for it. In *Phantom Hourglass* two-player mode, the defender plotted routes for three Phantoms on the map, whereas the attacker carrying a gem saw Phantom positions at reduced speed and could drop the gem for faster movement while losing that information. Tapping characters and drawing routes both work as direct manipulation when the manipulated object fits what the player is trying to do. [Section 13, attack and defense on the map](https://www.nintendoworldreport.com/feature/13097/eiji-aonumas-gdc-2007-presentation-zelda-ds-wi-fi-multiplayer)

<span id="did-the-pointer-at-the-edge-mean-look-there-or-turn" aria-hidden="true"></span>
## Edge Pointer Ambiguity: Moving Camera vs. Handing Horizontal Turn to the Stick

The initial Wii item view kept the camera steady inside a central circle and rotated it when the pointer crossed outside. A designer testing camera rotation knew they were steering, whereas a player switching from exploration might already have been pointing far right while only trying to aim, turning the same coordinate into conflicting signals. [Section 8, circular aiming region](https://www.nintendoworldreport.com/feature/13092/eiji-aonumas-gdc-2007-presentation-the-first-attempt-at-wii-control)

> Slower rotation or a larger dead zone reduced some surprises while preserving the same ambiguity at the edge. [Section 10, tuning attempts](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

The revised setup assigned horizontal camera rotation to the stick while keeping vertical aiming on the pointer, and displayed a message when pointer tracking was lost until input resumed upon return. That separated an edge coordinate used for aiming from a lost pointer signal. Aonuma still saw room for pointer-driven camera turns in a game played strictly in first person, while *Twilight Princess* needed to protect continuity across view switches. [Section 10, revised controls](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

<span id="selecting-an-item-and-using-it-need-different-gestures" aria-hidden="true"></span>
## Input Split and Playtest Notes: Hold-and-Release Feel and Post-Handoff Play

Early builds mapped item actions to left, right, and down on the D-pad, where holding and releasing for many items risked brushing adjacent directions with the thumb. Switching to a toggle would have avoided holding but sacrificed control over release timing, so the team had those three directions assign an item to B, which handled use and release—displacing B's prior function and requiring broader button changes, as reflected in the final manual's bottom-right diagram where three D-pad directions swap items, B uses the active item, and Up keeps a separate role [Section 10, item controls](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls) [Section 11, remapping other actions](https://www.nintendoworldreport.com/feature/13095/eiji-aonumas-gdc-2007-presentation-sword-controls). [Nintendo manual, PDF p. 2](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/Wii_Legend_of_Zelda_Twilight_Princess#page=2)

Aonuma also shared his family playing: his son learned to fish and call the hawk in the village while fearing monsters, and later his mother took the controller while the boy offered suggestions. One family's habits do not generalize to all players, though they highlight checking what happens after handing off a controller, since someone who stops holding it can remain actively engaged [Section 14, the family playtest](https://www.nintendoworldreport.com/feature/13098/eiji-aonumas-gdc-2007-presentation-a-personal-story). [Section 15, participating as a spectator](https://www.nintendoworldreport.com/feature/13099/eiji-aonumas-gdc-2007-presentation-a-shocking-scene-and-the-phantom-hourglass-trailer)

<span id="how-can-four-view-changes-average-zero-and-still-go-wrong-twice" aria-hidden="true"></span>
## Paper Model and Reproduction Sketch: How Four Trials Average to Zero

To examine edge-triggered drift in isolation, we built a paper exercise where a player opens a viewing scope to read a sign without intending to turn, the stick is centered, vertical pointer position stays at zero, and horizontal `x` spans from −1 to +1. Prototype A rotates 30° per second toward an edge whenever `|x| > 0.80` and holds the pose for 0.2 seconds to measure initial yaw drift; the table below compares thresholds `0.80` and `0.90` against stick-only horizontal rotation (Prototype B) across four shared starting positions, using exercise figures.

| Initial x | A at 0.80 | A at 0.90 | B, stick only |
| --- | ---: | ---: | ---: |
| −0.92 | −6° | −6° | 0° |
| +0.84 | +6° | 0° | 0° |
| +0.78 | 0° | 0° | 0° |
| +0.15 | 0° | 0° | 0° |

Under Prototype A at `0.80`, the first two transitions produce `30°/s × 0.2 s = 6°` turns in opposite directions, yielding a signed four-trial average of `0°` despite two unwanted turns and a mean absolute rotation of `3°`; raising the threshold to `0.90` leaves one unwanted turn and a `1.5°` mean absolute value. Prototype B stays at `0°` across all four centered-stick cases but requires players who want to turn horizontally to discover the stick control.

As an Unreal exercise, walk a third-person character up to a sign, simulate an absolute pointer with the mouse, open the scope, and log the prior normalized pointer coordinate, entry yaw, and yaw 0.2 seconds later with no further input, followed by a task to turn deliberately toward another sign to observe how players find horizontal control. The table calculations have been independently checked, and the Unreal setup is offered as a reader experiment.
