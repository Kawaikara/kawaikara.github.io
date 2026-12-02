---
title: "WebExtensionProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Serialized Provider descriptor available without activating its viewer."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionProvider.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/WebExtension.ts:118](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L118)

Serialized Provider descriptor available without activating its viewer.

## Extends

- [`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/)

## Properties

### actionDefinitions

> `readonly` **actionDefinitions**: `Readonly`\<`Record`\<`string`, [`WebExtensionActionDefinition`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionActionDefinition/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionActionDefinition/"><code>Readonly&lt;Record&lt;string, WebExtensionActionDefinition&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:104](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L104)

Action metadata and desktop routing.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/).[`actionDefinitions`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/#actiondefinitions)

### actions

> `readonly` **actions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:102](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L102)

Provider-local action identities, with no fixed command count.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/).[`actions`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/#actions)

***

### contextMenus?

> `readonly` `optional` **contextMenus?**: readonly [`WebExtensionContextItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionContextItem/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionContextItem/"><code>readonly WebExtensionContextItem[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:110](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L110)

Browser context menu entries.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/).[`contextMenus`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/#contextmenus)

***

### domActions?

> `readonly` `optional` **domActions?**: readonly [`WebExtensionMenu`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionMenu/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionMenu/"><code>readonly WebExtensionMenu[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:114](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L114)

Any number of independently declared DOM insertion recipes.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/).[`domActions`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/#domactions)

***

### domains

> `readonly` **domains**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:124](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L124)

HTTP(S) host scope including subdomains.

***

### icon?

> `readonly` `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:126](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L126)

Display-only Provider image.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:120](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L120)

Globally registered Provider identity.

***

### settings?

> `readonly` `optional` **settings?**: readonly [`WebExtensionSetting`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionSetting/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionSetting/"><code>readonly WebExtensionSetting[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:108](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L108)

Provider-defined settings rendered dynamically by the adapter.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/).[`settings`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/#settings)

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:122](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L122)

Provider title.

***

### toolbarAction?

> `readonly` `optional` **toolbarAction?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:112](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L112)

Optional toolbar action identity.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/).[`toolbarAction`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/#toolbaraction)

***

### version

> `readonly` **version**: `2`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>2</code></span>

Defined in: [packages/site-api/src/WebExtension.ts:100](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L100)

Protocol version for the connected-only adapter.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/).[`version`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/#version)
