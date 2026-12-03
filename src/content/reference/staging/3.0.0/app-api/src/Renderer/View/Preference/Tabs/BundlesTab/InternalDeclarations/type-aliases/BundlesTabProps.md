---
title: "BundlesTabProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Inputs shared by the BundlesTab composition and its local sections."
displayPath: "Renderer/View/Preference/Tabs/BundlesTab/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/Preference/Tabs/BundlesTab/InternalDeclarations/type-aliases/BundlesTabProps.md"
symbolKind: "Type Alias"
---
> **BundlesTabProps** = `object`

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:27](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L27)

Inputs shared by the BundlesTab composition and its local sections.

## Properties

### actionBundleId?

> `readonly` `optional` **actionBundleId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:29](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L29)

The action bundle ID value.

### activationToken

> `readonly` **activationToken**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:31](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L31)

The activation token value.

***

### bundles

> `readonly` **bundles**: readonly [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/"><code>readonly BundleInfo[]</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:33](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L33)

The bundles value.

***

### installing

> `readonly` **installing**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:35](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L35)

Whether the installing option is enabled.

***

### messages

> `readonly` **messages**: [`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/"><code>AppMessages</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:37](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L37)

The messages value.

***

### notice?

> `readonly` `optional` **notice?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:39](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L39)

The notice value.

***

### onInstall

> `readonly` **onInstall**: () => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:47](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L47)

Callback used to handle on install.

#### Returns

`void` \| `Promise`\<`void`\>

***

### onRemoveBundle

> `readonly` **onRemoveBundle**: (`bundle`) => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(bundle) =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:49](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L49)

Callback used to handle on remove bundle.

#### Parameters

##### bundle

[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

#### Returns

`void` \| `Promise`\<`void`\>

***

### onUpdate

> `readonly` **onUpdate**: (`patch`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(patch) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:53](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L53)

Callback used to handle on update.

#### Parameters

##### patch

[`PreferencePatch`](/api/staging/3.0.0/app/Common/IPC/type-aliases/PreferencePatch/)

#### Returns

`void`

***

### onUpdateBundle

> `readonly` **onUpdateBundle**: (`bundle`) => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(bundle) =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:51](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L51)

Callback used to handle on update bundle.

#### Parameters

##### bundle

[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

#### Returns

`void` \| `Promise`\<`void`\>

***

### preferences

> `readonly` **preferences**: [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/"><code>PreferenceState</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:41](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L41)

The preferences value.

***

### runtimeBundles

> `readonly` **runtimeBundles**: readonly [`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/"><code>readonly BundleRuntimeInfo[]</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:43](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L43)

The runtime bundles value.

***

### saving

> `readonly` **saving**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Preference/Tabs/BundlesTab.tsx:45](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Preference/Tabs/BundlesTab.tsx#L45)

Whether the saving option is enabled.
