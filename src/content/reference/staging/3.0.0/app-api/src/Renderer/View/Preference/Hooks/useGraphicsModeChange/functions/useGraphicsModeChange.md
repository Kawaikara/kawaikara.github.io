---
title: "useGraphicsModeChange()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Hooks/useGraphicsModeChange.ts:19"
displayPath: "Renderer/View/Preference/Hooks/useGraphicsModeChange"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Hooks/useGraphicsModeChange/functions/useGraphicsModeChange.md"
symbolKind: "Function"
---
> **useGraphicsModeChange**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Preference/Hooks/useGraphicsModeChange.ts:19](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Hooks/useGraphicsModeChange.ts#L19)

Coordinates graphics mode change behavior for this View.

## Parameters

### \_\_namedParameters

[`GraphicsModeChangeOptions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useGraphicsModeChange/InternalDeclarations/type-aliases/GraphicsModeChangeOptions/)

## Returns

### applyGraphicsModeChange

> **applyGraphicsModeChange**: () => `Promise`\<`void`\>

Applies the graphics mode change.

#### Returns

`Promise`\<`void`\>

### requestGraphicsModeChange

> **requestGraphicsModeChange**: (`graphicsMode`) => `void`

Requests the graphics mode change.

#### Parameters

##### graphicsMode

[`GraphicsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/GraphicsMode/)

#### Returns

`void`
