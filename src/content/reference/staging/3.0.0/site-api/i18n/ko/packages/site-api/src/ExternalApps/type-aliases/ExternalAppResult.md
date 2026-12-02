---
title: "ExternalAppResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "accepted는 앱에 전달했다는 의미이며 백그라운드 작업 완료를 뜻하지 않습니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/ExternalApps/type-aliases/ExternalAppResult.md"
symbolKind: "Type Alias"
---
> **ExternalAppResult** = \{ `accepted`: `true`; `requestId?`: `string`; `value?`: `unknown`; \} \| \{ `accepted`: `false`; `code`: `string`; `recoverable`: `boolean`; \}

정의 위치: [packages/site-api/src/ExternalApps.ts:64](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L64)

accepted는 앱에 전달했다는 의미이며 백그라운드 작업 완료를 뜻하지 않습니다.

## Union Members

### Type Literal

\{ `accepted`: `true`; `requestId?`: `string`; `value?`: `unknown`; \}

#### accepted

> `readonly` **accepted**: `true`

transport가 전달 요청을 수락했습니다.

#### requestId?

> `readonly` `optional` **requestId?**: `string`

transport가 지원할 때 제공하는 요청 추적 식별자입니다.

#### value?

> `readonly` `optional` **value?**: `unknown`

선택적인 함수 결과입니다. 결과 schema는 adapter가 정의합니다.

### Type Literal

\{ `accepted`: `false`; `code`: `string`; `recoverable`: `boolean`; \}

#### accepted

> `readonly` **accepted**: `false`

전달 요청이 수락되지 않았습니다.

#### code

> `readonly` **code**: `string`

adapter별 실패 코드 또는 unavailable/permission-denied/unsupported-action입니다.

#### recoverable

> `readonly` **recoverable**: `boolean`

사용자 조치나 앱 복구 후 재시도할 수 있는 실패인지 나타냅니다.
