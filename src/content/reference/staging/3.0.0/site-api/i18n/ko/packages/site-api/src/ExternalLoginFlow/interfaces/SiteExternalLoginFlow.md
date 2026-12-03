---
title: "SiteExternalLoginFlow"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalLoginFlow"
description: "로그인 action 처리와 페이지 버튼 연결 갱신·해제를 묶은 flow입니다."
displayPath: "ExternalLoginFlow"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalLoginFlow/interfaces/SiteExternalLoginFlow.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalLoginFlow.ts#L20)

로그인 action 처리와 페이지 버튼 연결 갱신·해제를 묶은 flow입니다.

## Extends

- [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

## Methods

### dispose()

> **dispose**(): `void`

정의 위치: [packages/site-api/src/Disposable.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Disposable.ts#L10)

등록이 소유한 자원을 해제합니다. 동기 해제 여부와 오류 전파 방식은 각 구현의 계약을 확인해야 합니다.

#### Returns

`void`

#### Inherited from

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/#dispose)

### handleAction()

> **handleAction**(`action`): `Promise`\<`boolean`\>

정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalLoginFlow.ts#L27)

관련 없는 action이면 false를 반환합니다. 설정된 로그인 action이면 외부 로그인을 시작하고 이후 페이지 연결을 갱신합니다. 로그인 진행 중 반복 입력은 새 브라우저를 열지 않고 처리된 것으로 봅니다. 로그인 실패는 전파하며 진행 중 표시를 항상 해제합니다.

#### Parameters

##### action

`string`

#### Returns

`Promise`\<`boolean`\>

***

### refresh()

> **refresh**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:33](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalLoginFlow.ts#L33)

등록된 로그인 버튼 연결을 현재 문서에 다시 적용합니다. 해제 후에는 호출하지 마세요. 오류 처리는 page pipeline의 refresh 규칙을 따릅니다.

#### Returns

`Promise`\<`void`\>
