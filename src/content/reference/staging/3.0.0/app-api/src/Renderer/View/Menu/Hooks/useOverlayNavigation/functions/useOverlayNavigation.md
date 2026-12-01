---
title: "useOverlayNavigation()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Menu/Hooks/useOverlayNavigation.ts:17"
displayPath: "Renderer/View/Menu/Hooks/useOverlayNavigation"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Menu/Hooks/useOverlayNavigation/functions/useOverlayNavigation.md"
symbolKind: "Function"
---
> **useOverlayNavigation**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Menu/Hooks/useOverlayNavigation.ts:17](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Menu/Hooks/useOverlayNavigation.ts#L17)

Coordinates overlay navigation behavior for this View.

## Parameters

### \_\_namedParameters

[`OverlayNavigationOptions`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useOverlayNavigation/InternalDeclarations/type-aliases/OverlayNavigationOptions/)

## Returns

### dismissUpdate

> **dismissUpdate**: () => `void`

Performs the dismiss update operation.

#### Returns

`void`

### retryUpdate

> **retryUpdate**: () => `Promise`\<`void`\>

Performs the retry update operation.

#### Returns

`Promise`\<`void`\>

### setOverlayView

> **setOverlayView**: (`nextView`) => `void`

Sets the overlay view.

#### Parameters

##### nextView

[`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/)

#### Returns

`void`
