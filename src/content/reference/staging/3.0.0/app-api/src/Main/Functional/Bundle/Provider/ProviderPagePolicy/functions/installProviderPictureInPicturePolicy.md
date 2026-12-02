---
title: "installProviderPictureInPicturePolicy()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Registers the application-owned page PiP policy for a Provider activation."
displayPath: "Main/Functional/Bundle/Provider/ProviderPagePolicy"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderPagePolicy/functions/installProviderPictureInPicturePolicy.md"
symbolKind: "Function"
---
> **installProviderPictureInPicturePolicy**(`context`, `metadata`): [`ProviderPagePolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderPagePolicy/interfaces/ProviderPagePolicy/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts#L54)

Registers the application-owned page PiP policy for a Provider activation.

## Parameters

### context

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

Activation context containing the application page pipeline and logger.

### metadata

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

Effective Provider metadata describing page PiP suppression and selectors.

## Returns

[`ProviderPagePolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderPagePolicy/interfaces/ProviderPagePolicy/)

The optional registration disposable and a refresh operation to await after
Provider load. If suppression is unnecessary or no pipeline exists, refresh is a no-op.

## Remarks

Missing pipelines are logged rather than treated as installation failures.
The caller disposes any previous policy before installing this one and retains the
new disposable until retirement. Page registration and refresh failures propagate.
