---
title: "What should a caption tell a player who can’t hear the elevator bell?"
subtitle: "Reposition the dialogue, the ambient sounds that affect the operation, and the locations of sound sources within the same exploration process."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 104 Subtitles: Environmental Sound, Sound Description, Elevator, Speaker"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 104", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-104-subtitles-captions"}]
---

The elevator door opens right behind the character, and a companion says "Wait a moment" from ahead. If the subtitles only contain this dialogue, players with low volume settings will continue to wait, even though both the art and sound teams believe the elevator has given sufficient warnings.

## Distinguishing what was said from what actually happened

XAG 104 covers both dialogue subtitles and textual prompts for non-voice sounds. The latter are particularly useful for sounds that are not clearly indicated on the screen but still influence the player's decisions; off-screen sound sources can provide additional direction. The guide also considers the timing of subtitle activation in the design process. If players can only turn on subtitles after the first scene, they may miss the relevant dialogue. The preview on the settings page should ideally show the text and background elements in the actual game.

## Information needed for players to decide their next move

The elevator scene in this archive can be described in two lines: "A Lan: Wait a moment" and "Behind: Elevator arrives." The first line conveys the character's attitude, while the second indicates the state and location of the transportation vehicle. If the camera is directly facing the door, and the opening door has taken up the view, the importance of environmental cues changes. Independent switches should be provided for environmental sounds, background chatter, etc., based on the camera angle and the task at hand, to avoid all sounds competing for the same lines of subtitles.

## Take a practical look at the opening scene

Enter the game from a configuration without an archive, turn off the sound, and let the tester complete the waiting and climbing process. Note the first recognizable dialogue, the duration of the station prompt, and the arrangement of the two dialogues when they appear simultaneously. Then, play the same segment with the largest font size; if only the speaker's name remains on the screen, even if the subtitles are accurately written, it will be difficult to guide the action.
