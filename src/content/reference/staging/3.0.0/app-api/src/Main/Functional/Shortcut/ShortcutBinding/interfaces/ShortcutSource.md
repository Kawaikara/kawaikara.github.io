---
title: "ShortcutSource"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Supplies live definitions and input routing without exposing feature managers."
displayPath: "Main/Functional/Shortcut/ShortcutBinding"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutSource.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Shortcut/ShortcutBinding.ts#L20)

Supplies live definitions and input routing without exposing feature managers.

## Methods

### getBindings()

> **getBindings**(): readonly [`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)[]

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Shortcut/ShortcutBinding.ts#L22)

Returns eligible definitions in local matching/global collision priority order.

#### Returns

readonly [`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)[]

### getOverrides()

> **getOverrides**(): `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Shortcut/ShortcutBinding.ts#L24)

Reads saved accelerator overrides; empty strings explicitly disable a binding.

#### Returns

`Readonly`\<`Record`\<`string`, `string`\>\>

***

### routeInput()?

> `optional` **routeInput**(`input`, `editing`): `boolean` \| `undefined`

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Shortcut/ShortcutBinding.ts#L29)

Optional pre-match routing. True consumes the event, false delegates to the renderer,
and undefined continues generic matching. Called only for non-composing key-down events.

#### Parameters

##### input

`Input`

##### editing

`boolean`

#### Returns

`boolean` \| `undefined`
