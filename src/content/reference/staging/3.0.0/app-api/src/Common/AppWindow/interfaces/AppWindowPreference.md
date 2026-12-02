---
title: "AppWindowPreference"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Startup-only window settings, independent of PiP and live window resizing."
displayPath: "Common/AppWindow"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/AppWindow/interfaces/AppWindowPreference.md"
symbolKind: "Interface"
---
Defined in: [src/Common/AppWindow.ts:48](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/AppWindow.ts#L48)

Startup-only window settings, independent of PiP and live window resizing.

## Properties

### displayId?

> `readonly` `optional` **displayId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/AppWindow.ts:60](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/AppWindow.ts#L60)

Stable Electron display ID for explicit selection.

### height

> `readonly` **height**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/AppWindow.ts:54](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/AppWindow.ts#L54)

Manual height in Electron logical pixels.

***

### monitor

> `readonly` **monitor**: `"last-position"` \| `"last-display"` \| `"primary"` \| `"display"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;last-position&quot; | &quot;last-display&quot; | &quot;primary&quot; | &quot;display&quot;</code></span>

Defined in: [src/Common/AppWindow.ts:56](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/AppWindow.ts#L56)

Selects the last closing position, primary display, or a specific display.

***

### preset

> `readonly` **preset**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/AppWindow.ts:50](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/AppWindow.ts#L50)

A resolution string from the preset list, or custom.

***

### rememberSize?

> `readonly` `optional` **rememberSize?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/AppWindow.ts:58](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/AppWindow.ts#L58)

Reopen using the last normal size or filled-work-area intent.

***

### width

> `readonly` **width**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/AppWindow.ts:52](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/AppWindow.ts#L52)

Manual width in Electron logical pixels.
