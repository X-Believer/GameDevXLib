---
title: "Why did switching items move the camera in Twilight Princess on Wii?"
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

At E3 2006, some players switched to first-person item use and watched the camera turn away. The pointer was being read correctly. In third-person exploration, players had no reason to pay attention to where their Wii Remote was pointed. The instant they selected an item, the very same coordinate acquired a new meaning. [Section 9, E3 feedback](https://www.nintendoworldreport.com/feature/13093/eiji-aonumas-gdc-2007-presentation-e3-2006-lesson) · [Section 10, switching modes](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

**Reading scope.** GDC lists Eiji Aonuma's 2007 design session as *Reflections of Zelda*. This reading covers all 15 sections of Aaron Kaluszka's Nintendo World Report transcript, from The Wind Waker to the Phantom Hourglass trailer. Aonuma spoke in Japanese. The reporter transcribed the live English interpretation; descriptions of onstage demonstrations follow that account. The GDC recording is separately available. [GDC session and recording](https://www.gdcvault.com/play/753/Reflections-of) · [Transcript and language note](https://www.nintendoworldreport.com/feature/13085/eiji-aonumas-gdc-2007-presentation)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/aonuma-gdc-2007.webp" width="1200" height="900" loading="lazy" decoding="async" alt="Eiji Aonuma at GDC 2007">
  <figcaption>Eiji Aonuma at the 2007 conference, the same edition as the Zelda talk discussed in this article.<br>Rich Lem (image correction by Wilfredor) · CC BY 2.0 · Resized proportionally and encoded as WebP<br><a href="https://commons.wikimedia.org/wiki/File:Eiji_Aonuma.jpg">Source photo</a> · <a href="https://creativecommons.org/licenses/by/2.0/">License</a></figcaption>
</figure>

## Which object does the player mean to touch?

An early DS prototype proved the hardware could display the world and the stylus could move the character on a map. Those two accomplishments were on different screens: the eye followed Link above while the hand controlled his symbol below. Moving the 3D world to the touch screen let players touch an object or character directly, draw a boomerang path and annotate the map. The representation under the stylus now matched the immediate intention. [Section 4, two DS prototypes](https://www.nintendoworldreport.com/feature/13088/eiji-aonumas-gdc-2007-presentation-zelda-ds-prototype)

The map remained a good direct-control surface in a different task. In Phantom Hourglass's two-player mode the defender plotted routes for three Phantoms. The attacker, while carrying a gem, could see their positions but moved slowly. Dropping it traded information for speed. Tapping a character and drawing on a map can both be direct manipulation when the objects being manipulated match the task. [Section 13, attack and defense on the map](https://www.nintendoworldreport.com/feature/13097/eiji-aonumas-gdc-2007-presentation-zelda-ds-wi-fi-multiplayer)

## Did the pointer at the edge mean “look there” or “turn”?

The initial Wii item view kept the camera still while the pointer stayed in a circular central zone and turned it when the pointer crossed the edge. A designer testing the camera knew they were steering. A player switching from exploration might already have been pointing far right. Slower rotation or a larger dead zone reduced some surprises while preserving the same ambiguity at the edge. [Section 8, circular aiming region](https://www.nintendoworldreport.com/feature/13092/eiji-aonumas-gdc-2007-presentation-the-first-attempt-at-wii-control) · [Section 10, tuning attempts](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

The revision gave horizontal rotation to the stick while retaining vertical control with the pointer. When pointer tracking was lost, a message appeared and input resumed when the pointer returned. A valid position at the edge and a missing position now produced distinguishable results. Aonuma still saw a place for pointer-driven camera turns in a game played entirely in first person. Twilight Princess had to protect the transition between views. [Section 10, revised controls](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

## Selecting an item and using it need different gestures

Originally left, right and down on the D-pad operated items. Many required holding and releasing, creating accidental adjacent presses under the thumb. A toggle would avoid holding but lose control of release timing. The team made those directions change the item assigned to B, which then handled use and release. This displaced B's earlier function and forced changes elsewhere. The final manual confirms three directions swap items, B uses the selected item, and Up retains a separate role. [Section 10, item controls](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls) · [Section 11, remapping other actions](https://www.nintendoworldreport.com/feature/13095/eiji-aonumas-gdc-2007-presentation-sword-controls) · [Nintendo manual, PDF p. 2](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/Wii_Legend_of_Zelda_Twilight_Princess#page=2)

Aonuma also describes his son learning to fish and call the hawk but fearing the monsters. His mother later held the controller while the child offered suggestions. One family's experience cannot characterize all players. It does suggest observing what happens **after** a controller is handed over: someone who stops controlling the game can remain deeply involved. [Section 14, the family playtest](https://www.nintendoworldreport.com/feature/13098/eiji-aonumas-gdc-2007-presentation-a-personal-story) · [Section 15, participating as a spectator](https://www.nintendoworldreport.com/feature/13099/eiji-aonumas-gdc-2007-presentation-a-shocking-scene-and-the-phantom-hourglass-trailer)

## How can four view changes average zero and still go wrong twice?

In this paper exercise a player enters a viewing scope without intending to turn. The stick is centered, vertical pointer position is zero, and horizontal `x` ranges from −1 to +1. Prototype A turns 30 degrees per second toward an edge when the absolute value of x exceeds 0.80. Hold the initial pose for 0.2 seconds. Repeat the same four poses at threshold 0.90 and with horizontal rotation assigned only to the stick.

| Initial x | A at 0.80 | A at 0.90 | B, stick only |
| --- | ---: | ---: | ---: |
| −0.92 | −6° | −6° | 0° |
| +0.84 | +6° | 0° | 0° |
| +0.78 | 0° | 0° | 0° |
| +0.15 | 0° | 0° | 0° |

At threshold 0.80 the first two transitions rotate 30°/s × 0.2 s = 6° in opposite directions. Their **signed average over four trials is zero, despite two unwanted turns**. Mean absolute rotation is 3°. With the larger threshold there is one unwanted turn and the mean absolute value is 1.5°. B keeps all four centered-stick trials still but requires players intending a horizontal turn to discover the stick.

For an Unreal exercise, approach a sign in third person, simulate absolute pointer position with a mouse and enter the scope. Log normalized position, initial angle and angle 0.2 seconds later without further input. Then ask the player to turn deliberately toward another sign and measure how they find the horizontal control. These tasks probe accidental and intentional rotation separately. The table has been independently recalculated; the UE exercise is proposed.
