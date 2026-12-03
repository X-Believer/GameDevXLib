---
title: Bubble Castle fires on release. What happens while you change direction?
subtitle: The Godot shooter and bubble scripts separate charging, retargeting, and the jump a bubble can provide.
kind: Jam 作品分析
group: Global Game Jam · 蒙特利尔 Concordia 站
year: '2025'
categories:
- jams
- design
sourceAuthors:
- Jéré
- Julien
- Christophe
- Charlo
- Marie-Catherine
keywords: Godot, platformer, input buffer, charging, directional keys, Montreal
status: 作者源码与站点评分对读
sources:
- label: Game and controls
  url: https://dimble.itch.io/ggj-2025
- label: Concordia site results
  url: https://itch.io/jam/cgd-ggj-25/results
- label: Godot shooter script
  url: https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd
- label: Godot bubble script
  url: https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/Bubble.gd
---

## How much jump does a charge buy?

Move with WASD and aim the bubble with the arrow keys. Releasing fires. The shooter interpolates between starting and maximum size over the charge. At full charge the sprite flashes. Hold too long and the bubble bursts in the character’s hands. The player must judge both the desired size and the remaining time to release it. [Creators’ controls](https://dimble.itch.io/ggj-2025) · [Shooter implementation](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd)

The bubble script takes the larger of 400 and the base force multiplied by the length of the scale vector for `jump_force`. Even small bubbles give a minimum launch. If two ledges are reachable at that minimum, why risk a burst by charging longer? A higher platform, a different direction, or limited landing space could make size matter. The calculation comes from the public script. Exported values may vary between scenes. [Bubble source](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/Bubble.gd)

## Changing from left to up can include a release

Two fingers rarely change keys at exactly the same instant. Firing immediately on every directional release could send off a half-charged bubble when the player only wanted to raise the angle. The shooter handles quick taps with an immediate-release branch and also has a briefly delayed release. Pressing a new direction cancels a pending delayed release. The code acknowledges the ambiguity. Actual input timestamps and physics frames are needed to check which branch real hardware selects. [Release handling and comments](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd)

Record quick taps, a slow finger change, and overlapping keys. Replay each and mark when the shot actually fires before tuning the buffer. Holding one key and releasing it never tests a change of direction. Concordia’s local results list five ratings, first in Innovation and second in Overall. The analysis uses the creators’ account, source, and local results. The archive did not play the game. [Local results](https://itch.io/jam/cgd-ggj-25/results)
