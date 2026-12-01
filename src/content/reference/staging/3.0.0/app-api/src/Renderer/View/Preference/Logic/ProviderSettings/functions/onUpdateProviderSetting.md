---
title: "onUpdateProviderSetting()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Logic/ProviderSettings.ts:23"
displayPath: "Renderer/View/Preference/Logic/ProviderSettings"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Logic/ProviderSettings/functions/onUpdateProviderSetting.md"
symbolKind: "Function"
---
> **onUpdateProviderSetting**(`preferences`, `providerId`, `key`, `value`, `onUpdate`): `void`

Defined in: [src/Renderer/View/Preference/Logic/ProviderSettings.ts:23](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Logic/ProviderSettings.ts#L23)

Handles the update provider setting.

## Parameters

### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

### providerId

`string`

### key

`string`

### value

`string` \| `boolean` \| readonly [`ProviderSettingListItem`](/api/staging/3.0.0/app/Main/Functional/App/ProviderPreferences/InternalDeclarations/interfaces/ProviderSettingListItem/)[]

### onUpdate

(`patch`) => `void`

## Returns

`void`
