---
title: "SiteBrowser"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site browser contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteBrowser.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:146](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L146)

Describes the site browser contract.

## Methods

### useIdentity()

> **useIdentity**(`options`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/SiteContext.ts:148](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L148)

Applies the identity to the viewer, popups, and matching requests until disposed.

#### Parameters

##### options

[`SiteBrowserIdentityOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowserIdentityOptions/)

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
