---
title: "AdvancedTab()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Tabs/AdvancedTab.tsx:18"
displayPath: "Renderer/View/Preference/Tabs/AdvancedTab"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Tabs/AdvancedTab/functions/AdvancedTab.md"
symbolKind: "Function"
---
> **AdvancedTab**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Tabs/AdvancedTab.tsx:18](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Tabs/AdvancedTab.tsx#L18)

Renders advanced application behavior preferences.

## Parameters

### \_\_namedParameters

#### dataLocation?

[`ApplicationDataLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationDataLocation/)

Windows-only capability returned by Main.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

Localized application messages.

#### onSavePreferences?

() => `Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`\>

Saves ordinary preferences before changing the next-launch data root.

#### onUpdate

(`patch`) => `void`

Updates the preference draft.

#### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

Current preference draft.

#### saving

`boolean`

Whether preferences are being saved.

## Returns

`Element`
