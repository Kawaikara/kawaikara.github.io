---
title: "MpvRawEvent"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes a raw event emitted by the libmpv renderer element."
displayPath: "Renderer/View/Video/Types"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Video/Types/interfaces/MpvRawEvent.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Video/Types.ts:27](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Types.ts#L27)

Describes a raw event emitted by the libmpv renderer element.

## Properties

### data?

> `readonly` `optional` **data?**: [`unknown`](https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown"><code>unknown</code></a></span>

Defined in: [src/Renderer/View/Video/Types.ts:33](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Types.ts#L33)

The optional event value.

### error?

> `readonly` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Video/Types.ts:35](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Types.ts#L35)

The optional event error.

***

### name?

> `readonly` `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Video/Types.ts:31](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Types.ts#L31)

The optional property name.

***

### type

> `readonly` **type**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Video/Types.ts:29](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Types.ts#L29)

The event type.
