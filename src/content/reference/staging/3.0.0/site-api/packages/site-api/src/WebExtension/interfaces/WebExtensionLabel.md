---
title: "WebExtensionLabel"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Plain-text browser label; manifest titles may reference %locale.message.key%."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionLabel.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/WebExtension.ts:17](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L17)

Plain-text browser label; manifest titles may reference %locale.message.key%.

## Extended by

- [`WebExtensionActionDefinition`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionActionDefinition/)
- [`WebExtensionSetting`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionSetting/)
- [`WebExtensionItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/)

## Properties

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L19)

Fallback text, or a locale reference resolved by Kawaikara before publication.

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L21)

Optional inline translations; built-in Providers keep these in locale.json.
