---
title: "VideoTab()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Tabs/VideoTab.tsx:15"
displayPath: "Renderer/View/Preference/Tabs/VideoTab"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Tabs/VideoTab/functions/VideoTab.md"
symbolKind: "Function"
---
> **VideoTab**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Tabs/VideoTab.tsx:15](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Tabs/VideoTab.tsx#L15)

Performs the video tab operation.

## Parameters

### \_\_namedParameters

#### canConfigureDefaultVideoApp?

`boolean`

Omitted by Main on platforms without the Windows default-app capability.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### onUpdate

(`patch`) => `void`

Callback used to handle on update.

#### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

The preferences value.

#### saving

`boolean`

Whether the saving option is enabled.

## Returns

`Element`
