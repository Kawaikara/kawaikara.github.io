---
title: "ProviderManifestDescriptors"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defines the provider manifest descriptors type."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderManifestDescriptors.md"
symbolKind: "Type Alias"
---
> **ProviderManifestDescriptors** = `Partial`\<`Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/), `"id"` \| `"title"` \| `"description"` \| `"permissions"` \| `"menu"` \| `"shortcut"` \| `"pictureInPicture"` \| `"settings"`\>\> & `object`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:195](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L195)

Defines the provider manifest descriptors type.

## Type Declaration

### menu

> `readonly` **menu**: `NonNullable`\<[`ProviderDecoratorMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderDecoratorMetadata/)\[`"menu"`\]\>

The menu value.

### pictureInPicture?

> `readonly` `optional` **pictureInPicture?**: [`ProviderManifestPictureInPictureDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderManifestPictureInPictureDescriptor/)

Enables the shared PiP action; selectors and policies are code-owned.

### shortcut?

> `readonly` `optional` **shortcut?**: [`ProviderDecoratorMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderDecoratorMetadata/)\[`"shortcut"`\]

The shortcut value.
