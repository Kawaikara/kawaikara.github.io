---
title: "ApplicationLogMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the trusted metadata header of a Kawaikara log."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogMetadata.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1039](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1039)

Describes the trusted metadata header of a Kawaikara log.

## Properties

### applicationName

> `readonly` **applicationName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1045](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1045)

The application name value.

### arch

> `readonly` **arch**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1053](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1053)

The processor architecture value.

***

### channel

> `readonly` **channel**: [`ReleaseChannel`](/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/"><code>ReleaseChannel</code></a></span>

Defined in: [src/Common/IPC.ts:1049](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1049)

The build channel value.

***

### createdAt

> `readonly` **createdAt**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1057](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1057)

The session creation timestamp value.

***

### deviceId?

> `readonly` `optional` **deviceId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1059](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1059)

The readable installation ID value, when recorded.

***

### platform

> `readonly` **platform**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1051](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1051)

The operating system label value.

***

### runtime

> `readonly` **runtime**: [`ApplicationLogRuntimeMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogRuntimeMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogRuntimeMetadata/"><code>ApplicationLogRuntimeMetadata</code></a></span>

Defined in: [src/Common/IPC.ts:1061](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1061)

The runtime version values.

***

### schemaVersion

> `readonly` **schemaVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [src/Common/IPC.ts:1041](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1041)

The metadata schema version value.

***

### sessionId

> `readonly` **sessionId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1043](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1043)

The session ID value.

***

### siteApiVersion

> `readonly` **siteApiVersion**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:1055](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1055)

The Site API version value.

***

### sources

> `readonly` **sources**: readonly [`ApplicationLogSourceDefinition`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogSourceDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogSourceDefinition/"><code>readonly ApplicationLogSourceDefinition[]</code></a></span>

Defined in: [src/Common/IPC.ts:1063](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1063)

The registered log source values.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1047](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1047)

The application version value.
