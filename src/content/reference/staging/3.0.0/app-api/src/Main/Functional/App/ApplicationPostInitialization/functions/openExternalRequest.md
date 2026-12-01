---
title: "openExternalRequest()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/App/ApplicationPostInitialization.ts:9"
displayPath: "Main/Functional/App/ApplicationPostInitialization"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/App/ApplicationPostInitialization/functions/openExternalRequest.md"
symbolKind: "Function"
---
> **openExternalRequest**(`application`, `request`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/App/ApplicationPostInitialization.ts:9](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/App/ApplicationPostInitialization.ts#L9)

Routes OS requests through the same retained video surface used by the library.

## Parameters

### application

[`InitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationInitialization/interfaces/InitializedApplication/)

### request

[`ExternalOpenRequest`](/api/staging/3.0.0/app/Main/Functional/External/ExternalOpen/interfaces/ExternalOpenRequest/)

## Returns

`Promise`\<`boolean`\>
