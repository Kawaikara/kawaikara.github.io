---
title: "WebExtensionContextItem"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Browser-native menu declaration in display order."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionContextItem.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/WebExtension.ts:51](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L51)

Browser-native menu declaration in display order.

## Extends

- [`WebExtensionItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/)

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:45](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L45)

Provider-local action sent back to Kawaikara.

#### Inherited from

[`WebExtensionItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/).[`action`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/#action)

### contexts

> `readonly` **contexts**: readonly (`"link"` \| `"video"` \| `"page"` \| `"audio"` \| `"image"` \| `"selection"`)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>readonly (&quot;link&quot; | &quot;video&quot; | &quot;page&quot; | &quot;audio&quot; | &quot;image&quot; | &quot;selection&quot;)[]</code></span>

Defined in: [packages/site-api/src/WebExtension.ts:53](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L53)

Link entries are separate because they use the target URL.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:43](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L43)

Stable identity within one menu.

#### Inherited from

[`WebExtensionItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/).[`id`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/#id)

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L19)

Fallback text, or a locale reference resolved by Kawaikara before publication.

#### Inherited from

[`WebExtensionItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/).[`title`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/#title)

***

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L21)

Optional inline translations; built-in Providers keep these in locale.json.

#### Inherited from

[`WebExtensionItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/).[`translations`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/#translations)

***

### when?

> `readonly` `optional` **when?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:47](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L47)

Optional boolean setting controlling visibility.

#### Inherited from

[`WebExtensionItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/).[`when`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/#when)
