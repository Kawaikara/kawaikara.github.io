---
title: "SitePagePipeline"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "앱 소유 페이지 실행 pipeline입니다. 문서 생명주기별 실행, frame 순회, 실패 격리, 진단과 정리를 한곳에서 처리합니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SitePagePipeline.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:194](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L194)

앱 소유 페이지 실행 pipeline입니다. 문서 생명주기별 실행, frame 순회, 실패 격리, 진단과 정리를 한곳에서 처리합니다.

## Methods

### dispose()

> **dispose**(): `void`

정의 위치: [packages/site-api/src/SiteContext.ts:243](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L243)

**`Internal`**

pipeline 전체의 생명주기는 Kawaikara가 소유합니다.

#### Returns

`void`

### execute()

> **execute**\<`T`\>(`id`, `source`, `signal?`, `userGesture?`): `Promise`\<`T`\>

정의 위치: [packages/site-api/src/SiteContext.ts:215](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L215)

현재 주 문서에서 JavaScript 문자열을 한 번 실행하고 결과를 반환합니다. 실행 실패, 비활성 view, 실행 전 취소는 로그 후 다시 던집니다. T는 컴파일 시 기대 타입이며 런타임 검증이 아닙니다. 취소 신호로 이미 페이지에서 실행 중인 코드를 중단할 수는 없습니다.

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### id

`string`

##### source

`string`

##### signal?

`AbortSignal`

##### userGesture?

`boolean`

재생처럼 사용자가 직접 요청한 작업에만 사용자 활성화 상태를 유지합니다.

#### Returns

`Promise`\<`T`\>

***

### executeInAllFrames()

> **executeInAllFrames**\<`T`\>(`id`, `source`, `signal?`): `Promise`\<readonly `T`[]\>

정의 위치: [packages/site-api/src/SiteContext.ts:228](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L228)

현재 살아 있는 주 frame과 하위 frame을 순서대로 실행합니다. 성공한 결과만 반환하고 개별 frame 실패는 건너뛰어 진단에 요약합니다. 취소·view 종료는 전체 작업을 거절합니다. 결과 배열의 위치는 원래 frame 인덱스와 같지 않습니다.

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### id

`string`

##### source

`string`

##### signal?

`AbortSignal`

#### Returns

`Promise`\<readonly `T`[]\>

***

### on()

> **on**(`phase`, `listener`): [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

정의 위치: [packages/site-api/src/SiteContext.ts:239](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L239)

페이지 생명주기 신호를 구독하고 구독 해제 handle을 반환합니다. 이전 이벤트를 재생하거나 모든 SPA 탐색을 관찰하지 않습니다. 다음 이벤트 전에 callback 완료를 기다리지 않으므로 호출이 겹치지 않는다고 가정하지 마세요.

#### Parameters

##### phase

[`SitePagePhase`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/SitePagePhase/)

##### listener

() => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

***

### refresh()

> **refresh**(`id`): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/SiteContext.ts:208](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L208)

등록된 주입의 소스를 다시 만들고 현재 문서·frame 범위에서 재실행합니다. 알 수 없는 id는 Promise를 거절합니다. 소스 생성·페이지 실행 실패는 pipeline이 로그로 남기므로 Promise 완료가 DOM 변경 성공을 보장하지 않습니다.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

***

### register()

> **register**(`injection`): [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

정의 위치: [packages/site-api/src/SiteContext.ts:202](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L202)

고유 id로 주입을 등록하고 지정한 생명주기 이벤트에 연결합니다. 잘못되거나 중복된 id, 비어 있거나 알 수 없는 phase, 잘못된 frame 범위는 오류입니다. 반환한 Disposable은 hook을 제거하고 선택적 cleanup을 시작합니다. 이벤트에서 발생한 실행 실패는 등록 호출로 던지지 않고 로그에 남깁니다.

#### Parameters

##### injection

[`SitePageInjection`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePageInjection/)

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

***

### sendKeyPress()

> **sendKeyPress**(`key`): `void`

정의 위치: [packages/site-api/src/SiteContext.ts:241](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L241)

활성 페이지에 keyDown과 keyUp으로 구성된 신뢰 키 입력 한 번을 전달합니다. 현재 포커스의 버튼이 반응할 수 있으므로 명시적인 재생 제어를 대신하는 보편적인 방법은 아닙니다.

#### Parameters

##### key

`string`

#### Returns

`void`
