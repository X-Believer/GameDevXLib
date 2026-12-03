---
title: "Can players still read the whole equipment card at twice the text size?"
subtitle: "Inspect the entire item panel based on the actual height of the characters, the order of buttons within lines, and the arrangement of line breaks."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 101 Text Scaling, Font Size, Typography, Layout, Equipment Cards"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 101", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display"}]
---

Open the backpack, and both the item names and descriptions can be enlarged with increased font size. However, the 'Press Y to compare' option still presents a small cluster of characters. For players, this most difficult-to-recognize character precisely determines how to proceed next.

## Start by measuring the glyph on the screen

In XAG 101, all text in menus, chat areas, loading prompts, subtitles, and button icons should be included in the inspection. When reviewing screenshots, it is important to determine how many pixels the text occupies from the top to the bottom. The font sizes listed in the style sheet also include the dimensions of the font itself. Changing the font or rendering resolution may result in the same value being displayed with two different readability outcomes. The guide also requires that the text be able to be enlarged to twice the minimum default size, while still maintaining the content and functionality.

## Free up space in equipment details

For this design exercise, select an equipment card that contains a name, rarity, attributes, and two buttons. First, enlarge each piece of text and its inline labels, ensuring the names are indented. Then, arrange the two horizontal operations vertically. Keep the association between attribute names and their values intact; for example, "Recovery from Sprint" should be followed by the number of seconds it takes to recover. If the panel height is insufficient, allow scrolling vertically. When the focus moves to the buttons, make sure they are visible. If the entire card is proportionally enlarged and cropped, players will need to drag both horizontally and vertically to see the complete operation.

## Adding a name during acceptance

Replace the item names with a longer localized string, and display them in the largest possible font size in the narrowest viewport. Use the direction key to navigate through each attribute until you reach the comparison button, then return to the item list. Note the first word that is truncated or not visible; this makes it easier to locate layout issues compared to just truncating the default language's beautiful backpack image.
