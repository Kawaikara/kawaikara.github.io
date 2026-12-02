---
title: "Disposable"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Disposable"
description: "리스너·타이머 등 등록이 소유한 자원을 dispose()로 해제하는 계약입니다. 구현은 반복 해제에도 안전해야 합니다."
displayPath: "Disposable"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Disposable/interfaces/Disposable.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Disposable.ts:5](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L5)

리스너·타이머 등 등록이 소유한 자원을 dispose()로 해제하는 계약입니다. 구현은 반복 해제에도 안전해야 합니다.

## Extended by

- [`SiteExternalLoginFlow`](/api/staging/3.0.0/site-api/i18n/ko/ExternalLoginFlow/interfaces/SiteExternalLoginFlow/)

## Methods

### dispose()

> **dispose**(): `void`

정의 위치: [packages/site-api/src/Disposable.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L10)

등록이 소유한 자원을 해제합니다. 동기 해제 여부와 오류 전파 방식은 각 구현의 계약을 확인해야 합니다.

#### Returns

`void`
