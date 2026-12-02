---
title: "isPointerOutsideBounds()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "True only beyond the rectangle edges; an edge itself remains inside. Uses DOM client coordinates for both React and native pointer events."
displayPath: "Common/PointerInput"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/PointerInput/functions/isPointerOutsideBounds.md"
symbolKind: "Function"
---
> **isPointerOutsideBounds**(`event`, `bounds`): `boolean`

Defined in: [src/Common/PointerInput.ts:4](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/PointerInput.ts#L4)

True only beyond the rectangle edges; an edge itself remains inside.
Uses DOM client coordinates for both React and native pointer events.

## Parameters

### event

`Pick`\<`MouseEvent`, `"clientX"` \| `"clientY"`\>

### bounds

`Pick`\<`DOMRect`, `"left"` \| `"right"` \| `"top"` \| `"bottom"`\>

## Returns

`boolean`
