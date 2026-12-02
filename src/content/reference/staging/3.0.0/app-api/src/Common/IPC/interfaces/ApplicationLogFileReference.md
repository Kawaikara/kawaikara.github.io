---
title: "ApplicationLogFileReference"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Identifies one log file selected for an operation."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogFileReference.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1097](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1097)

Identifies one log file selected for an operation.

## Properties

### fileName

> `readonly` **fileName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1101](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1101)

The file name value.

### groupId?

> `readonly` `optional` **groupId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1103](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1103)

The owning external group ID value.

***

### repository

> `readonly` **repository**: [`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/"><code>ApplicationLogRepository</code></a></span>

Defined in: [src/Common/IPC.ts:1099](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1099)

The repository value.
