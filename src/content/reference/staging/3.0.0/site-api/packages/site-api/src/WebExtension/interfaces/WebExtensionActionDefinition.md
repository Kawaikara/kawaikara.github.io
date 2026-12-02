---
title: "WebExtensionActionDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Metadata describing an action implemented by the desktop."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionActionDefinition.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/WebExtension.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L25)

Metadata describing an action implemented by the desktop.

## Extends

- [`WebExtensionLabel`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/)

## Properties

### clipboard?

> `readonly` `optional` **clipboard?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L29)

Authorizes a text clipboard effect returned by this action.

### handler

> `readonly` **handler**: `"open"` \| `"download"` \| `"provider"` \| `"share-link"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;open&quot; | &quot;download&quot; | &quot;provider&quot; | &quot;share-link&quot;</code></span>

Defined in: [packages/site-api/src/WebExtension.ts:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L27)

Desktop routing only; the browser adapter does not interpret these handlers.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L19)

Fallback text, or a locale reference resolved by Kawaikara before publication.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/).[`title`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/#title)

***

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L21)

Optional inline translations; built-in Providers keep these in locale.json.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/).[`translations`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/#translations)
