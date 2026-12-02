---
title: "WebExtensionDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "App-published contract; no catalog or site behavior is bundled in the extension."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/WebExtension.ts:98](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L98)

App-published contract; no catalog or site behavior is bundled in the extension.

## Extended by

- [`WebExtensionProvider`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionProvider/)

## Properties

### actionDefinitions

> `readonly` **actionDefinitions**: `Readonly`\<`Record`\<`string`, [`WebExtensionActionDefinition`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionActionDefinition/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionActionDefinition/"><code>Readonly&lt;Record&lt;string, WebExtensionActionDefinition&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:104](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L104)

Action metadata and desktop routing.

### actions

> `readonly` **actions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:102](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L102)

Provider-local action identities, with no fixed command count.

***

### contextMenus?

> `readonly` `optional` **contextMenus?**: readonly [`WebExtensionContextItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionContextItem/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionContextItem/"><code>readonly WebExtensionContextItem[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:110](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L110)

Browser context menu entries.

***

### domActions?

> `readonly` `optional` **domActions?**: readonly [`WebExtensionMenu`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionMenu/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionMenu/"><code>readonly WebExtensionMenu[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:114](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L114)

Any number of independently declared DOM insertion recipes.

***

### settings?

> `readonly` `optional` **settings?**: readonly [`WebExtensionSetting`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionSetting/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionSetting/"><code>readonly WebExtensionSetting[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:108](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L108)

Provider-defined settings rendered dynamically by the adapter.

***

### toolbarAction?

> `readonly` `optional` **toolbarAction?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:112](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L112)

Optional toolbar action identity.

***

### version

> `readonly` **version**: `2`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>2</code></span>

Defined in: [packages/site-api/src/WebExtension.ts:100](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L100)

Protocol version for the connected-only adapter.
