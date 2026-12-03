---
title: "GeneralTabProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Inputs shared by the GeneralTab composition and its local sections."
displayPath: "Renderer/View/Preference/Tabs/GeneralTab/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/Preference/Tabs/GeneralTab/InternalDeclarations/type-aliases/GeneralTabProps.md"
symbolKind: "Type Alias"
---
> **GeneralTabProps** = `object`

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:27](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L27)

Inputs shared by the GeneralTab composition and its local sections.

## Properties

### dataActionId?

> `readonly` `optional` **dataActionId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:29](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L29)

The data action ID value.

### dataActionsDisabled

> `readonly` **dataActionsDisabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:31](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L31)

Whether the data actions disabled option is enabled.

***

### displays

> `readonly` **displays**: readonly [`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/"><code>readonly DisplayInfo[]</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:33](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L33)

The displays value.

***

### graphicsMode

> `readonly` **graphicsMode**: [`GraphicsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/GraphicsMode/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/GraphicsMode/"><code>GraphicsMode</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:35](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L35)

The graphics mode value.

***

### messages

> `readonly` **messages**: [`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/"><code>AppMessages</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:37](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L37)

The messages value.

***

### onClearApplicationCache

> `readonly` **onClearApplicationCache**: () => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:54](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L54)

Callback used to handle on clear application cache.

#### Returns

`void` \| `Promise`\<`void`\>

***

### onEditMenuOrder

> `readonly` **onEditMenuOrder**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:52](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L52)

Callback used to handle on edit menu order.

#### Returns

`void`

***

### onGraphicsModeChange

> `readonly` **onGraphicsModeChange**: (`graphicsMode`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(graphicsMode) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:56](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L56)

Callback used to handle on graphics mode change.

#### Parameters

##### graphicsMode

[`GraphicsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/GraphicsMode/)

#### Returns

`void`

***

### onResetApplication

> `readonly` **onResetApplication**: () => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:58](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L58)

Callback used to handle on reset application.

#### Returns

`void` \| `Promise`\<`void`\>

***

### onUpdate

> `readonly` **onUpdate**: (`patch`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(patch) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:60](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L60)

Callback used to handle on update.

#### Parameters

##### patch

[`PreferencePatch`](/api/staging/3.0.0/app/Common/IPC/type-aliases/PreferencePatch/)

#### Returns

`void`

***

### preferences

> `readonly` **preferences**: [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/"><code>PreferenceState</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:39](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L39)

The preferences value.

***

### saving

> `readonly` **saving**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:41](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L41)

Whether the saving option is enabled.

***

### siteOptions

> `readonly` **siteOptions**: readonly `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>readonly object[]</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:43](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L43)

The site options value.

***

### sites

> `readonly` **sites**: readonly [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/"><code>readonly SiteMenuItem[]</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/GeneralTab.tsx:50](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/GeneralTab.tsx#L50)

The sites value.
