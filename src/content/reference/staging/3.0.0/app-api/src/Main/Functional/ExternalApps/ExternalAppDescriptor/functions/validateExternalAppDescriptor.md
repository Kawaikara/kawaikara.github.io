---
title: "validateExternalAppDescriptor()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Validates and snapshots app declarations before displaying or persisting their authority."
displayPath: "Main/Functional/ExternalApps/ExternalAppDescriptor"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppDescriptor/functions/validateExternalAppDescriptor.md"
symbolKind: "Function"
---
> **validateExternalAppDescriptor**(`value`): [`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

Defined in: [src/Main/Functional/ExternalApps/ExternalAppDescriptor.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppDescriptor.ts#L15)

Validates and snapshots app declarations before displaying or persisting their authority.

## Parameters

### value

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

App-owned data descriptor; executable adapter code is not loaded here.

## Returns

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

A detached declaration with unique bounded identities and exact HTTPS scopes.

## Throws

Unsupported schema/host operations, wildcard origins and undeclared action requirements.
