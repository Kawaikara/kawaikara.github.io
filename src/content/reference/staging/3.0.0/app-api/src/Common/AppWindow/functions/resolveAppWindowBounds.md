---
title: "resolveAppWindowBounds()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Restores a visible startup window, falling back to the primary monitor."
displayPath: "Common/AppWindow"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/AppWindow/functions/resolveAppWindowBounds.md"
symbolKind: "Function"
---
> **resolveAppWindowBounds**(`preference`, `lastPosition`, `displays`, `primary`): `object`

Defined in: [src/Common/AppWindow.ts:169](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/AppWindow.ts#L169)

Restores a visible startup window, falling back to the primary monitor.

## Parameters

### preference

[`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)

### lastPosition

[`AppWindowLastPosition`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/) \| `undefined`

### displays

readonly [`AppWindowDisplay`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowDisplay/)[]

### primary

[`AppWindowDisplay`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowDisplay/)

## Returns

### height

> **height**: `number`

The height value.

### width

> **width**: `number`

The width value.

### x

> **x**: `number`

The x value.

### y

> **y**: `number`

The y value.
