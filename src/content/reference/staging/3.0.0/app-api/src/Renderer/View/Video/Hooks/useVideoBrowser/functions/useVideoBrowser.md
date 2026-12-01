---
title: "useVideoBrowser()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useVideoBrowser.ts:26"
displayPath: "Renderer/View/Video/Hooks/useVideoBrowser"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useVideoBrowser/functions/useVideoBrowser.md"
symbolKind: "Function"
---
> **useVideoBrowser**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Video/Hooks/useVideoBrowser.ts:26](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useVideoBrowser.ts#L26)

Coordinates video browser behavior for this View.

## Parameters

### \_\_namedParameters

[`VideoBrowserOptions`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoBrowser/InternalDeclarations/type-aliases/VideoBrowserOptions/)

## Returns

### address

> **address**: `string`

### contextMenu

> **contextMenu**: [`BrowserFolderContextMenu`](/api/staging/3.0.0/app/Renderer/View/Video/Browser/Types/interfaces/BrowserFolderContextMenu/) \| `undefined`

### drives

> **drives**: [`VideoLibraryLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryLocation/)[]

### entries

> **entries**: readonly [`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)[]

### error

> **error**: `string` \| `undefined`

### favoritePaths

> **favoritePaths**: `Set`\<`string`\>

### favorites

> **favorites**: [`VideoLibraryLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryLocation/)[]

### kawaikaraFavorites

> **kawaikaraFavorites**: `object`[]

### listing

> **listing**: [`VideoDirectoryListing`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryListing/) \| `undefined`

### loadDirectory

> **loadDirectory**: (`directory`, `offset?`) => `Promise`\<`boolean`\>

#### Parameters

##### directory

`string` \| `undefined`

##### offset?

`1` \| `-1`

#### Returns

`Promise`\<`boolean`\>

### loading

> **loading**: `boolean`

### loadThumbnail

> **loadThumbnail**: (`path`) => `Promise`\<`string` \| `undefined`\>

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`string` \| `undefined`\>

### openPath

> **openPath**: (`value`) => `Promise`\<`void`\>

Opens the path.

#### Parameters

##### value

`string`

#### Returns

`Promise`\<`void`\>

### query

> **query**: `string`

### searchResults

> **searchResults**: [`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)[] \| `undefined`

### setAddress

> **setAddress**: `Dispatch`\<`SetStateAction`\<`string`\>\>

### setContextMenu

> **setContextMenu**: `Dispatch`\<`SetStateAction`\<[`BrowserFolderContextMenu`](/api/staging/3.0.0/app/Renderer/View/Video/Browser/Types/interfaces/BrowserFolderContextMenu/) \| `undefined`\>\>

### setFavorite

> **setFavorite**: (`folder`, `pinned`) => `Promise`\<`void`\>

Sets the favorite.

#### Parameters

##### folder

[`VideoLibraryFolder`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryFolder/)

##### pinned

`boolean`

#### Returns

`Promise`\<`void`\>

### setQuery

> **setQuery**: `Dispatch`\<`SetStateAction`\<`string`\>\>

### setSearchResults

> **setSearchResults**: `Dispatch`\<`SetStateAction`\<[`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)[] \| `undefined`\>\>

### showHome

> **showHome**: () => `void`

Performs the show home operation.

#### Returns

`void`

### submitAddress

> **submitAddress**: (`event`) => `void`

Performs the submit address operation.

#### Parameters

##### event

`FormEvent`

#### Returns

`void`

### submitSearch

> **submitSearch**: (`event`) => `void`

Performs the submit search operation.

#### Parameters

##### event

`FormEvent`

#### Returns

`void`
