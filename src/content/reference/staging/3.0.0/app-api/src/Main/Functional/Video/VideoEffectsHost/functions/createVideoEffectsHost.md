---
title: "createVideoEffectsHost()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "App-owned execution boundary; descriptors and content policy remain Bundle-owned."
displayPath: "Main/Functional/Video/VideoEffectsHost"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Video/VideoEffectsHost/functions/createVideoEffectsHost.md"
symbolKind: "Function"
---
> **createVideoEffectsHost**(`contents`, `page`, `logger`): [`VideoEffectsAPI`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/VideoEffectsAPI/)

Defined in: [src/Main/Functional/Video/VideoEffectsHost.ts:51](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Video/VideoEffectsHost.ts#L51)

App-owned execution boundary; descriptors and content policy remain Bundle-owned.

## Parameters

### contents

`WebContents`

### page

[`SitePagePipeline`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SitePagePipeline/)

### logger

[`SiteLogger`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLogger/)

## Returns

[`VideoEffectsAPI`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/VideoEffectsAPI/)
