---
title: "WindowInputBindings"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Supplies state and actions without exposing ViewerRuntime to the adapter."
displayPath: "Main/Functional/Window/WindowInput"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Window/WindowInput/interfaces/WindowInputBindings.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/WindowInput.ts:138](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L138)

Supplies state and actions without exposing ViewerRuntime to the adapter.

## Methods

### dispatch()

> **dispatch**(`action`): `void`

Defined in: [src/Main/Functional/Window/WindowInput.ts:142](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L142)

Applies an interpreted window action.

#### Parameters

##### action

[`WindowInputAction`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputAction/)

#### Returns

`void`

### getState()

> **getState**(): [`WindowInputState`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/interfaces/WindowInputState/)

Defined in: [src/Main/Functional/Window/WindowInput.ts:140](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L140)

Reads state for each event, including editor focus changes.

#### Returns

[`WindowInputState`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/interfaces/WindowInputState/)

***

### shortcut()

> **shortcut**(`input`, `editing`): `boolean`

Defined in: [src/Main/Functional/Window/WindowInput.ts:144](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L144)

Delegates configurable keys to ShortcutManager's existing handler.

#### Parameters

##### input

`Input`

##### editing

`boolean`

#### Returns

`boolean`
