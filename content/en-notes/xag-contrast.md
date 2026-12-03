---
title: "Quest text disappears against the snow. Which frame should you measure?"
subtitle: "Use the same HUD prompt to navigate through rooms, snowy areas, and light-dark boundaries, identifying the position closest to the foreground color."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 102 Contrast Dynamic Background HUD Subtitle Backing"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 102", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast"}]
---

The task tracker is clearly displayed on the setup interface. As the character pushes open the warehouse door, the words "go to the dock" blend into the bright sky outside. The black background from the menu screenshot never follows the character into the scene.

## The background in the same sentence can have two different levels of brightness.

Microsoft has listed non-solid-color backgrounds separately in XAG 102, requiring a comparison with the parts of the background that contrast the most with the text. The average brightness of the entire screenshot may hide the issue. Place "remove" on the door frame and "code" on the sky. During actual testing, you should take samples of the background near the areas where the text is covered, and record the weakest one. The same problem occurs with the small map legends, sliders, and direction indicators.

## Provide a predictable background for hints

The small experiment on this site involves placing the same text on three static frames: the interior view of the warehouse, the snowy terrain, and the boundary between light and dark. First, the stroke effect is turned on and off, and then the opacity of the background panel is adjusted individually. The stroke effect can delineate the characters, but when the strokes are thin and the scene textures are dense, it may still be difficult to read the text on the inner side. The adjustable solid-color background panel can reduce the area of the background that affects the foreground, but this comes at the cost of obscuring a portion of the game screen. Players should be able to compare the two settings in a preview that closely resembles the actual HUD interface.

## Record the worst position

The screenshot retains the original resolution, recording the foreground color, sampling position, backplane status, and the contrast tools used. Move the HUD to the junction between the sky and the eaves, and run the same route again; if the test only covers a uniform white background, it is still impossible to determine which word becomes difficult to read first when the text crosses the dark and light boundaries.
