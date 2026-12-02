---
title: "ApplicationLogEntry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes a parsed application log entry."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogEntry.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1107](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1107)

Describes a parsed application log entry.

## Properties

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1109](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1109)

The stable entry ID value.

### level

> `readonly` **level**: [`ApplicationLogLevel`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogLevel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogLevel/"><code>ApplicationLogLevel</code></a></span>

Defined in: [src/Common/IPC.ts:1113](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1113)

The normalized log level value.

***

### location

> `readonly` **location**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1117](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1117)

The user-facing source or call location value.

***

### message

> `readonly` **message**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1119](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1119)

The log message value, including continuation lines.

***

### source

> `readonly` **source**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1115](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1115)

The registered source ID value.

***

### timestamp?

> `readonly` `optional` **timestamp?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1111](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1111)

The timestamp value as written by the logger.
