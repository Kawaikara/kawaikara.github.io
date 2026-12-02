---
title: "validateProviderSettings()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Restores bounded Provider settings, discarding invalid values and empty providers."
displayPath: "Main/Functional/App/ProviderPreferences"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/App/ProviderPreferences/functions/validateProviderSettings.md"
symbolKind: "Function"
---
> **validateProviderSettings**(`value`): `Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, [`ProviderSettingValue`](/api/staging/3.0.0/app/Main/Functional/App/ProviderPreferences/InternalDeclarations/type-aliases/ProviderSettingValue/)\>\>\>\>

Defined in: [src/Main/Functional/App/ProviderPreferences.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/App/ProviderPreferences.ts#L12)

Restores bounded Provider settings, discarding invalid values and empty providers.

## Parameters

### value

`unknown`

## Returns

`Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, [`ProviderSettingValue`](/api/staging/3.0.0/app/Main/Functional/App/ProviderPreferences/InternalDeclarations/type-aliases/ProviderSettingValue/)\>\>\>\>
