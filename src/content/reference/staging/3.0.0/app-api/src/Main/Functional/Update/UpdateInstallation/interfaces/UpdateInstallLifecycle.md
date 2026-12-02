---
title: "UpdateInstallLifecycle"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defines reversible work performed immediately before handing off to the installer."
displayPath: "Main/Functional/Update/UpdateInstallation"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Update/UpdateInstallation/interfaces/UpdateInstallLifecycle.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Update/UpdateInstallation.ts:2](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Update/UpdateInstallation.ts#L2)

Defines reversible work performed immediately before handing off to the installer.

## Methods

### prepare()

> **prepare**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Update/UpdateInstallation.ts:4](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Update/UpdateInstallation.ts#L4)

Saves pending data and releases native resources without disposing the application.

#### Returns

`Promise`\<`void`\>

### recover()

> **recover**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Update/UpdateInstallation.ts:6](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Update/UpdateInstallation.ts#L6)

Restores interactive resources if preparation or installer startup fails.

#### Returns

`Promise`\<`void`\>
