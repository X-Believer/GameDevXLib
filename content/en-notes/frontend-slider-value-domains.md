---
title: "Volume is back at its default. Why might the Reset button still be active?"
subtitle: "Recalculate the default comparison using the project's actual domains: a 0–1 slider and a 0–2 volume range."
kind: "课程对读"
group: "FrontendUI · 音频设置"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Scalar Slider Range: Volume, Default Value, Percentage, Unit, Regression"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Total Volume Range and Default Settings", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L134-L150"}, {"label": "Read-write bidirectional range mapping", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Scalar.cpp#L22-L48"}, {"label": "Resetting the judgment versus actual writing", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Scalar.cpp#L50-L72"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

The slider stops at the midpoint, with the value in the configuration file being exactly 1. Both readings can be correct at the same time. The project has set the display range for overall volume to 0–1 and the output range to 0–2; the default string is 1. Therefore, "Reset to Default" should send the slider back to the midpoint. [Total Volume Range and Default Settings](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L134-L150)

## Follow the unit to a conditional branch

When reading configuration, the data object maps the output value into the display range. Dragging the slider applies the reverse mapping before calling the setter. Both mappings clamp their input. The reset eligibility check compares the mapped current display value against a number parsed directly from the default string. On an actual reset, however, the setter receives that original default string. The two locally reasonable steps disagree about which units are being compared. [Range mappings on read and write](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Scalar.cpp#L22-L48) · [Reset eligibility and the value actually written](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Scalar.cpp#L50-L72)

## a counter-example that can be re-computed

The following is an independently run Python numerical model, which directly uses the range set in this configuration. It only validates the comparison expressions and does not initiate the UE.

```python
stored = 1.0                         # The stored setting already has the default output value.
slider = min(max(stored / 2, 0), 1)   # Map the output value into slider space.
print(slider, abs(slider - 1.0) > 0.01)
# 0.5 True: the reset button still detects a difference.
```

If the slider is pushed to the far right, the output becomes 2, and the displayed value is equal to 1 in the default string. To fix this, you can choose a unified unit: compare the output value without display mapping with the default output value, or map both to the slider position. Using "current value equals default" and "current position exactly equals default number" as test conditions makes it easier to catch such defects.

## read position

Chapter 06, Lesson 008 introduces the scalar data object at 02:41. Lesson 013 writes the slider value at 03:16. The source is pinned to 26541ff in Shuyang Xing's learning repository.
