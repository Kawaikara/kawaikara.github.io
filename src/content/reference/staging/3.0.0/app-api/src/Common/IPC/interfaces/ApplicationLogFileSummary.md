---
title: "ApplicationLogFileSummary"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes an application log file summary."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogFileSummary.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1067](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1067)

Describes an application log file summary.

## Properties

### active

> `readonly` **active**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:1079](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1079)

Whether this is the active session log.

### fileName

> `readonly` **fileName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1071](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1071)

The file name value.

***

### groupId?

> `readonly` `optional` **groupId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1073](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1073)

The owning external group ID value.

***

### modifiedAt

> `readonly` **modifiedAt**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1077](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1077)

The modified timestamp value.

***

### repository

> `readonly` **repository**: [`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/"><code>ApplicationLogRepository</code></a></span>

Defined in: [src/Common/IPC.ts:1069](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1069)

The repository value.

***

### size

> `readonly` **size**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:1075](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1075)

The byte size value.
