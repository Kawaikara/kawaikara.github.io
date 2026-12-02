---
title: "YouTubeShortsInjectionOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "YouTube Shorts page-world implementation used only by YouTubeProvider in Providers/YouTube/Provider.ts. beforeLoad() registers installation, runShortsCommand() executes navigation/status commands, and getShortFormVideoPublisher() executes the publisher reader. The three exported factories below are the only serialization boundary."
displayPath: "Providers/YouTube/Inject/Shorts"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "packages/builtin-sites/src/Providers/YouTube/Inject/Shorts/interfaces/YouTubeShortsInjectionOptions.md"
symbolKind: "Interface"
---
Defined in: [packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts#L11)

YouTube Shorts page-world implementation used only by YouTubeProvider in
Providers/YouTube/Provider.ts. beforeLoad() registers installation,
runShortsCommand() executes navigation/status commands, and
getShortFormVideoPublisher() executes the publisher reader. The three
exported factories below are the only serialization boundary.

## Properties

### announce

> `readonly` **announce**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts:22](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts#L22)

Whether the announce option is enabled.

### autoAdvance

> `readonly` **autoAdvance**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts#L13)

Whether the auto advance option is enabled.

***

### bannedPublishers

> `readonly` **bannedPublishers**: readonly `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>readonly object[]</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts#L15)

The banned publishers value.

***

### labels

> `readonly` **labels**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts:24](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/YouTube/Inject/Shorts.ts#L24)

The labels value.

#### banned

> `readonly` **banned**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The banned value.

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
