---
title: "ProviderDecoratorMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Code-owned Provider descriptors. Keep installation/discovery metadata in the manifest; settings and site-specific runtime policy belong here, with translated copy imported from the Provider's locale resource."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/type-aliases/ProviderDecoratorMetadata.md"
symbolKind: "Type Alias"
---
> **ProviderDecoratorMetadata** = `Partial`\<`Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderMetadata/), `"id"` \| `"title"` \| `"description"` \| `"permissions"` \| `"menu"` \| `"shortcut"` \| `"settings"` \| `"fileDrop"` \| `"webExtension"` \| `"externalApps"` \| `"externalAppManifests"`\>\> & `object`

Defined in: [packages/site-api/src/Provider.ts:294](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L294)

Code-owned Provider descriptors. Keep installation/discovery metadata in
the manifest; settings and site-specific runtime policy belong here, with
translated copy imported from the Provider's locale resource.

## Type Declaration

### menu?

> `readonly` `optional` **menu?**: `Omit`\<[`SiteMenuDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteMenuDescriptor/), `"panels"`\> & `object`

The menu value.

#### Type Declaration

##### panels?

> `readonly` `optional` **panels?**: readonly `Omit`\<[`PluginViewPanelDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/PluginViewPanelDescriptor/), `"title"`\> & `object`[]

The panels value.

### settings?

> `readonly` `optional` **settings?**: `object`

The settings value.

#### settings.categories

> `readonly` **categories**: readonly `Omit`\<[`ProviderSettingCategoryDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSettingCategoryDescriptor/), `"title"` \| `"settings"`\> & `object`[]

The categories value.

### shortcut?

> `readonly` `optional` **shortcut?**: `Omit`\<[`SiteShortcutDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteShortcutDescriptor/), `"actions"`\> & `object`

The shortcut value.

#### Type Declaration

##### actions?

> `readonly` `optional` **actions?**: readonly `Omit`\<[`SiteActionShortcutDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteActionShortcutDescriptor/), `"title"`\> & `object`[]

The actions value.
