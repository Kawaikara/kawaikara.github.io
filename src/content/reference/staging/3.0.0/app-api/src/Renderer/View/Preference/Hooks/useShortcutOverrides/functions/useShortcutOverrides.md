---
title: "useShortcutOverrides()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Hooks/useShortcutOverrides.ts:26"
displayPath: "Renderer/View/Preference/Hooks/useShortcutOverrides"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Hooks/useShortcutOverrides/functions/useShortcutOverrides.md"
symbolKind: "Function"
---
> **useShortcutOverrides**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Preference/Hooks/useShortcutOverrides.ts:26](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Hooks/useShortcutOverrides.ts#L26)

Coordinates shortcut overrides behavior for this View.

## Parameters

### \_\_namedParameters

[`ShortcutOverridesOptions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useShortcutOverrides/InternalDeclarations/type-aliases/ShortcutOverridesOptions/)

## Returns

### cancelShortcutOverwrite

> **cancelShortcutOverwrite**: () => `void`

Determines whether the cel shortcut overwrite condition applies.

#### Returns

`void`

### confirmShortcutOverwrite

> **confirmShortcutOverwrite**: () => `void`

Performs the confirm shortcut overwrite operation.

#### Returns

`void`

### conflictNames

> **conflictNames**: `string` \| `undefined`

### updateShortcut

> **updateShortcut**: (`item`, `accelerator`) => `void`

Updates the shortcut.

#### Parameters

##### item

[`ShortcutItem`](/api/staging/3.0.0/app/Renderer/View/Preference/Types/interfaces/ShortcutItem/)

##### accelerator

`string`

#### Returns

`void`
