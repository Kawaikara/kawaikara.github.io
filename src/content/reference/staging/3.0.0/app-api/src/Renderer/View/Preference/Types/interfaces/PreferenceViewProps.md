---
title: "PreferenceViewProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the preference view props contract."
displayPath: "Renderer/View/Preference/Types"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/Preference/Types/interfaces/PreferenceViewProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Preference/Types.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L10)

Describes the preference view props contract.

## Properties

### initialLocale

> `readonly` **initialLocale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:12](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L12)

The initial resolved locale value.

### initialLogViewerMessages

> `readonly` **initialLogViewerMessages**: [`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/"><code>LogViewerMessages</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:16](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L16)

The initial log viewer messages value.

***

### initialMessages

> `readonly` **initialMessages**: [`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/"><code>AppMessages</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:14](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L14)

The initial messages value.

***

### onBack

> `readonly` **onBack**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L20)

Callback used to handle on back.

#### Returns

`void`

***

### onBackHandlerChange?

> `readonly` `optional` **onBackHandlerChange?**: (`handler`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(handler) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:22](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L22)

Callback used to handle on back handler change.

#### Parameters

##### handler

(() => `void`) \| `undefined`

#### Returns

`void`

***

### onMessagesChange?

> `readonly` `optional` **onMessagesChange?**: (`messages`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(messages) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L24)

Callback used to handle on messages change.

#### Parameters

##### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

#### Returns

`void`

***

### onPreferencesChange?

> `readonly` `optional` **onPreferencesChange?**: (`preferences`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(preferences) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L26)

Callback used to handle on preferences change.

#### Parameters

##### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

#### Returns

`void`

***

### onThemePreview?

> `readonly` `optional` **onThemePreview?**: (`theme`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(theme) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L28)

Callback used to handle on theme preview.

#### Parameters

##### theme

[`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)

#### Returns

`void`

***

### sites

> `readonly` **sites**: readonly [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/"><code>readonly SiteMenuItem[]</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:18](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Types.ts#L18)

The sites value.
