---
title: "Firing on Release in Bubble Castle: What Happens Mid-Direction Change?"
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

Picture a familiar platforming moment: you are steering your character with WASD while holding an arrow key to charge a bubble, trying to adjust your aim mid-motion. On a keyboard, two fingers rarely switch keys at the exact same millisecond. If an input system fires the moment any directional key is lifted, a player trying to shift their aim from left to up will accidentally send off a half-charged bubble. To see how the shooter script in *Bubble Castle* navigates that ambiguity, it helps to first look at what a larger charge actually buys the player.

<span id="how-much-jump-does-a-charge-buy" aria-hidden="true"></span>

## Charge Size, Burst Risk, and the Minimum Launch Floor

In *Bubble Castle*, players move using WASD and hold down an arrow key to aim and grow a bubble. [Creators’ controls](https://dimble.itch.io/ggj-2025) As the key is held, the shooter interpolates the bubble between its starting size and maximum size; once full, the sprite flashes, signaling that the player must release the key to fire before the bubble bursts in their hands. [Shooter implementation](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd)

Holding a charge longer does not automatically translate into a meaningful advantage. According to the public bubble script, the `jump_force` value is calculated by taking the larger of `400` and the base force multiplied by the length of the scale vector. [Bubble source](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/Bubble.gd) Because of that floor, even a small bubble guarantees a minimum launch height.

* **Low-clearance terrain**: If two ledges are both reachable using that minimum launch floor, there is little reason for a player to risk a burst by charging longer.
* **Where size matters**: A higher platform, a required change in direction, or limited landing space could give a larger bubble a clear purpose.

This breakdown reflects the calculation found in the public script, though exported values may still vary between individual scenes.

<span id="changing-from-left-to-up-can-include-a-release" aria-hidden="true"></span>

## Input Ambiguity During Key Transitions and Prototype Testing

Returning to that split-second directional switch, the shooter script does not rely on a single rigid release rule. Instead, the code splits the behavior into an immediate-release branch for quick taps and a briefly delayed release branch. Pressing a new direction key cancels a pending delayed release, giving the player room to transition fingers without prematurely firing the shot.

While the script structure acknowledges the ambiguity between letting go to shoot and lifting a finger to re-aim, checking which branch real hardware consistently selects requires inspecting actual input timestamps and physics frames. [Release handling and comments](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd)

Testing only a single-key hold and release will never expose issues during a directional change. Developers building a similar mechanic in their own prototypes can isolate the behavior with a structured pass:

1. **Capture varied input patterns**: Record a test set that includes quick taps, a slow finger change between keys, and overlapping key presses.
2. **Replay and mark the fire frame**: Run each recorded sequence back and mark the exact moment the shot actually fires before tuning the buffer window.

In Concordia’s local itch.io results, *Bubble Castle* received five ratings, placing first in Innovation and second in Overall. [Local results](https://itch.io/jam/cgd-ggj-25/results) This analysis relies solely on the creators’ account, the public source code, and local competition results; the archive did not play the game.
