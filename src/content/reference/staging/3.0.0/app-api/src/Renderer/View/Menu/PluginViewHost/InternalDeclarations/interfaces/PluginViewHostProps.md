---
title: "PluginViewHostProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the plugin view host props contract."
displayPath: "Renderer/View/Menu/PluginViewHost/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Menu/PluginViewHost/InternalDeclarations/interfaces/PluginViewHostProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Menu/PluginViewHost.tsx:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Menu/PluginViewHost.tsx#L11)

Describes the plugin view host props contract.

## Properties

### locale

> `readonly` **locale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Menu/PluginViewHost.tsx:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Menu/PluginViewHost.tsx#L15)

The locale value.

### messages

> `readonly` **messages**: [`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/"><code>AppMessages</code></a></span>

Defined in: [src/Renderer/View/Menu/PluginViewHost.tsx:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Menu/PluginViewHost.tsx#L13)

Copy resolved in Main.

***

### onError

> `readonly` **onError**: (`message`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(message) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Menu/PluginViewHost.tsx:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Menu/PluginViewHost.tsx#L23)

Callback used to handle on error.

#### Parameters

##### message

`string`

#### Returns

`void`

***

### panels

> `readonly` **panels**: readonly [`PluginViewPanelInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/PluginViewPanelInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PluginViewPanelInfo/"><code>readonly PluginViewPanelInfo[]</code></a></span>

Defined in: [src/Renderer/View/Menu/PluginViewHost.tsx:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Menu/PluginViewHost.tsx#L17)

The panels value.

***

### refreshKey

> `readonly` **refreshKey**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Menu/PluginViewHost.tsx:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Menu/PluginViewHost.tsx#L19)

The refresh key value.

***

### videoLibraryLabels

> `readonly` **videoLibraryLabels**: [`VideoLibraryMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoLibraryMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoLibraryMessages/"><code>VideoLibraryMessages</code></a></span>

Defined in: [src/Renderer/View/Menu/PluginViewHost.tsx:21](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Menu/PluginViewHost.tsx#L21)

The video library labels value.
