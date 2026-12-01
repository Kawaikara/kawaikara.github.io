---
title: "useVideoRequests()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useVideoRequests.ts:36"
displayPath: "Renderer/View/Video/Hooks/useVideoRequests"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useVideoRequests/functions/useVideoRequests.md"
symbolKind: "Function"
---
> **useVideoRequests**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Video/Hooks/useVideoRequests.ts:36](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useVideoRequests.ts#L36)

Coordinates video requests behavior for this View.

## Parameters

### \_\_namedParameters

[`VideoRequestsOptions`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoRequests/InternalDeclarations/type-aliases/VideoRequestsOptions/)

## Returns

`object`

### openLocalRequest

> **openLocalRequest**: (`request`, `directory`) => `Promise`\<`void`\>

#### Parameters

##### request

###### directory

`string`

The directory value.

###### displayName

`string`

The display name value.

###### kind

`"local"`

The kind value.

###### path

`string`

The path value.

###### url

`string`

The URL value.

##### directory

`string`

#### Returns

`Promise`\<`void`\>
