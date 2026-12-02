---
title: "KawaiLogArchiveContents"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the safely validated contents of a Kawai log archive."
displayPath: "Main/Functional/Logging/LogArchive"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveContents.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Logging/LogArchive.ts:83](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogArchive.ts#L83)

Describes the safely validated contents of a Kawai log archive.

## Properties

### alias

> `readonly` **alias**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:85](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogArchive.ts#L85)

The archive alias value.

### deviceId

> `readonly` **deviceId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:87](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogArchive.ts#L87)

The source installation ID value.

***

### logs

> `readonly` **logs**: readonly [`KawaiLogArchiveLog`](/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveLog/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveLog/"><code>readonly KawaiLogArchiveLog[]</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:89](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogArchive.ts#L89)

The safely validated log values.
