---
title: "AppWindowLastPosition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Last normal-window position; stored separately from editable startup settings."
displayPath: "Common/AppWindow"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/AppWindow/interfaces/AppWindowLastPosition.md"
symbolKind: "Interface"
---
Defined in: [src/Common/AppWindow.ts:64](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L64)

Last normal-window position; stored separately from editable startup settings.

## Properties

### displayId

> `readonly` **displayId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/AppWindow.ts:66](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L66)

Display containing the normal window.

### fillsWorkArea?

> `readonly` `optional` **fillsWorkArea?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/AppWindow.ts:76](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L76)

Refit the entire work area, including when the display has disappeared.

***

### height?

> `readonly` `optional` **height?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/AppWindow.ts:74](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L74)

Last height.

***

### width?

> `readonly` `optional` **width?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/AppWindow.ts:72](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L72)

Last width, when recorded by a version supporting size memory.

***

### x

> `readonly` **x**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/AppWindow.ts:68](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L68)

Horizontal desktop coordinate.

***

### y

> `readonly` **y**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/AppWindow.ts:70](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/AppWindow.ts#L70)

Vertical desktop coordinate.
