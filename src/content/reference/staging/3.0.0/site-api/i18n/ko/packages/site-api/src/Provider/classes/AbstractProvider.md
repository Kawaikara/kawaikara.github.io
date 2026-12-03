---
title: "AbstractProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "활성 사이트 연동 하나를 소유합니다. 앱이 context를 공급하고 초기 설정을 적용한 뒤 load()를, 인스턴스 종료 시 unload()를 호출합니다. Electron 창 직접 조작 대신 정책 메서드를 재정의하세요."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/classes/AbstractProvider.md"
symbolKind: "Class"
---
정의 위치: [packages/site-api/src/Provider.ts:389](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L389)

활성 사이트 연동 하나를 소유합니다. 앱이 context를 공급하고 초기 설정을 적용한 뒤 load()를, 인스턴스 종료 시 unload()를 호출합니다. Electron 창 직접 조작 대신 정책 메서드를 재정의하세요.

## Extended by

- [`AbstractUrlProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractUrlProvider/)

## Constructors

### Constructor

> `protected` **new AbstractProvider**(`context`): `AbstractProvider`

정의 위치: [packages/site-api/src/Provider.ts:394](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L394)

앱이 공급한 SiteContext를 저장합니다. 기본 생성자는 탐색이나 페이지 주입을 시작하지 않습니다.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/)

호스트가 현재 활성화에 공급한 기능과 상태입니다. 생명주기 밖에서 재사용하지 마세요.

#### Returns

`AbstractProvider`

## Properties

### context

> `protected` `readonly` **context**: [`SiteContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/"><code>SiteContext</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:396](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L396)

호스트가 현재 활성화에 공급한 기능과 상태입니다. 생명주기 밖에서 재사용하지 마세요.

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Disposable/classes/DisposableStore/"><code>DisposableStore</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:391](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L391)

현재 인스턴스가 소유한 Disposable 등록을 추적합니다. 기본 unload·deactivate에서 해제합니다.

## Methods

### allowNavigation()

> **allowNavigation**(`_url`): `boolean`

정의 위치: [packages/site-api/src/Provider.ts:434](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L434)

Electron이 주 frame 탐색을 확정하기 전에 허용 여부를 결정합니다. 기본값 true는 허용하며 false로 이동을 차단합니다.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

***

### allowPictureInPicture()

> **allowPictureInPicture**(`_url`): `boolean`

정의 위치: [packages/site-api/src/Provider.ts:468](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L468)

현재 URL에서 PiP 진입을 허용할지 반환합니다. 기본값 true이며 로그인 등 재생 화면이 아닌 경로는 Provider가 제외할 수 있습니다.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

***

### createPictureInPictureSubtitleController()

> **createPictureInPictureSubtitleController**(`session`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

정의 위치: [packages/site-api/src/Provider.ts:477](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L477)

사이트별 자막 대상이나 자체 자막 처리가 필요하면 재정의합니다. 앱이 공용 배율 설정을 적용하고 PiP 종료·진입 실패·탐색·플레이어 교체 시 adapter를 해제합니다. undefined를 반환하면 자막 adapter를 만들지 않습니다.

#### Parameters

##### session

[`ProviderPictureInPictureSession`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/ProviderPictureInPictureSession/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

***

### getShortFormVideoPublisher()

> **getShortFormVideoPublisher**(): `Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

정의 위치: [packages/site-api/src/Provider.ts:427](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L427)

현재 숏폼 영상의 게시자를 조회해 공용 빠른 차단 동작에 제공합니다. 기본 구현은 undefined이며 현재 대상을 찾을 수 없을 때도 undefined를 반환할 수 있습니다.

#### Returns

`Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

***

### getSpaceKeyAction()

> **getSpaceKeyAction**(`_url`): `string` \| `undefined`

정의 위치: [packages/site-api/src/Provider.ts:463](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L463)

이 URL의 일반 Space를 처리할 action을 반환하며 PiP에서도 Provider.onAction으로 직접 전달됩니다. undefined면 PiP 밖에서 페이지 기본 동작을 유지합니다. 조합 입력·조합키는 제외하고 PiP 밖 텍스트 입력은 보호합니다. 동기적이고 부수 효과 없이 판단하세요. PiP 복귀·SPA 탐색으로 요소가 교체될 수 있으므로 현재 플레이어는 onAction 안에서 매번 찾습니다.

#### Parameters

##### \_url

`string`

#### Returns

`string` \| `undefined`

***

### getTabNavigationPolicy()

> **getTabNavigationPolicy**(`_url`): `"menu"` \| `"controls"`

정의 위치: [packages/site-api/src/Provider.ts:451](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L451)

현재 URL에서 TAB을 누가 처리할지 선택합니다. controls는 기본 컨트롤 이동, menu는 편집 영역이 아닌 플레이어 컨트롤보다 앱 메뉴를 우선합니다. 텍스트 편집·Escape 해제는 앱 공통 규칙입니다. 입력 시 동기로 호출되므로 순수하고 가볍게 유지하세요. 이전 Bundle의 기본값은 controls입니다.

#### Parameters

##### \_url

`string`

#### Returns

`"menu"` \| `"controls"`

***

### load()

> `abstract` **load**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Provider.ts:404](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L404)

초기 설정 적용 후 Provider 실행을 시작합니다. 실패가 호스트로 전달되도록 필수 초기화·탐색을 await해야 합니다. AbstractProvider 자체에는 기본 로딩 구현이 없습니다.

#### Returns

`Promise`\<`void`\>

***

### onAction()

> **onAction**(`_action`): `Promise`\<`boolean`\>

정의 위치: [packages/site-api/src/Provider.ts:416](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L416)

context.actions.createUrl()로 만든 action을 처리합니다. 처리했다면 true, 다른 handler에 맡길 action이면 false를 반환하세요. 기본 구현은 false입니다.

#### Parameters

##### \_action

`string`

#### Returns

`Promise`\<`boolean`\>

***

### onBeforeRequest()

> **onBeforeRequest**(`_details`): [`SiteRequestRedirect`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

정의 위치: [packages/site-api/src/Provider.ts:439](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L439)

전송 전 요청을 선택적으로 취소하거나 다른 URL로 보냅니다. 기본값 undefined는 변경하지 않음입니다. 이 hook에서 동기적인 판단을 수행하세요.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

***

### onBeforeSendHeaders()

> **onBeforeSendHeaders**(`_details`): [`SiteRequestHeaders`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SiteRequestHeaders/) \| `undefined`

정의 위치: [packages/site-api/src/Provider.ts:487](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L487)

사이트 요청 헤더를 선택적으로 교체합니다. 기본값 undefined는 원래 헤더를 유지합니다.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestHeaders`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SiteRequestHeaders/) \| `undefined`

***

### onNewWindow()

> **onNewWindow**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/)

정의 위치: [packages/site-api/src/Provider.ts:407](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L407)

target=_blank 또는 window.open의 처리 정책을 반환합니다. 기본 구현은 빈 주소·about:blank·HTTP(S)를 Session을 공유하는 popup으로 열고 다른 scheme은 거부합니다.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/)

***

### onSettingsChanged()

> **onSettingsChanged**(`_settings`): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Provider.ts:424](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L424)

load 전과 사용자 설정 저장 때 Provider 이름 공간의 설정을 받습니다. 누락된 key는 기본값으로 처리하세요. 최초 호출에는 페이지가 아직 준비되지 않을 수 있습니다.

#### Parameters

##### \_settings

[`ProviderSettings`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>

***

### requirePage()

> `protected` **requirePage**(): [`SitePagePipeline`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePagePipeline/)

정의 위치: [packages/site-api/src/Provider.ts:508](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L508)

권한으로 제한된 page pipeline을 반환합니다. script-injection이 없으면 오류입니다. 선택적인 페이지 기능은 context.page를 직접 확인하세요. 문서를 만들거나 로드하는 함수가 아닙니다.

#### Returns

[`SitePagePipeline`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePagePipeline/)

***

### unload()

> **unload**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Provider.ts:499](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L499)

현재 Provider가 소유한 등록을 해제합니다. 기본 구현은 subscriptions를 정리합니다. 재정의 시 사용자 정리가 실패해도 super.unload()가 실행되도록 finally를 권장합니다. 다음 활성화에 이 context를 재사용하지 마세요.

#### Returns

`Promise`\<`void`\>
