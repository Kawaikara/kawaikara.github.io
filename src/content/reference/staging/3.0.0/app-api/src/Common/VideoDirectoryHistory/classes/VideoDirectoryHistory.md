---
title: "VideoDirectoryHistory"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Keeps successful folder visits and advances only after a destination loads."
displayPath: "Common/VideoDirectoryHistory"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/VideoDirectoryHistory/classes/VideoDirectoryHistory.md"
symbolKind: "Class"
---
Defined in: [src/Common/VideoDirectoryHistory.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/VideoDirectoryHistory.ts#L11)

Keeps successful folder visits and advances only after a destination loads.

## Constructors

### Constructor

> **new VideoDirectoryHistory**(): `VideoDirectoryHistory`

#### Returns

`VideoDirectoryHistory`

## Properties

### entries

> `private` **entries**: (`string` \| `undefined`)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>(string | undefined)[]</code></a></span>

Defined in: [src/Common/VideoDirectoryHistory.ts:13](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/VideoDirectoryHistory.ts#L13)

Visited locations, including the initial Computer page.

### index

> `private` **index**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/VideoDirectoryHistory.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/VideoDirectoryHistory.ts#L15)

The current successful visit.

## Methods

### commit()

> **commit**(`directory`, `offset?`): `void`

Defined in: [src/Common/VideoDirectoryHistory.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/VideoDirectoryHistory.ts#L34)

Commits a successful visit; new navigation discards the forward branch.

#### Parameters

##### directory

`string` \| `undefined`

##### offset?

`1` \| `-1`

#### Returns

`void`

***

### reset()

> **reset**(`directory`): `void`

Defined in: [src/Common/VideoDirectoryHistory.ts:18](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/VideoDirectoryHistory.ts#L18)

Starts a browser session at its restored initial location.

#### Parameters

##### directory

`string` \| `undefined`

#### Returns

`void`

***

### target()

> **target**(`offset`): [`DirectoryHistoryTarget`](/api/staging/3.0.0/app/Common/VideoDirectoryHistory/interfaces/DirectoryHistoryTarget/) \| `undefined`

Defined in: [src/Common/VideoDirectoryHistory.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/VideoDirectoryHistory.ts#L24)

Looks up a bounded history destination without changing the cursor.

#### Parameters

##### offset

`-1` \| `1`

#### Returns

[`DirectoryHistoryTarget`](/api/staging/3.0.0/app/Common/VideoDirectoryHistory/interfaces/DirectoryHistoryTarget/) \| `undefined`
