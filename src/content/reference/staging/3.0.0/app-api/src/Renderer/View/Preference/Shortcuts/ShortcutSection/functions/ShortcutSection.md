---
title: "ShortcutSection()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Shortcuts/ShortcutSection.tsx:9"
displayPath: "Renderer/View/Preference/Shortcuts/ShortcutSection"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Shortcuts/ShortcutSection/functions/ShortcutSection.md"
symbolKind: "Function"
---
> **ShortcutSection**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Shortcuts/ShortcutSection.tsx:9](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Shortcuts/ShortcutSection.tsx#L9)

Performs the shortcut section operation.

## Parameters

### \_\_namedParameters

#### description?

`string`

The description value.

#### duplicateIds

`ReadonlySet`\<`string`\>

The duplicate IDs value.

#### items

readonly [`ShortcutItem`](/api/staging/3.0.0/app/Renderer/View/Preference/Types/interfaces/ShortcutItem/)[]

The items value.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### onChange

(`item`, `value`) => `void`

Callback used to handle on change.

#### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

The preferences value.

#### saving

`boolean`

Whether the saving option is enabled.

#### title

`string`

The title value.

## Returns

`Element`
