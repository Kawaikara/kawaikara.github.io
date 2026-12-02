---
title: "AppWindowSettings()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Startup-only app window controls above the independent PiP settings."
displayPath: "Renderer/View/Preference/AppWindowSettings"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Preference/AppWindowSettings/functions/AppWindowSettings.md"
symbolKind: "Function"
---
> **AppWindowSettings**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/AppWindowSettings.tsx:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/AppWindowSettings.tsx#L19)

Startup-only app window controls above the independent PiP settings.

## Parameters

### \_\_namedParameters

#### displays

readonly [`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]

Available monitors in native display order.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

Localized application labels.

#### onUpdate

(`patch`) => `void`

Updates the existing preference draft.

#### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

Current editable preferences.

#### saving

`boolean`

Prevent editing while applying preferences.

## Returns

`Element`
