---
title: "AppDataLocationControl()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Edits a next-launch path only; Main owns validation, folder selection and confirmation."
displayPath: "Renderer/View/Preference/Tabs/AppDataLocationControl"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Preference/Tabs/AppDataLocationControl/functions/AppDataLocationControl.md"
symbolKind: "Function"
---
> **AppDataLocationControl**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Tabs/AppDataLocationControl.tsx:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/Tabs/AppDataLocationControl.tsx#L11)

Edits a next-launch path only; Main owns validation, folder selection and confirmation.

## Parameters

### \_\_namedParameters

#### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

Draft locale used by native dialogs.

#### location

[`ApplicationDataLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationDataLocation/)

Omitted by Main on macOS.

#### messages

\{ \}

Main-resolved copy.

#### onSavePreferences

() => `Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`\>

Flush pending ordinary settings before a confirmed restart.

#### saving

`boolean`

Other preference work is active.

## Returns

`Element`
