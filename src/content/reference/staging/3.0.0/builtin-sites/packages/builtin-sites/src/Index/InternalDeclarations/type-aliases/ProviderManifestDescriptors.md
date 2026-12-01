---
title: "ProviderManifestDescriptors"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "Defined in: ../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:178"
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "8d72d56"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/type-aliases/ProviderManifestDescriptors.md"
symbolKind: "Type Alias"
---
> **ProviderManifestDescriptors** = `Partial`\<`Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderMetadata/), `"id"` \| `"title"` \| `"description"` \| `"permissions"` \| `"menu"` \| `"shortcut"` \| `"pictureInPicture"` \| `"settings"`\>\> & `object`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:178](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L178)

Defines the provider manifest descriptors type.

## Type Declaration

### menu

> `readonly` **menu**: `NonNullable`\<[`ProviderDecoratorMetadata`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderDecoratorMetadata/)\[`"menu"`\]\>

The menu value.

### pictureInPicture?

> `readonly` `optional` **pictureInPicture?**: [`ProviderManifestPictureInPictureDescriptor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderManifestPictureInPictureDescriptor/)

Enables the shared PiP action; selectors and policies are code-owned.

### shortcut?

> `readonly` `optional` **shortcut?**: [`ProviderDecoratorMetadata`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderDecoratorMetadata/)\[`"shortcut"`\]

The shortcut value.
