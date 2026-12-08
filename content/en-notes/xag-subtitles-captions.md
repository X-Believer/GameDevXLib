---
title: "What Should Subtitles Tell Players When They Can't Hear the Elevator Bell?"
subtitle: "Reposition the dialogue, the ambient sounds that affect the operation, and the locations of sound sources within the same exploration process."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 104 Subtitles: Environmental Sound, Sound Description, Elevator, Speaker"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 104", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-104-subtitles-captions"}]
---

Picture this opening scenario: the player character is standing with their back to an elevator, a companion ahead says "Wait a moment," and right behind the character, the elevator doors slide open. If the on-screen text only displays spoken dialogue, players who have muted or lowered their game volume will likely remain standing in place—even though both the art and audio teams feel the scene has already provided clear enough cues.

<span id="distinguishing-what-was-said-from-what-actually-happened" aria-hidden="true"></span>

## Separating Spoken Dialogue from Environmental Cues

Within the framework of accessibility guideline XAG 104, a subtitle system needs to address two distinct layers of information: subtitles covering all spoken dialogue, and text prompts for non-voice sounds. The latter is particularly critical for audio cues that are not clearly communicated visually yet directly influence a player's next decision; when a sound originates off-screen, adding directional labels helps players identify its source.

Beyond the wording itself, the guideline factors subtitle activation timing into the design flow. Subtitles can either be enabled by default or made available for players to toggle on before the very first cutscene plays. If a player can only access the settings menu after sitting through the opening sequence, that initial dialogue is already lost. Furthermore, the preview window on the settings page should ideally render actual in-game text over representative gameplay backgrounds so players can verify legibility upfront.

<span id="information-needed-for-players-to-decide-their-next-move" aria-hidden="true"></span>

## Delivering Actionable Cues Based on Camera and Objectives

Returning to the hypothetical elevator scene, GameDevXLib proposes splitting the on-screen text into two distinct lines: "A Lan: Wait a moment" and "Behind: Elevator arrives." The first line conveys the companion's immediate intent, while the second communicates the status and relative position of the elevator, giving the player the missing environmental context needed to decide their next move.

However, the priority of environmental prompts is not static. Suppose the camera is facing the elevator directly and the opening doors already fill the main frame—the weight of that environmental prompt naturally shifts. Developers should evaluate prompt necessity based on camera framing and active task objectives rather than assuming that simply seeing a door on screen justifies stripping away all ambient sound prompts. Alongside this, providing independent toggles for categories such as environmental sounds and background chatter prevents every audio source from competing for the same few subtitle lines at once.

<span id="take-a-practical-look-at-the-opening-scene" aria-hidden="true"></span>

## Acceptance Checks Under Mute and Maximum Font Size

To verify that this subtitle setup holds up in practice, GameDevXLib recommends running through the following opening-sequence checks:

1. **Clean-slate muted run**: Launch the game from a fresh profile with no existing save data, mute all audio, and have a tester play through the entire sequence of waiting and boarding the elevator.
2. **Log timing and simultaneous layout**: During the run, record the first recognizable line of dialogue, the on-screen duration of the elevator arrival prompt, and how the two lines are arranged when they appear simultaneously.
3. **Replay at maximum font size**: Switch the subtitle scale to its largest supported setting and replay the exact same segment. If text truncation leaves only the speaker's name visible on screen at maximum scale, even the most accurately written prompt will fail to guide the player's actions.
