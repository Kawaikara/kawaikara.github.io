---
title: "ExternalAppCallbackLogger"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Minimal scoped logger surface required by the callback receiver."
displayPath: "Main/Functional/ExternalApps/ExternalAppCallbackServer"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppCallbackServer/interfaces/ExternalAppCallbackLogger.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:23](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L23)

Minimal scoped logger surface required by the callback receiver.

## Methods

### error()

> **error**(...`values`): `void`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:25](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L25)

Records a failed operation.

#### Parameters

##### values

...`unknown`[]

#### Returns

`void`

### info()

> **info**(...`values`): `void`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L27)

Records normal lifecycle information.

#### Parameters

##### values

...`unknown`[]

#### Returns

`void`

***

### warn()

> **warn**(...`values`): `void`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:29](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L29)

Records rejected or delayed callback behavior.

#### Parameters

##### values

...`unknown`[]

#### Returns

`void`
