---
title: "postInitializeApplication()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Load the first UI/site and start services that depend on initialized managers."
displayPath: "Main/Functional/App/ApplicationPostInitialization"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/App/ApplicationPostInitialization/functions/postInitializeApplication.md"
symbolKind: "Function"
---
> **postInitializeApplication**(`application`, `lifecycle`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/App/ApplicationPostInitialization.ts:42](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/App/ApplicationPostInitialization.ts#L42)

Load the first UI/site and start services that depend on initialized managers.

## Parameters

### application

[`InitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationInitialization/interfaces/InitializedApplication/)

### lifecycle

[`ApplicationLifecycleManager`](/api/staging/3.0.0/app/Main/Manager/ApplicationLifecycleManager/classes/ApplicationLifecycleManager/)

## Returns

`Promise`\<`void`\>
