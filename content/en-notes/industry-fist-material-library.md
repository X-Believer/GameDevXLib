---
title: "How does F.I.S.T. make different pipes look as though they belong to the same city?"
subtitle: "Starting with the UE4 layered materials discussed by Zhang Tao, we use three props to break down the concepts of \"using the same metal\" and \"repeating the same surface\"."
kind: "开发者访谈"
group: "Unreal Engine · 钛核网络"
year: "2021"
categories: ["industry", "engine"]
sourceAuthors: ["Brian Crecente"]
interviewees: ["张弢"]
keywords: "Shadow Torch City FIST Titanium Core Layered Materials Material Functions Texture Mask Diesel Punk UE4"
status: "开发者问答中的材质案例研读"
sources: [{"label": "Epic Games · Zhang Tao answers how to create materials for diverse environments", "url": "https://www.unrealengine.com/developer-interviews/f-i-s-t-forged-in-shadow-torch-is-a-critically-praised-anthropomorphic-dieselpunk-metroidvania-game?lang=zh", "interview": {"format": "Public Interview Text", "guest": "张弢"}}]
---

F.I.S.T.: Forged In Shadow Torch is a side-view action exploration game. The camera often shows a path, the building behind it and pipes in the foreground at the same time. Props appear across several places and under different lights. When Epic interviewed TiGames' Zhang Tao, he explained how the artists organized those surfaces in UE4. The imaginary factory corridor below gives his account of shared materials and local masks a situation to work in.

## First, let’s see what these three items have in common.

The pipes, lift door, and workbench might all show bare metal. Starting each texture from scratch could give the three props entirely different reflections. TiGames’ Zhang Tao explains that the team organized metal, cloth, wood, and glass into UE4 material functions, then blended them on individual assets with smaller texture masks. A prop reuses the surface treatment and still specifies where the top layer should wear through. [Zhang Tao's answers regarding texture libraries and layered materials](https://www.unrealengine.com/developer-interviews/f-i-s-t-forged-in-shadow-torch-is-a-critically-praised-anthropomorphic-dieselpunk-metroidvania-game?lang=zh)

## Which changes should be communicated to the entire street?

If the whole factory needs a wet sheen after the rain, a change to shared metal roughness can carry it across assets. A workbench handle polished by years of use belongs in that prop’s mask or parameters. Both changes can catch the light, but they travel different distances. After changing the shared function, check several scales and lighting conditions so the distant pipes do not steal attention from the prop at hand.

Try asking the person responsible for the district whether three objects look like they were made for the same plant. Ask the prop artist where each one has worn down to bare metal. Those questions test different decisions about a shared library. They also reveal which signs of wear should survive global changes.

## Use the same shot to verify three masks

In the UE testing phase, three identical base meshes are placed side by side. They are assigned a common material and three different simple masks; the edges, handles, and lower parts are designated as exposed areas. First, the lighting and exposure are locked, and footage is captured from the distance at which players can interact. Then, one parameter of the shared material is changed. The goal is to see if the three objects can maintain the same material identity while still having recognizable traces of use. This exercise was designed by this archive. The interview discussed how assets are organized, and the actual GPU cost depends on the material compilation results and the target device.
