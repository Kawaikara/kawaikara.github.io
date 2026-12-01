---
title: "UpdateInstallLifecycle"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Update/UpdateInstallation.ts:2"
displayPath: "Main/Functional/Update/UpdateInstallation"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Update/UpdateInstallation/interfaces/UpdateInstallLifecycle.md"
symbolKind: "Interface"
---
Defines reversible work performed immediately before handing off to the installer.

## Methods

### prepare()

> **prepare**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Update/UpdateInstallation.ts:4](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Update/UpdateInstallation.ts#L4)

Saves pending data and releases native resources without disposing the application.

#### Returns

`Promise`\<`void`\>

### recover()

> **recover**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Update/UpdateInstallation.ts:6](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Update/UpdateInstallation.ts#L6)

Restores interactive resources if preparation or installer startup fails.

#### Returns

`Promise`\<`void`\>
