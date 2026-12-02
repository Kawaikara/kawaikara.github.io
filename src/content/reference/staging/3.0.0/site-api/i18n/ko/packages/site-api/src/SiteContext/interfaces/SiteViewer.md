---
title: "SiteViewer"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Provider의 외부 페이지 또는 등록된 내부 view를 여는 호스트 서비스입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteViewer.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:152](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L152)

Provider의 외부 페이지 또는 등록된 내부 view를 여는 호스트 서비스입니다.

## Methods

### loadInternalView()

> **loadInternalView**(`viewId`): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/SiteContext.ts:164](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L164)

등록된 id로 앱 소유 내부 view를 엽니다. internal-view 권한이 필요합니다. 파일 경로나 임의의 원격 URL을 받는 기능이 아닙니다.

#### Parameters

##### viewId

`string`

#### Returns

`Promise`\<`void`\>

### loadURL()

> **loadURL**(`url`): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/SiteContext.ts:159](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L159)

호스트 탐색 서비스를 통해 Provider Viewer를 해당 URL로 이동합니다. navigation 권한이 필요합니다. 호스트 로딩 작업이 끝나면 resolve되며 탐색 실패는 호출자가 처리해야 합니다. 사이트 비동기 콘텐츠나 플레이어 준비까지 보장하지 않습니다.

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`void`\>
