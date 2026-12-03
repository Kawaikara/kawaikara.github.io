---
title: "ShortFormVideoDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "Standard short-form capabilities understood by Kawaikara. Providers expose these once and the app supplies local/PiP shortcuts and preference storage."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ShortFormVideo/interfaces/ShortFormVideoDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ShortFormVideo.ts:45](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L45)

Standard short-form capabilities understood by Kawaikara. Providers expose
these once and the app supplies local/PiP shortcuts and preference storage.

## Properties

### autoAdvance?

> `readonly` `optional` **autoAdvance?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [packages/site-api/src/ShortFormVideo.ts:51](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L51)

The auto advance value.

#### defaultValue

> `readonly` **defaultValue**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Whether the default value option is enabled.

#### settingKey

> `readonly` **settingKey**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The setting key value.

### next?

> `readonly` `optional` **next?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/ShortFormVideo.ts:49](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L49)

Whether the next option is enabled.

***

### previous?

> `readonly` `optional` **previous?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/ShortFormVideo.ts:47](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L47)

Whether the previous option is enabled.

***

### publisherBan?

> `readonly` `optional` **publisherBan?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [packages/site-api/src/ShortFormVideo.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L58)

The publisher ban value.

#### settingKey

> `readonly` **settingKey**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The setting key value.
