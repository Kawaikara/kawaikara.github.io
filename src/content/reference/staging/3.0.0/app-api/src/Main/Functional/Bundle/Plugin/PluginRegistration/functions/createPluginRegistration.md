---
title: "createPluginRegistration()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Validates Plugin metadata against its manifest and resolves its registration scope."
displayPath: "Main/Functional/Bundle/Plugin/PluginRegistration"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Plugin/PluginRegistration/functions/createPluginRegistration.md"
symbolKind: "Function"
---
> **createPluginRegistration**(`bundleId`, `definition`, `scopedProviderId?`): [`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRegistration.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/PluginRegistration.ts#L19)

Validates Plugin metadata against its manifest and resolves its registration scope.

## Parameters

### bundleId

`string`

Owning Bundle identifier, used for ownership and diagnostics.

### definition

[`PluginDefinition`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginDefinition/)

Loaded Plugin constructor and its manifest.

### scopedProviderId?

`string`

Physical owner for a Provider-local Plugin; omit for Bundle-level Plugins.

## Returns

[`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)

A registration record retaining the constructor and effective metadata.

## Throws

When decorator metadata is missing, identifiers or API versions disagree,
activation settings are invalid, scope excludes the owner, or panel descriptors are invalid.

## Remarks

Does not construct or activate the Plugin. Permission checks against the
Bundle and composition with Provider settings belong to Bundle registration staging.
