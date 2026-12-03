---
title: "resolveAppWindowDisplay()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Resolves the same target monitor in the renderer, save handler and startup."
displayPath: "Common/AppWindow"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/AppWindow/functions/resolveAppWindowDisplay.md"
symbolKind: "Function"
---
> **resolveAppWindowDisplay**\<`T`\>(`preference`, `lastPosition`, `displays`, `primary`): `T`

Defined in: [src/Common/AppWindow.ts:230](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L230)

Resolves the same target monitor in the renderer, save handler and startup.

## Type Parameters

### T

`T` *extends* [`AppWindowDisplay`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowDisplay/)

## Parameters

### preference

[`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)

### lastPosition

[`AppWindowLastPosition`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/) \| `undefined`

### displays

readonly `T`[]

### primary

`T`

## Returns

`T`
