---
title: "ProviderDecoratorMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Code-owned Provider descriptors. Keep installation/discovery metadata in the manifest; settings and site-specific runtime policy belong here, with translated copy imported from the Provider's locale resource."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderDecoratorMetadata.md"
symbolKind: "Type Alias"
---
> **ProviderDecoratorMetadata** = `Partial`\<`Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/), `"id"` \| `"title"` \| `"description"` \| `"permissions"` \| `"menu"` \| `"shortcut"` \| `"settings"` \| `"fileDrop"` \| `"webExtension"` \| `"externalApps"` \| `"externalAppManifests"`\>\> & `object`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:238](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L238)

Code-owned Provider descriptors. Keep installation/discovery metadata in
the manifest; settings and site-specific runtime policy belong here, with
translated copy imported from the Provider's locale resource.

## Type Declaration

### menu?

> `readonly` `optional` **menu?**: `Omit`\<[`SiteMenuDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteMenuDescriptor/), `"panels"`\> & `object`

The menu value.

#### Type Declaration

##### panels?

> `readonly` `optional` **panels?**: readonly `Omit`\<[`PluginViewPanelDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginViewPanelDescriptor/), `"title"`\> & `object`[]

The panels value.

### settings?

> `readonly` `optional` **settings?**: `object`

The settings value.

#### settings.categories

> `readonly` **categories**: readonly `Omit`\<[`ProviderSettingCategoryDescriptor`](/api/staging/3.0.0/app/Common/IPC/InternalDeclarations/interfaces/ProviderSettingCategoryDescriptor/), `"title"` \| `"settings"`\> & `object`[]

The categories value.

### shortcut?

> `readonly` `optional` **shortcut?**: `Omit`\<[`SiteShortcutDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteShortcutDescriptor/), `"actions"`\> & `object`

The shortcut value.

#### Type Declaration

##### actions?

> `readonly` `optional` **actions?**: readonly `Omit`\<[`SiteActionShortcutDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteActionShortcutDescriptor/), `"title"`\> & `object`[]

The actions value.
