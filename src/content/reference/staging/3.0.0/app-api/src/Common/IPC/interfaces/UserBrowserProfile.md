---
title: "UserBrowserProfile"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the user browser profile contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/UserBrowserProfile.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:357](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L357)

Describes the user browser profile contract.

## Properties

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:359](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L359)

Stable user profile id. The visible name may be changed independently.

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:361](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L361)

The name value.

***

### persistent

> `readonly` **persistent**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:363](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L363)

Whether the persistent option is enabled.
