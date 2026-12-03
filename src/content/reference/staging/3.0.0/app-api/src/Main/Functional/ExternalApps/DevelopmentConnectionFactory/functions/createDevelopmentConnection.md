---
title: "createDevelopmentConnection()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Creates the test-only transport and isolates its grants, binding state and icons."
displayPath: "Main/Functional/ExternalApps/DevelopmentConnectionFactory"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/DevelopmentConnectionFactory/functions/createDevelopmentConnection.md"
symbolKind: "Function"
---
> **createDevelopmentConnection**(`dataDirectory`): [`DevelopmentConnection`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/)

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnectionFactory.ts:12](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/DevelopmentConnectionFactory.ts#L12)

Creates the test-only transport and isolates its grants, binding state and icons.

## Parameters

### dataDirectory

`string`

Host profile directory; no installed connection state is reused.

## Returns

[`DevelopmentConnection`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/)

Unstarted development transport. The caller owns startup and disposal.

## Remarks

Imported only inside the external-app testing compile-time branch.
