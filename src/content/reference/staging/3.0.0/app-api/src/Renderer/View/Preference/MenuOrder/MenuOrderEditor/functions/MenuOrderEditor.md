---
title: "MenuOrderEditor()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/MenuOrder/MenuOrderEditor.tsx:33"
displayPath: "Renderer/View/Preference/MenuOrder/MenuOrderEditor"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/MenuOrder/MenuOrderEditor/functions/MenuOrderEditor.md"
symbolKind: "Function"
---
> **MenuOrderEditor**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/MenuOrder/MenuOrderEditor.tsx:33](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/MenuOrder/MenuOrderEditor.tsx#L33)

Performs the menu order editor operation.

## Parameters

### \_\_namedParameters

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### onClose

() => `void`

Callback used to handle on close.

#### onUpdate

(`patch`) => `void`

Callback used to handle on update.

#### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

The preferences value.

#### sites

readonly [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]

The sites value.

## Returns

`Element`
