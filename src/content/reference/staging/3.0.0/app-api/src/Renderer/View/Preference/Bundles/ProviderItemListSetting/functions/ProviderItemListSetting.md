---
title: "ProviderItemListSetting()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Bundles/ProviderItemListSetting.tsx:8"
displayPath: "Renderer/View/Preference/Bundles/ProviderItemListSetting"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Bundles/ProviderItemListSetting/functions/ProviderItemListSetting.md"
symbolKind: "Function"
---
> **ProviderItemListSetting**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Bundles/ProviderItemListSetting.tsx:8](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Bundles/ProviderItemListSetting.tsx#L8)

Performs the provider item list setting operation.

## Parameters

### \_\_namedParameters

#### description?

`string`

The description value.

#### disabled

`boolean`

Whether the disabled option is enabled.

#### emptyText

`string`

The empty text value.

#### items

readonly [`ProviderSettingListItem`](/api/staging/3.0.0/app/Main/Functional/App/ProviderPreferences/InternalDeclarations/interfaces/ProviderSettingListItem/)[]

The items value.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### onChange

(`items`) => `void`

Callback used to handle on change.

#### theme

[`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)

The theme value.

#### title

`string`

The title value.

## Returns

`Element`
