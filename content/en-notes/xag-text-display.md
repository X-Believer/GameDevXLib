---
title: "Can an Equipment Card Still Be Read After Doubling the Font Size?"
subtitle: "Inspect the entire item panel based on the actual height of the characters, the order of buttons within lines, and the arrangement of line breaks."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 101 Text Scaling, Font Size, Typography, Layout, Equipment Cards"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 101", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display"}]
---

When players increase the text size in settings and open their backpack, the item names and attribute descriptions scale up as expected—yet the "Y" inside the "Press Y to compare" prompt remains a tiny cluster of pixels. For the person holding the controller, this single hardest-to-read glyph happens to dictate what action they can take next.

<span id="start-by-measuring-the-glyph-on-the-screen" aria-hidden="true"></span>

## Start by Measuring the Rendered Glyph Height on Screen

Under XAG 101, inspection covers all text across menus, chat boxes, loading prompts, subtitles, and button icons, meaning inline key glyphs must follow the same readability and scaling standards. When auditing screenshots, what actually counts is how many pixels a rendered glyph occupies from its highest point to its lowest. Font sizes defined in a stylesheet include the typeface's own internal metrics; swap the font or change the rendering resolution, and the exact same numeric value can produce two noticeably different readability outcomes. The guideline also requires that players be able to scale text up to 200% of the minimum default text size for the given platform and resolution, while keeping all content and functionality intact.

<span id="free-up-space-in-equipment-details" aria-hidden="true"></span>

## Reclaiming Layout Space Inside the Equipment Card

To address this, our site put together a UI layout exercise centered on an equipment card containing an item name, rarity, attributes, and two action buttons. The approach starts by enlarging every block of text along with its inline glyphs, letting the item name wrap onto new lines, and shifting the two side-by-side buttons into a vertical stack. Throughout the reflow, attribute names must stay clearly paired with their values—for instance, "Recovery from Sprint" should remain immediately followed by its duration in seconds even if it wraps. When the panel height runs short, scrolling should be restricted strictly to the vertical axis, and moving focus to a button must bring that button cleanly into view. Simply scaling the entire card proportionally and cropping the edges forces players to pan both horizontally and vertically just to read a single complete control.

<span id="adding-a-name-during-acceptance" aria-hidden="true"></span>

## Acceptance Reproduction Using Long Strings and Narrow Viewports

To verify whether the layout holds up under pressure, teams can run a targeted reproduction check: swap the item name for a lengthy localized string, switch to the narrowest supported viewport, and set the font to its maximum size. Using only directional keys, navigate sequentially down to the final attribute, locate the compare button, and return to the item list. Logging the very first word that gets truncated—or the first focus state that disappears off-screen—pinpoints layout failures far more reliably than taking a clean screenshot of the backpack in its default language.
