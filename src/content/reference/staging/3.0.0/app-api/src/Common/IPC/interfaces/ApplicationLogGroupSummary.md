---
title: "ApplicationLogGroupSummary"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes one external log import group."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogGroupSummary.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1083](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1083)

Describes one external log import group.

## Properties

### alias

> `readonly` **alias**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1087](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1087)

The user-assigned alias value.

### fileCount

> `readonly` **fileCount**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:1093](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1093)

The number of contained log files.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1085](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1085)

The stable group ID value.

***

### importedAt

> `readonly` **importedAt**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1091](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1091)

The import timestamp value.

***

### sourceDeviceIds

> `readonly` **sourceDeviceIds**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/IPC.ts:1089](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1089)

The source installation ID values.
