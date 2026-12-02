---
title: "ChzzkClipsInjectionOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "CHZZK Clips page-world implementation. ChzzkProvider.load() registers createChzzkClipsInjectionScript() in every frame, while ChzzkProvider.runClipsCommand() uses createChzzkClipsCommandScript(). The Provider file is the sole caller of both serialized factories."
displayPath: "Providers/Chzzk/Inject/Clips"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Providers/Chzzk/Inject/Clips/interfaces/ChzzkClipsInjectionOptions.md"
symbolKind: "Interface"
---
Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts#L10)

CHZZK Clips page-world implementation. ChzzkProvider.load() registers
createChzzkClipsInjectionScript() in every frame, while
ChzzkProvider.runClipsCommand() uses createChzzkClipsCommandScript(). The
Provider file is the sole caller of both serialized factories.

## Properties

### announce

> `readonly` **announce**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts#L16)

Whether the announce option is enabled.

### autoAdvance

> `readonly` **autoAdvance**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts#L12)

Whether the auto advance option is enabled.

***

### labels

> `readonly` **labels**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts#L20)

The labels value.

#### disabled

> `readonly` **disabled**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The disabled value.

#### enabled

> `readonly` **enabled**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Whether the enabled option is enabled.

#### next

> `readonly` **next**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The next value.

#### previous

> `readonly` **previous**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The previous value.

***

### skipAdvertisementActionUrl

> `readonly` **skipAdvertisementActionUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts#L18)

The skip advertisement action URL value.

***

### skipAdvertisements?

> `readonly` `optional` **skipAdvertisements?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts:14](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Inject/Clips.ts#L14)

Whether NAVER-labelled advertising clips may be skipped (default: true).
