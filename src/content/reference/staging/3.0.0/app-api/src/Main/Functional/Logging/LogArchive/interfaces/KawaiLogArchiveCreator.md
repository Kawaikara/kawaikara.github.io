---
title: "KawaiLogArchiveCreator"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes metadata identifying the application that creates an archive."
displayPath: "Main/Functional/Logging/LogArchive"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveCreator.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Logging/LogArchive.ts:47](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L47)

Describes metadata identifying the application that creates an archive.

## Properties

### applicationName

> `readonly` **applicationName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:49](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L49)

The application name value.

### arch

> `readonly` **arch**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:57](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L57)

The processor architecture value.

***

### channel

> `readonly` **channel**: [`ReleaseChannel`](/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/"><code>ReleaseChannel</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:53](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L53)

The release channel value.

***

### deviceId

> `readonly` **deviceId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:63](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L63)

The readable installation ID value.

***

### platform

> `readonly` **platform**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:55](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L55)

The operating system label value.

***

### runtime

> `readonly` **runtime**: [`ApplicationLogRuntimeMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogRuntimeMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogRuntimeMetadata/"><code>ApplicationLogRuntimeMetadata</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:61](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L61)

The runtime version values.

***

### siteApiVersion

> `readonly` **siteApiVersion**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:59](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L59)

The Site API version value.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:51](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L51)

The application version value.
