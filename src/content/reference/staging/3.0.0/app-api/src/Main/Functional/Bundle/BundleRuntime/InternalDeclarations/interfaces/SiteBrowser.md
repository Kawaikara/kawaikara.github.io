---
title: "SiteBrowser"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the site browser contract."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteBrowser.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:130](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L130)

Describes the site browser contract.

## Methods

### useIdentity()

> **useIdentity**(`options`): [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:132](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L132)

Applies the identity to the viewer, popups, and matching requests until disposed.

#### Parameters

##### options

[`SiteBrowserIdentityOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteBrowserIdentityOptions/)

#### Returns

[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)
