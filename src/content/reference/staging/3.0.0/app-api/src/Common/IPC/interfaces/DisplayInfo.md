---
title: "DisplayInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the display info contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/DisplayInfo.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:592](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L592)

Describes the display info contract.

## Properties

### current

> `readonly` **current**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:608](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L608)

Whether the current option is enabled.

### height

> `readonly` **height**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:600](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L600)

The height value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:594](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L594)

The ID value.

***

### label

> `readonly` **label**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:596](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L596)

The label value.

***

### primary

> `readonly` **primary**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:606](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L606)

Whether the primary option is enabled.

***

### scaleFactor

> `readonly` **scaleFactor**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:604](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L604)

The scale factor value.

***

### width

> `readonly` **width**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:598](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L598)

The width value.

***

### workArea?

> `readonly` `optional` **workArea?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:602](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L602)

OS usable bounds in logical pixels, excluding dock and taskbar.

#### height

> **height**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The height value.

#### width

> **width**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The width value.

#### x

> **x**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The x value.

#### y

> **y**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The y value.
