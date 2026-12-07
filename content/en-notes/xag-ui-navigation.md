---
title: "When an Inventory Reflows from Four Columns to Two, Where Should Down Land Next?"
subtitle: Trace controller focus through a reflowed item grid, filter tabs, and a map’s mission list.
kind: 教程精读
group: Xbox Accessibility Guidelines
categories:
- design
- authors
sourceAuthors:
- Microsoft · Xbox Accessibility
keywords: XAG 112, reflow, directional navigation, inventory grid, map, controller
status: 官方设计指南研读
sources:
- label: Microsoft · Xbox Accessibility Guideline 112
  url: https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-112-ui-navigation
---

In a widescreen equipment grid, pressing Down normally moves focus to the next row in the same column. When a player scales up the UI and a four-column layout reflows into two columns, leaving the navigation logic hardcoded to add four to the current index causes a single Down press to skip over an entire row of items.

<span id="match-a-directional-action-to-the-visible-layout" aria-hidden="true"></span>

## Match Directional Actions to the Reflowed Visual Layout

XAG 112 addresses directional input, focus order, and interface reflow. Whenever grid dimensions or screen proportions shift, directional navigation must follow the visual arrangement players actually see on screen rather than relying on stale index offsets from a wider layout.

For complex information spanning multiple screens, the guideline also recommends offering alternative ways to reach a destination, such as a list of map objectives or a searchable crafting menu. When players need to navigate dense content, giving them a direct way to locate an item often does far more to reduce friction than simply increasing cursor speed.

<span id="try-the-edges-of-a-seven-item-grid" aria-hidden="true"></span>

## Testing Edge Cases with a Seven-Item Grid

To trace how focus shifts across column counts, our prototype lays out items 1 through 7 in sequential order. In a four-column grid, item 7 sits directly beneath item 3; once the layout reflows into two columns, item 5 takes that spot underneath item 3.

When the final row lacks an item in the same column, focus can either stay put or move to a clearly defined neighbor. Whichever rule a team chooses, players need to be able to predict where the cursor will go and exit the list using the same input method. Similarly, if applying a filter removes the currently focused item, the UI should reassign focus to another visible item right away so the cursor is never left stranded on a hidden cell.

<span id="make-the-whole-trip-with-directional-input" aria-hidden="true"></span>

## Running a Full Loop with Directional Input Alone

To verify both layouts under real navigation flow, run the exact same sequence in the four-column and two-column views: select item 3, press Down, open the item details, return to the grid, and filter the list down to two items. Log both the visible items and the focused item after every step to confirm nothing gets skipped or lost.

After checking the inventory grid, select a map location from the mission list and verify whether the map centers on the chosen target. Together, these two test routes cover both spatial browsing across a visual grid and jumping straight to a known destination by name.
