---
title: "ProviderDecoratorMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "Code-owned Provider descriptors. Keep installation/discovery metadata in the manifest; settings and site-specific runtime policy belong here, with translated copy imported from the Provider's locale resource."
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/type-aliases/ProviderDecoratorMetadata.md"
symbolKind: "Type Alias"
---
> **ProviderDecoratorMetadata** = `Partial`\<`Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderMetadata/), `"id"` \| `"title"` \| `"description"` \| `"permissions"` \| `"menu"` \| `"shortcut"` \| `"settings"` \| `"fileDrop"` \| `"webExtension"` \| `"externalApps"` \| `"externalAppManifests"`\>\> & `object`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:238](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L238)

Code-owned Provider descriptors. Keep installation/discovery metadata in
the manifest; settings and site-specific runtime policy belong here, with
translated copy imported from the Provider's locale resource.

## Type Declaration

### menu?

> `readonly` `optional` **menu?**: `Omit`\<[`SiteMenuDescriptor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteMenuDescriptor/), `"panels"`\> & `object`

The menu value.

#### Type Declaration

##### panels?

> `readonly` `optional` **panels?**: readonly `Omit`\<[`PluginViewPanelDescriptor`](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/PluginViewPanelDescriptor/), `"title"`\> & `object`[]

The panels value.

### settings?

> `readonly` `optional` **settings?**: `object`

The settings value.

#### settings.categories

> `readonly` **categories**: readonly `Omit`\<[`ProviderSettingCategoryDescriptor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderSettingCategoryDescriptor/), `"title"` \| `"settings"`\> & `object`[]

The categories value.

### shortcut?

> `readonly` `optional` **shortcut?**: `Omit`\<[`SiteShortcutDescriptor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteShortcutDescriptor/), `"actions"`\> & `object`

The shortcut value.

#### Type Declaration

##### actions?

> `readonly` `optional` **actions?**: readonly `Omit`\<[`SiteActionShortcutDescriptor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteActionShortcutDescriptor/), `"title"`\> & `object`[]

The actions value.
