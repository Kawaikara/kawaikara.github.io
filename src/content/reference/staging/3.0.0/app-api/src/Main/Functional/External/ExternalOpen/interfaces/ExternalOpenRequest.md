---
title: "ExternalOpenRequest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the external open request contract."
displayPath: "Main/Functional/External/ExternalOpen"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/External/ExternalOpen/interfaces/ExternalOpenRequest.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/External/ExternalOpen.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/External/ExternalOpen.ts#L19)

Describes the external open request contract.

## Properties

### bridgeWake?

> `readonly` `optional` **bridgeWake?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/External/ExternalOpen.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/External/ExternalOpen.ts#L23)

Starts or focuses the bridge host without opening content or granting permissions.

### localVideoPath?

> `readonly` `optional` **localVideoPath?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/External/ExternalOpen.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/External/ExternalOpen.ts#L25)

Absolute local video supplied by the operating system, never by a deep link.

***

### targetUrl

> `readonly` **targetUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/External/ExternalOpen.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/External/ExternalOpen.ts#L21)

The target URL value.
