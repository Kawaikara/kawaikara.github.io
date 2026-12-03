---
title: "SiteMenuButtonProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the site menu button props contract."
displayPath: "Renderer/View/Menu/SiteMenuButton"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/Menu/SiteMenuButton/interfaces/SiteMenuButtonProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Menu/SiteMenuButton.tsx:7](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Menu/SiteMenuButton.tsx#L7)

Describes the site menu button props contract.

## Properties

### isSelected?

> `readonly` `optional` **isSelected?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Menu/SiteMenuButton.tsx:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Menu/SiteMenuButton.tsx#L11)

Whether the selected option is enabled.

### kawaiShortcutKey?

> `readonly` `optional` **kawaiShortcutKey?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Menu/SiteMenuButton.tsx:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Menu/SiteMenuButton.tsx#L15)

Temporary Kawai Shortcut key within the active category.

***

### onOpen

> `readonly` **onOpen**: (`id`) => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(id) =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Menu/SiteMenuButton.tsx:17](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Menu/SiteMenuButton.tsx#L17)

Callback used to handle on open.

#### Parameters

##### id

`string`

#### Returns

`void` \| `Promise`\<`void`\>

***

### shortcut

> `readonly` **shortcut**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Menu/SiteMenuButton.tsx:13](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Menu/SiteMenuButton.tsx#L13)

The shortcut displayed at the trailing edge.

***

### site

> `readonly` **site**: [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/"><code>SiteMenuItem</code></a></span>

Defined in: [src/Renderer/View/Menu/SiteMenuButton.tsx:9](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Menu/SiteMenuButton.tsx#L9)

The site value.
