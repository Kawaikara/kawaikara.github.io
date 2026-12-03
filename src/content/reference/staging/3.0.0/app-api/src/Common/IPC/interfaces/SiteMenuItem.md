---
title: "SiteMenuItem"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the site menu item contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/SiteMenuItem.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:246](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L246)

Describes the site menu item contract.

## Properties

### actionShortcuts

> `readonly` **actionShortcuts**: readonly [`ProviderActionShortcutInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/ProviderActionShortcutInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ProviderActionShortcutInfo/"><code>readonly ProviderActionShortcutInfo[]</code></a></span>

Defined in: [src/Common/IPC.ts:266](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L266)

The action shortcuts value.

### addressHosts

> `readonly` **addressHosts**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/IPC.ts:254](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L254)

The address hosts value.

***

### bundleId

> `readonly` **bundleId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:250](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L250)

The bundle ID value.

***

### category

> `readonly` **category**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:256](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L256)

The category value.

***

### defaultBrowserProfileId?

> `readonly` `optional` **defaultBrowserProfileId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:272](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L272)

The default browser profile ID value.

***

### defaultLocale

> `readonly` **defaultLocale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:270](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L270)

The default locale value.

***

### defaultShortcut

> `readonly` **defaultShortcut**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:264](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L264)

The default shortcut value.

***

### drm

> `readonly` **drm**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:274](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L274)

Whether the DRM option is enabled.

***

### icon?

> `readonly` `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:258](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L258)

The icon value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:248](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L248)

The ID value.

***

### isCurrent

> `readonly` **isCurrent**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:278](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L278)

Whether the current option is enabled.

***

### order

> `readonly` **order**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:262](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L262)

The order value.

***

### panels

> `readonly` **panels**: readonly [`PluginViewPanelInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/PluginViewPanelInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PluginViewPanelInfo/"><code>readonly PluginViewPanelInfo[]</code></a></span>

Defined in: [src/Common/IPC.ts:260](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L260)

The panels value.

***

### pictureInPictureEnabled

> `readonly` **pictureInPictureEnabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:276](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L276)

Whether the picture in picture enabled option is enabled.

***

### supportedLocales

> `readonly` **supportedLocales**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/IPC.ts:268](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L268)

The supported locales value.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:252](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L252)

The title value.
