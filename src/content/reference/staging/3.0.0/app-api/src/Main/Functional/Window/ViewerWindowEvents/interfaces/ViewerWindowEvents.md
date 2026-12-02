---
title: "ViewerWindowEvents"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "State transitions requested by the viewer's native lifecycle."
displayPath: "Main/Functional/Window/ViewerWindowEvents"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Window/ViewerWindowEvents/interfaces/ViewerWindowEvents.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L6)

State transitions requested by the viewer's native lifecycle.

## Methods

### closed()

> **closed**(): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L26)

Releases state owned by the closed viewer.

#### Returns

`void`

### focused()

> **focused**(): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L18)

Restores focus to the manager's active surface.

#### Returns

`void`

***

### fullScreenChanged()

> **fullScreenChanged**(`value`): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:14](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L14)

Publishes native fullscreen state to the active content.

#### Parameters

##### value

`boolean`

#### Returns

`void`

***

### layout()

> **layout**(): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L8)

Reconciles retained surface bounds.

#### Returns

`void`

***

### navigate()

> **navigate**(`direction`): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L20)

Routes native back/forward buttons without exposing native command strings.

#### Parameters

##### direction

`"back"` \| `"forward"`

#### Returns

`void`

***

### prepareClose()

> **prepareClose**(): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L24)

Prepares shutdown after native closing has been prevented.

#### Returns

`void`

***

### refreshStacking()

> **refreshStacking**(`force?`): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L10)

Reconciles stacking, forcing a refresh after the native move loop.

#### Parameters

##### force?

`boolean`

#### Returns

`void`

***

### shouldDeferClose()

> **shouldDeferClose**(): `boolean`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L22)

Returns whether asynchronous shutdown preparation must defer closing.

#### Returns

`boolean`

***

### topmostChanged()

> **topmostChanged**(`value`): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L12)

Records external topmost state changes.

#### Parameters

##### value

`boolean`

#### Returns

`void`

***

### visible()

> **visible**(`reason`): `void`

Defined in: [src/Main/Functional/Window/ViewerWindowEvents.ts:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/ViewerWindowEvents.ts#L16)

Refreshes the active compositor surface after becoming visible.

#### Parameters

##### reason

`string`

#### Returns

`void`
