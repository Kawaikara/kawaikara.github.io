---
title: "VideoLibraryManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates video library behavior."
displayPath: "Main/Manager/VideoLibraryManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/VideoLibraryManager.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L48)

Coordinates video library behavior.

## Constructors

### Constructor

> **new VideoLibraryManager**(`filePath`, `standardLocations`, `getLocale?`): `VideoLibraryManager`

Defined in: [src/Main/Manager/VideoLibraryManager.ts:55](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L55)

Creates an instance of VideoLibraryManager.

#### Parameters

##### filePath

`string`

The file path value.

##### standardLocations

readonly [`StandardVideoLocation`](/api/staging/3.0.0/app/Main/Functional/Video/VideoLibrary/interfaces/StandardVideoLocation/)[]

The standard locations value.

##### getLocale?

() => [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

Reads current preferences so folder labels follow locale changes.

#### Returns

`VideoLibraryManager`

## Properties

### filePath

> `private` `readonly` **filePath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:57](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L57)

The file path value.

### getLocale

> `private` `readonly` **getLocale**: () => [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>() =&gt; AppLocale</code></a></span>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:61](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L61)

Reads current preferences so folder labels follow locale changes.

#### Returns

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

***

### standardLocations

> `private` `readonly` **standardLocations**: readonly [`StandardVideoLocation`](/api/staging/3.0.0/app/Main/Functional/Video/VideoLibrary/interfaces/StandardVideoLocation/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Video/VideoLibrary/interfaces/StandardVideoLocation/"><code>readonly StandardVideoLocation[]</code></a></span>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:59](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L59)

The standard locations value.

***

### state

> `private` **state**: [`StoredVideoLibraryState`](/api/staging/3.0.0/app/Main/Functional/Video/VideoLibrary/interfaces/StoredVideoLibraryState/) = `EMPTY_VIDEO_LIBRARY_STATE`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Video/VideoLibrary/interfaces/StoredVideoLibraryState/"><code>StoredVideoLibraryState</code></a></span>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L50)

The state value.

***

### thumbnailCache

> `private` `readonly` **thumbnailCache**: `Map`\<`string`, `string` \| `undefined`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, string | undefined&gt;</code></a></span>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L52)

The thumbnail cache value.

## Methods

### collectLocations()

> `private` **collectLocations**(): `Promise`\<[`VideoLibraryLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryLocation/)[]\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:386](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L386)

Collects the locations.

#### Returns

`Promise`\<[`VideoLibraryLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryLocation/)[]\>

***

### createDirectoryEntry()

> `private` **createDirectoryEntry**(`directory`, `entry`): `Promise`\<[`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:345](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L345)

Creates the directory entry.

#### Parameters

##### directory

`string`

##### entry

`Dirent`

#### Returns

`Promise`\<[`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)\>

***

### createFolderRequest()

> **createFolderRequest**(`value`): `object`

Defined in: [src/Main/Manager/VideoLibraryManager.ts:318](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L318)

Creates the folder request.

#### Parameters

##### value

`string`

#### Returns

##### displayName

> `readonly` **displayName**: `string`

The display name value.

##### kind

> `readonly` **kind**: `"folder"`

The kind value.

##### path

> `readonly` **path**: `string`

The path value.

***

### createLocalRequest()

> **createLocalRequest**(`value`): `object`

Defined in: [src/Main/Manager/VideoLibraryManager.ts:334](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L334)

Creates the local request.

#### Parameters

##### value

`string`

#### Returns

##### directory

> `readonly` **directory**: `string`

The directory value.

##### displayName

> `readonly` **displayName**: `string`

The display name value.

##### kind

> `readonly` **kind**: `"local"`

The kind value.

##### path

> `readonly` **path**: `string`

The path value.

##### url

> `readonly` **url**: `string`

The URL value.

***

### getSnapshot()

> **getSnapshot**(): `Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:79](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L79)

Returns the snapshot.

#### Returns

`Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

***

### getThumbnail()

> **getThumbnail**(`value`): `Promise`\<`string` \| `undefined`\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:285](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L285)

Returns the thumbnail.

#### Parameters

##### value

`string`

#### Returns

`Promise`\<`string` \| `undefined`\>

***

### listDirectory()

> **listDirectory**(`value`): `Promise`\<[`VideoDirectoryListing`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryListing/)\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:98](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L98)

Lists the directory.

#### Parameters

##### value

`string`

#### Returns

`Promise`\<[`VideoDirectoryListing`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryListing/)\>

***

### load()

> **load**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:65](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L65)

Loads the operation.

#### Returns

`Promise`\<`void`\>

***

### openPath()

> **openPath**(`value`): `Promise`\<[`VideoPathOpenResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoPathOpenResult/)\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:123](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L123)

Opens the path.

#### Parameters

##### value

`string`

#### Returns

`Promise`\<[`VideoPathOpenResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoPathOpenResult/)\>

***

### persist()

> `private` **persist**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:410](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L410)

Performs the persist operation.

#### Returns

`Promise`\<`void`\>

***

### recordDirectory()

> `private` **recordDirectory**(`directory`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:361](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L361)

Performs the record directory operation.

#### Parameters

##### directory

`string`

#### Returns

`Promise`\<`void`\>

***

### recordVideo()

> **recordVideo**(`request`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:201](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L201)

Performs the record video operation.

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

#### Returns

`Promise`\<`void`\>

***

### removeFolder()

> **removeFolder**(`value`): `Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:266](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L266)

Removes the folder.

#### Parameters

##### value

`string`

#### Returns

`Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

***

### searchDirectory()

> **searchDirectory**(`directoryValue`, `queryValue`): `Promise`\<[`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)[]\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:146](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L146)

Performs the search directory operation.

#### Parameters

##### directoryValue

`string`

##### queryValue

`string`

#### Returns

`Promise`\<[`VideoDirectoryEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoDirectoryEntry/)[]\>

***

### setFolderPinned()

> **setFolderPinned**(`value`, `pinned`): `Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>

Defined in: [src/Main/Manager/VideoLibraryManager.ts:234](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/VideoLibraryManager.ts#L234)

Sets the folder pinned.

#### Parameters

##### value

`string`

##### pinned

`boolean`

#### Returns

`Promise`\<[`VideoLibrarySnapshot`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibrarySnapshot/)\>
