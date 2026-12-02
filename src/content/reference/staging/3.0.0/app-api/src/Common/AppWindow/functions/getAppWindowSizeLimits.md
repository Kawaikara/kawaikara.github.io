---
title: "getAppWindowSizeLimits()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Computes input limits from the OS work area in logical pixels."
displayPath: "Common/AppWindow"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/AppWindow/functions/getAppWindowSizeLimits.md"
symbolKind: "Function"
---
> **getAppWindowSizeLimits**(`display`): `object`

Defined in: [src/Common/AppWindow.ts:252](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/AppWindow.ts#L252)

Computes input limits from the OS work area in logical pixels.

## Parameters

### display

[`AppWindowDisplay`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowDisplay/)

## Returns

`object`

### maxHeight

> **maxHeight**: `number`

### maxWidth

> **maxWidth**: `number`

### minHeight

> **minHeight**: `480` = `APP_WINDOW_SIZE_LIMITS.minHeight`

### minWidth

> **minWidth**: `720` = `APP_WINDOW_SIZE_LIMITS.minWidth`
