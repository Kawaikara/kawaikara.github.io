---
title: "validateExternalAppManifests()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Validates static distribution sources without fetching them or granting app permissions."
displayPath: "Main/Functional/Bundle/Provider/ExternalAppDescriptors"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Provider/ExternalAppDescriptors/functions/validateExternalAppManifests.md"
symbolKind: "Function"
---
> **validateExternalAppManifests**(`metadata`): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ExternalAppDescriptors.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ExternalAppDescriptors.ts#L10)

Validates static distribution sources without fetching them or granting app permissions.

## Parameters

### metadata

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

Provider registration, including its declared external app identities.

## Returns

`void`

## Throws

Undeclared identities, malformed maps, credentials or non-public URL schemes.
