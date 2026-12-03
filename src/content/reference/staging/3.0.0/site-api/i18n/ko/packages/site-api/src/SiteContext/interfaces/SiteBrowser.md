---
title: "SiteBrowser"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Viewer와 popup의 브라우저 식별 정보를 일시적으로 적용하는 서비스입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteBrowser.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:146](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L146)

Viewer와 popup의 브라우저 식별 정보를 일시적으로 적용하는 서비스입니다.

## Methods

### useIdentity()

> **useIdentity**(`options`): [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

정의 위치: [packages/site-api/src/SiteContext.ts:148](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L148)

Viewer, popup, 범위에 맞는 요청에 식별 정보를 적용하고 복구용 Disposable을 반환합니다. 해제할 때까지 적용됩니다.

#### Parameters

##### options

[`SiteBrowserIdentityOptions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteBrowserIdentityOptions/)

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)
