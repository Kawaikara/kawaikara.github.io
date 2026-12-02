---
title: "ApplicationLogSourceDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes one registered application log source."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogSourceDefinition.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1017](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1017)

Describes one registered application log source.

## Properties

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1019](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1019)

The stable source ID value.

### label

> `readonly` **label**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1023](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1023)

The user-facing source label value.

***

### scope

> `readonly` **scope**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1021](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1021)

The serialized logger scope value.
