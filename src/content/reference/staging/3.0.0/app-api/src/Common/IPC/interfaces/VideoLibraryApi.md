---
title: "VideoLibraryApi"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the video library API contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/interfaces/VideoLibraryApi.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:962](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L962)

Describes the video library API contract.

## Methods

### getSnapshot()

> **getSnapshot**(): `Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

Defined in: [src/Common/IPC.ts:964](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L964)

Returns the snapshot.

#### Returns

`Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

### getThumbnail()

> **getThumbnail**(`path`): `Promise`\<`string` \| `undefined`\>

Defined in: [src/Common/IPC.ts:984](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L984)

Returns the thumbnail.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`string` \| `undefined`\>

***

### listDirectory()

> **listDirectory**(`path`): `Promise`\<[`VideoDirectoryListing`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryListing/)\>

Defined in: [src/Common/IPC.ts:966](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L966)

Lists the directory.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<[`VideoDirectoryListing`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryListing/)\>

***

### openItem()

> **openItem**(`path`): `Promise`\<`void`\>

Defined in: [src/Common/IPC.ts:982](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L982)

Opens the item.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`void`\>

***

### openPath()

> **openPath**(`path`): `Promise`\<[`VideoPathOpenResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoPathOpenResult/)\>

Defined in: [src/Common/IPC.ts:968](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L968)

Opens the path.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<[`VideoPathOpenResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoPathOpenResult/)\>

***

### removeFolder()

> **removeFolder**(`path`): `Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

Defined in: [src/Common/IPC.ts:980](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L980)

Removes the folder.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

***

### searchDirectory()

> **searchDirectory**(`path`, `query`): `Promise`\<[`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)[]\>

Defined in: [src/Common/IPC.ts:970](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L970)

Performs the search directory operation.

#### Parameters

##### path

`string`

##### query

`string`

#### Returns

`Promise`\<[`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)[]\>

***

### setFolderPinned()

> **setFolderPinned**(`path`, `pinned`): `Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

Defined in: [src/Common/IPC.ts:975](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L975)

Sets the folder pinned.

#### Parameters

##### path

`string`

##### pinned

`boolean`

#### Returns

`Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>
