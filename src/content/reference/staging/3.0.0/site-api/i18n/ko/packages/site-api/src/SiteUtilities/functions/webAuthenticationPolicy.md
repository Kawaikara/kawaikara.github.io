---
title: "webAuthenticationPolicy()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "웹 OAuth를 Provider Session을 공유하는 자식 창에서 처리합니다. 주 Viewer로 보내면 opener·callback 흐름이 끊길 수 있고, 시스템 브라우저로 보내면 결과를 받아야 할 Electron Session이 분리됩니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteUtilities/functions/webAuthenticationPolicy.md"
symbolKind: "Function"
---
> **webAuthenticationPolicy**(`url`, `fallback?`): [`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/)

정의 위치: [packages/site-api/src/SiteUtilities.ts:35](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteUtilities.ts#L35)

웹 OAuth를 Provider Session을 공유하는 자식 창에서 처리합니다. 주 Viewer로 보내면 opener·callback 흐름이 끊길 수 있고, 시스템 브라우저로 보내면 결과를 받아야 할 Electron Session이 분리됩니다.

## Parameters

### url

`string`

### fallback?

[`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/) = `'viewer'`

## Returns

[`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/)
