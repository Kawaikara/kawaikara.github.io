---
title: "LogRepositoryState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Mutable per-session repository cache owned by LoggingManager; no event or transport state."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Logging/LogRepository.ts:54](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L54)

Mutable per-session repository cache owned by LoggingManager; no event or transport state.

## Properties

### cachedDocument?

> `optional` **cachedDocument?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:60](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L60)

Last parsed document, invalidated by filesystem identity and timestamps.

#### document

> **document**: [`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/"><code>ApplicationLogDocument</code></a></span>

Immutable parsed viewer response.

#### fingerprint

> **fingerprint**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Device, inode, size and modification timestamps.

#### path

> **path**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Absolute validated source path.

### directory

> `readonly` **directory**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:56](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L56)

Absolute app-owned log root.

***

### logFileName

> `readonly` **logFileName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:58](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L58)

Active session file, protected from deletion.
