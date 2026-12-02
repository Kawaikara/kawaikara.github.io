---
title: "DevelopmentConnectionAuthority"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Authenticated development transport callbacks supplied by application composition."
displayPath: "Main/Functional/ExternalApps/DevelopmentConnection"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/DevelopmentConnection/interfaces/DevelopmentConnectionAuthority.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L32)

Authenticated development transport callbacks supplied by application composition.

## Methods

### register()

> **register**(`appId`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L34)

Registers the operation.

#### Parameters

##### appId

`string`

#### Returns

`Promise`\<`boolean`\>

### registered()

> **registered**(`appId`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L36)

Performs the registered operation.

#### Parameters

##### appId

`string`

#### Returns

`Promise`\<`boolean`\>

***

### revoke()

> **revoke**(`appId`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L38)

Performs the revoke operation.

#### Parameters

##### appId

`string`

#### Returns

`Promise`\<`void`\>
