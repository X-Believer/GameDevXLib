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

In the old factory buildings, pipes, elevator doors, and maintenance consoles can reveal metallic surfaces. If each element were created from blank texture maps, the three designers could achieve three completely different metal reflections. Zhang Tao mentioned in an interview that Titanium Network uses material functions in UE4 to organize surfaces such as metal, fabric, wood, and glass. Smaller textures are then used as masks, allowing many scene objects to mix their own appearances from these materials. The surface rules are shared among elements, allowing each object to determine where the underlying texture is exposed and where it is covered. [Zhang Tao's answers regarding texture libraries and layered materials](https://www.unrealengine.com/developer-interviews/f-i-s-t-forged-in-shadow-torch-is-a-critically-praised-anthropomorphic-dieselpunk-metroidvania-game?lang=zh)

## Which changes should be communicated to the entire street?

The art director wishes to reduce the overall metallic roughness of the factory after rain. If the change is decided to be implemented in a shared function, one adjustment could affect multiple assets. However, if only the repair table needs to be polished, it should be handled within the mask or parameters specific to that prop. The former saves on batch modifications, while the latter preserves the local story within the scene. However, there are costs associated with shared surfaces: adjusting the highlights of a hero prop might inadvertently make the distant pipes stand out as well. Therefore, when making a global adjustment, it is necessary to consider instances with different scales and lighting.

Try asking the person responsible for the district whether three objects look like they were made for the same plant. Ask the prop artist where each one has worn down to bare metal. Those questions test different decisions about a shared library. They also reveal which signs of wear should survive global changes.

## Use the same shot to verify three masks

In the UE testing phase, three identical base meshes are placed side by side. They are assigned a common material and three different simple masks; the edges, handles, and lower parts are designated as exposed areas. First, the lighting and exposure are locked, and footage is captured from the distance at which players can interact. Then, one parameter of the shared material is changed. The goal is to see if the three objects can maintain the same material identity while still having recognizable traces of use. This exercise was designed by this archive. The interview discussed how assets are organized, and the actual GPU cost depends on the material compilation results and the target device.
