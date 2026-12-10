---
title: "Where Can a Character Go When Pushing the Stick Against a Wall?"
subtitle: Chapter 1 of Volume I separates clearance from sliding direction. A straight wall makes it easy to work through both.
kind: 章节研读
group: 腾讯游戏开发精粹 · 第一卷
categories:
- books
- engine
sourceAuthors:
- 郑贵荣
- 叶劲峰
keywords: stick input, signed distance field, SDF, bilinear sampling, collision response
status: 图书馆正版试读选节研读
sources:
- label: OverDrive · select Read a sample for the cited sections
  url: https://sails.overdrive.com/media/11727959
- label: Publishing House of Electronics Industry · Volume I
  url: https://www.phei.com.cn/module/goods/wssd_content.jsp?bookid=54618
---

In top-down action or shooter games, players routinely hold the thumbstick diagonally into a wall, expecting their character to glide smoothly along the edge. When collision response falls short, however, a jarring visual artifact takes over: seen from above, the character’s center point still sits cleanly on open floor, yet its shoulder has already clipped straight into the geometry. To stop the character on that exact frame without making movement feel sticky, we can ask the map a much more direct question: given where the character stands right now, is the remaining distance to the wall actually wide enough for its body to fit?



## Distinguish the center of the character from its edge

In Chapter 1, Sections 1.2–1.4, Zheng Guirong and Ye Jinfeng examine how signed distance fields (SDFs) solve this on top-down maps. The logic is straightforward: for any given sample point, a positive value indicates that the point lies outside an obstacle, while the magnitude tells you the exact distance to the nearest boundary. Because a game character has a physical radius rather than being an infinitely small point, its body can easily overlap a wall even while its center remains in walkable space. To make this check fast at runtime, the authors precompute boundary distances for static terrain onto a grid, interpolate the surrounding grid samples on the fly, and compare the resulting value against the character’s radius. [Volume I sample](https://sails.overdrive.com/media/11727959)



## Work it out for a straight wall

Once that comparison flags an overlap, where can the character legally move next? A simple coordinate setup makes the math clear. Suppose a flat wall sits at x = 0, leaving x > 0 as the walkable side. Take a character with a radius of 0.4 whose center is currently at x = 0.3. Although its distance sample is positive, that value is 0.1 smaller than its radius, meaning the body has already penetrated the wall. Now suppose the player requests a displacement of (−3, 4), where the first component drives straight into the wall and the second runs parallel to it. Against a straight wall with an outward normal of (1, 0), we decompose the requested motion along that normal and keep only the tangential component, yielding a slide vector of (0, 4). Keep in mind that (0, 4) only defines the valid sliding direction; whether you renormalize that vector back to the character's original speed is a separate design decision that dramatically alters how grazing a wall feels to the player.



## Where does a coarser map give itself away?

Because distances change smoothly along a straight wall, an undersampled grid can easily go unnoticed during basic testing. To stress-test your wall-sliding logic, run that exact same movement route through a narrow corridor and a concave corner, visualize the sampled distance, estimated normal, and final displacement at every step, and then retrace the path in reverse. If the character starts jittering or rapidly flipping directions across cell boundaries, inspect whether the estimated normal direction is jumping abruptly. On the other hand, if the corridor’s centerline never offers enough clearance to match the character’s radius, it is time to revisit your map grid resolution or rethink the corridor geometry itself. For anyone dealing with tricky corners, Section 1.5 of the book dives specifically into back-and-forth oscillation near concave obstacles, making it an ideal follow-up reference. [Publisher’s contents](https://www.phei.com.cn/module/goods/wssd_content.jsp?bookid=54618)
