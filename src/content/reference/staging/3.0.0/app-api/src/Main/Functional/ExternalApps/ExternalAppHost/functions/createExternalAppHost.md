---
title: "createExternalAppHost()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Builds a host facade bound to one registration generation and one Provider resource."
displayPath: "Main/Functional/ExternalApps/ExternalAppHost"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppHost/functions/createExternalAppHost.md"
symbolKind: "Function"
---
> **createExternalAppHost**(`descriptor`, `permissions`, `resource?`, `once?`): [`ExternalAppHost`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppHost/)

Defined in: [src/Main/Functional/ExternalApps/ExternalAppHost.ts:16](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppHost.ts#L16)

Builds a host facade bound to one registration generation and one Provider resource.

## Parameters

### descriptor

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

Approved adapter declaration, including exact resource origins.

### permissions

[`ExternalAppPermissions`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppPermissions/classes/ExternalAppPermissions/)

Live grant owner; revocation is checked on every operation.

### resource?

[`ExternalAppResource`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppResource/)

Main-selected URL/profile resource, never app-controlled parameters.

### once?

readonly `string`[] = `[]`

Explicit approval scoped to this invocation, excluded from durable grants.

## Returns

[`ExternalAppHost`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppHost/)

URL/cookie operations that reject absent, wrong-kind and out-of-scope grants.
