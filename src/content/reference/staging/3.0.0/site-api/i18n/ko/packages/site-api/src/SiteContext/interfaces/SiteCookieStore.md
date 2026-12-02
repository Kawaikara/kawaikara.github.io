---
title: "SiteCookieStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Provider가 선언한 권한 범위에서 쿠키 메타데이터를 조회하거나 쿠키를 지우는 서비스입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteCookieStore.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:112](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L112)

Provider가 선언한 권한 범위에서 쿠키 메타데이터를 조회하거나 쿠키를 지우는 서비스입니다.

## Methods

### clear()

> **clear**(`options`): `Promise`\<`number`\>

정의 위치: [packages/site-api/src/SiteContext.ts:120](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L120)

지정한 도메인 범위에서 쿠키를 제거하고 제거 개수를 반환합니다. names로 이름을 제한할 수 있고 생략하면 범위 내 모두 대상입니다. localStorage나 다른 사이트 데이터는 지우지 않습니다.

#### Parameters

##### options

[`SiteCookieClearOptions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieClearOptions/)

#### Returns

`Promise`\<`number`\>

### list()

> **list**(`options`): `Promise`\<readonly [`SiteCookieMetadata`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieMetadata/)[]\>

정의 위치: [packages/site-api/src/SiteContext.ts:114](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L114)

쿠키 이름과 도메인 목록만 반환합니다. 쿠키 값은 노출하지 않습니다.

#### Parameters

##### options

[`SiteCookieQuery`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieQuery/)

#### Returns

`Promise`\<readonly [`SiteCookieMetadata`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieMetadata/)[]\>
