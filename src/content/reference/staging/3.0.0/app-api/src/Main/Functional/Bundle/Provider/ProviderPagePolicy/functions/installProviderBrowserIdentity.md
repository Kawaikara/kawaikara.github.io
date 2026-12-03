---
title: "installProviderBrowserIdentity()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Installs a Provider's declared browser identity into its scoped browser capability."
displayPath: "Main/Functional/Bundle/Provider/ProviderPagePolicy"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderPagePolicy/functions/installProviderBrowserIdentity.md"
symbolKind: "Function"
---
> **installProviderBrowserIdentity**(`context`, `metadata`): [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/) \| `undefined`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts#L21)

Installs a Provider's declared browser identity into its scoped browser capability.

## Parameters

### context

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

Current activation context with its permission-scoped browser capability.

### metadata

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

Effective Provider metadata containing the optional browserIdentity declaration.

## Returns

[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/) \| `undefined`

A disposable registration, or undefined when no identity is declared.

## Throws

When identity is declared without a browser capability, or identity installation fails.

## Remarks

The activation owner must retain and dispose the result on retirement.
This helper neither extends permissions nor owns the Provider lifecycle.
