---
title: "useLogColumnResize()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/Hooks/useLogColumnResize.ts:12"
displayPath: "Renderer/View/LogViewer/Hooks/useLogColumnResize"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/Hooks/useLogColumnResize/functions/useLogColumnResize.md"
symbolKind: "Function"
---
> **useLogColumnResize**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/LogViewer/Hooks/useLogColumnResize.ts:12](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/Hooks/useLogColumnResize.ts#L12)

Coordinates log column resize behavior for this View.

## Parameters

### \_\_namedParameters

[`LogColumnResizeOptions`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogColumnResize/InternalDeclarations/type-aliases/LogColumnResizeOptions/)

## Returns

### startColumnResize

> **startColumnResize**: (`column`, `event`) => `void`

Starts pointer-driven resizing for one table column.

#### Parameters

##### column

[`ResizableLogColumn`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/type-aliases/ResizableLogColumn/)

##### event

`PointerEvent`\<`HTMLElement`\>

#### Returns

`void`
