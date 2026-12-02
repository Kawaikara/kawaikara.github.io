---
title: "SiteActionShortcutDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the site action shortcut descriptor contract."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteActionShortcutDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:89](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L89)

Describes the site action shortcut descriptor contract.

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:99](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L99)

Value delivered to AbstractProvider.onAction while this Provider is active.

### defaultKey

> `readonly` **defaultKey**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:97](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L97)

The default key value.

***

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:95](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L95)

The description value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:91](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L91)

Globally unique preference id, conventionally provider:<provider-id>:<action>.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:93](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L93)

The title value.
