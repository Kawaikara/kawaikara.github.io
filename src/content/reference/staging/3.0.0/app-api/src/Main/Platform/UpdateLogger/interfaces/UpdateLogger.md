---
title: "UpdateLogger"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Logging surface for native update verification."
displayPath: "Main/Platform/UpdateLogger"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/UpdateLogger/interfaces/UpdateLogger.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Platform/UpdateLogger.ts:2](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/UpdateLogger.ts#L2)

Logging surface for native update verification.

## Methods

### info()

> **info**(`message`, `detail?`): `void`

Defined in: [src/Main/Platform/UpdateLogger.ts:4](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/UpdateLogger.ts#L4)

Records an accepted native verification fallback.

#### Parameters

##### message

`string`

##### detail?

`unknown`

#### Returns

`void`

### warn()

> **warn**(`message`, `detail?`): `void`

Defined in: [src/Main/Platform/UpdateLogger.ts:6](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/UpdateLogger.ts#L6)

Records failed native verification details.

#### Parameters

##### message

`string`

##### detail?

`unknown`

#### Returns

`void`
