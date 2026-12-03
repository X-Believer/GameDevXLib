---
title: The inventory shrinks from four columns to two. Where should Down go?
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

In a wide equipment grid, Down usually takes you to the next row in the same column. Enlarge the UI and four columns become two. If the code still adds four to the current index, one press can skip an entire row of items.

## Match a directional action to the visible layout

XAG 112 covers directional input, focus order, and reflow. As grid dimensions or screen proportions change, directional navigation should follow the arrangement players can actually see. For complex information spread across several screens, the guideline also suggests other ways to reach a destination, such as a list of map objectives or a searchable crafting menu. Helping a player locate an item directly can do more for them than increasing cursor speed.

## Try the edges of a seven-item grid

Lay out items 1 through 7 in order. With four columns, item 7 sits below item 3. With two columns, item 5 occupies that spot. If the final row has no item in the same column, focus can stay put or move to a clearly defined neighbor. Whichever rule you choose, players should be able to predict the direction and leave the list using the same input method. When a filter removes the focused item, choose another visible item so focus cannot remain on a hidden cell.

## Make the whole trip with directional input

Run the same sequence in both layouts. Select item 3, press Down, open the details, return, and filter the list down to two items. Record the visible items and the focused item after each action. Then choose a map location from the mission list and check whether the map centers on it. The first trip tests spatial browsing. The second tests reaching a known destination by name.
