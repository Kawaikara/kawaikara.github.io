---
title: "SitePageInjection"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:149"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SitePageInjection.md"
symbolKind: "Interface"
---
Describes the site page injection contract.

## Properties

### cleanup?

> `readonly` `optional` **cleanup?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:157](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L157)

Page-world teardown run by the host when the registration is disposed.

### frames?

> `readonly` `optional` **frames?**: [`SitePageFrameScope`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/SitePageFrameScope/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/type-aliases/SitePageFrameScope/"><code>SitePageFrameScope</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:161](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L161)

Defaults to the main document.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:153](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L153)

Stable, Provider-scoped name used in diagnostics.

***

### phases?

> `readonly` `optional` **phases?**: readonly [`SitePagePhase`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/SitePagePhase/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/type-aliases/SitePagePhase/"><code>readonly SitePagePhase[]</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:159](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L159)

Defaults to dom-ready and did-finish-load.

***

### runImmediately?

> `readonly` `optional` **runImmediately?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:163](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L163)

Also install immediately in the current document. Defaults to false.

***

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>AbortSignal</code></span>

Defined in: [packages/site-api/src/SiteContext.ts:151](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L151)

Host-supplied activation cancellation; prevents queued work after Plugin disable.

***

### source

> `readonly` **source**: `string` \| (() => `string` \| `Promise`\<`string`\>)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | (() =&gt; string | Promise&lt;string&gt;)</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:155](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L155)

Rebuilt before every pass so settings and action URLs can stay current.
