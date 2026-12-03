---
title: "AppWindowDisplay"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Minimal display geometry shared by startup placement and its tests."
displayPath: "Common/AppWindow"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/AppWindow/interfaces/AppWindowDisplay.md"
symbolKind: "Interface"
---
Defined in: [src/Common/AppWindow.ts:152](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L152)

Minimal display geometry shared by startup placement and its tests.

## Properties

### id

> `readonly` **id**: `string` \| `number`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | number</code></a></span>

Defined in: [src/Common/AppWindow.ts:154](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L154)

Native display identifier.

### workArea

> `readonly` **workArea**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/AppWindow.ts:156](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L156)

Usable desktop rectangle, excluding the taskbar or dock.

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
