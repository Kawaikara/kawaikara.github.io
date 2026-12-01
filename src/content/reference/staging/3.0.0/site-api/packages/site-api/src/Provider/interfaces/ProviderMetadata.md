---
title: "ProviderMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Defined in: packages/site-api/src/Provider.ts:249"
displayPath: "Provider"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderMetadata.md"
symbolKind: "Interface"
---
Describes the provider metadata contract.

## Properties

### address?

> `readonly` `optional` **address?**: [`SiteAddressDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteAddressDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/SiteAddressDescriptor/"><code>SiteAddressDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:279](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L279)

The address value.

### browserIdentity?

> `readonly` `optional` **browserIdentity?**: [`SiteBrowserIdentityOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowserIdentityOptions/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowserIdentityOptions/"><code>SiteBrowserIdentityOptions</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:281](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L281)

Browser identity applied by the app before Provider.load().

***

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:263](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L263)

The description value.

***

### externalAppManifests?

> `readonly` `optional` **externalAppManifests?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:253](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L253)

Public distribution manifests keyed by a declared external app ID; data only, never executable adapters.

***

### externalApps?

> `readonly` `optional` **externalApps?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:251](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L251)

External app identities this Provider may discover and invoke.

***

### fileDrop?

> `readonly` `optional` **fileDrop?**: [`ProviderFileDropDescriptor`](/api/staging/3.0.0/site-api/DragDrop/interfaces/ProviderFileDropDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/DragDrop/interfaces/ProviderFileDropDescriptor/"><code>ProviderFileDropDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:257](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L257)

Manifest-owned OS file-drop registration, available before activation.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:259](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L259)

The ID value.

***

### isolation?

> `readonly` `optional` **isolation?**: [`SiteIsolationDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteIsolationDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/SiteIsolationDescriptor/"><code>SiteIsolationDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:275](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L275)

Whether the isolation option is enabled.

***

### locale?

> `readonly` `optional` **locale?**: [`SiteLocaleDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteLocaleDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/SiteLocaleDescriptor/"><code>SiteLocaleDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:273](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L273)

The locale value.

***

### menu

> `readonly` **menu**: [`SiteMenuDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteMenuDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/SiteMenuDescriptor/"><code>SiteMenuDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:265](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L265)

The menu value.

***

### permissions?

> `readonly` `optional` **permissions?**: readonly [`SitePermission`](/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:283](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L283)

The permissions value.

***

### pictureInPicture?

> `readonly` `optional` **pictureInPicture?**: [`SitePictureInPictureDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SitePictureInPictureDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/SitePictureInPictureDescriptor/"><code>SitePictureInPictureDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:277](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L277)

The picture in picture value.

***

### settings?

> `readonly` `optional` **settings?**: [`ProviderSettingsDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSettingsDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSettingsDescriptor/"><code>ProviderSettingsDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:269](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L269)

The settings value.

***

### shortcut?

> `readonly` `optional` **shortcut?**: [`SiteShortcutDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteShortcutDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/SiteShortcutDescriptor/"><code>SiteShortcutDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:267](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L267)

The shortcut value.

***

### shortFormVideo?

> `readonly` `optional` **shortFormVideo?**: [`ShortFormVideoDescriptor`](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoDescriptor/"><code>ShortFormVideoDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:271](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L271)

The short form video value.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:261](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L261)

The title value.

***

### webExtension?

> `readonly` `optional` **webExtension?**: [`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/"><code>WebExtensionDescriptor</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:255](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L255)

Manifest-owned browser descriptors, separate from in-app script injection.
