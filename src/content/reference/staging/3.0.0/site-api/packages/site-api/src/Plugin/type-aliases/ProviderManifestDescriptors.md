---
title: "ProviderManifestDescriptors"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Defines the provider manifest descriptors type."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/type-aliases/ProviderManifestDescriptors.md"
symbolKind: "Type Alias"
---
> **ProviderManifestDescriptors** = `Partial`\<`Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderMetadata/), `"id"` \| `"title"` \| `"description"` \| `"permissions"` \| `"menu"` \| `"shortcut"` \| `"pictureInPicture"` \| `"settings"`\>\> & `object`

Defined in: [packages/site-api/src/Plugin.ts:247](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L247)

Defines the provider manifest descriptors type.

## Type Declaration

### menu

> `readonly` **menu**: `NonNullable`\<[`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderDecoratorMetadata/)\[`"menu"`\]\>

The menu value.

### pictureInPicture?

> `readonly` `optional` **pictureInPicture?**: [`ProviderManifestPictureInPictureDescriptor`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderManifestPictureInPictureDescriptor/)

Enables the shared PiP action; selectors and policies are code-owned.

### shortcut?

> `readonly` `optional` **shortcut?**: [`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderDecoratorMetadata/)\[`"shortcut"`\]

The shortcut value.
