---
title: "useMenuWindowActions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Menu/Hooks/useMenuWindowActions.ts:28"
displayPath: "Renderer/View/Menu/Hooks/useMenuWindowActions"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Menu/Hooks/useMenuWindowActions/functions/useMenuWindowActions.md"
symbolKind: "Function"
---
> **useMenuWindowActions**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Menu/Hooks/useMenuWindowActions.ts:28](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Menu/Hooks/useMenuWindowActions.ts#L28)

Coordinates menu window actions behavior for this View.

## Parameters

### \_\_namedParameters

[`MenuWindowActionsOptions`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useMenuWindowActions/InternalDeclarations/type-aliases/MenuWindowActionsOptions/)

## Returns

### beginMenuClose

> **beginMenuClose**: () => `void`

Performs the begin menu close operation.

#### Returns

`void`

### closeOverlay

> **closeOverlay**: () => `void`

Closes the overlay.

#### Returns

`void`

### openSite

> **openSite**: (`id`) => `Promise`\<`void`\>

Opens the site.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

### toggleAlwaysOnTop

> **toggleAlwaysOnTop**: () => `Promise`\<`void`\>

Toggles the always on top.

#### Returns

`Promise`\<`void`\>

### togglePictureInPicture

> **togglePictureInPicture**: () => `Promise`\<`void`\>

Toggles the picture in picture.

#### Returns

`Promise`\<`void`\>
