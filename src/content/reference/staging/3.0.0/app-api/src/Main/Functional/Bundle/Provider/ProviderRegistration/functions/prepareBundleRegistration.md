---
title: "prepareBundleRegistration()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Validates a complete Bundle and prepares its registry changes without committing them."
displayPath: "Main/Functional/Bundle/Provider/ProviderRegistration"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderRegistration/functions/prepareBundleRegistration.md"
symbolKind: "Function"
---
> **prepareBundleRegistration**(`bundle`, `registry`): [`PreparedBundleRegistration`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderRegistration/interfaces/PreparedBundleRegistration/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:56](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L56)

Validates a complete Bundle and prepares its registry changes without committing them.

## Parameters

### bundle

[`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)

Loaded Bundle definition, including Provider/Plugin manifests and constructors.

### registry

[`ProviderRegistrationRegistry`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderRegistration/interfaces/ProviderRegistrationRegistry/)

Read-only view of currently committed identifiers, metadata and profiles.

## Returns

[`PreparedBundleRegistration`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderRegistration/interfaces/PreparedBundleRegistration/)

Validated new registrations plus effective metadata for all Providers affected
by incoming Plugin settings. The caller must commit the returned records together.

## Throws

When identifiers conflict, manifest/decorator contracts disagree, permissions
or profile references are invalid, or composed descriptors fail validation.

## Remarks

Does not read files, instantiate Providers/Plugins, mutate registry maps or
notify subscribers. Validation failure leaves existing registrations unchanged.
Call synchronously immediately before commit so the registry cannot change between
validation and insertion.
