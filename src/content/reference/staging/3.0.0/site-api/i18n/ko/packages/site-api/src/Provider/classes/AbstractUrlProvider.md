---
title: "AbstractUrlProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "URL 기반 Provider의 기본 로딩 흐름입니다. 앱 소유 페이지 이벤트를 연결하고 탐색 전·후 확장 hook을 제공합니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/classes/AbstractUrlProvider.md"
symbolKind: "Class"
---
정의 위치: [packages/site-api/src/Provider.ts:519](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L519)

URL 기반 Provider의 기본 로딩 흐름입니다. 앱 소유 페이지 이벤트를 연결하고 탐색 전·후 확장 hook을 제공합니다.

## Extends

- [`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/)

## Constructors

### Constructor

> **new AbstractUrlProvider**(`context`): `AbstractUrlProvider`

정의 위치: [packages/site-api/src/Provider.ts:524](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L524)

SiteContext를 기본 Provider에 전달합니다. 이 생성자만 호출해서는 페이지 탐색을 시작하지 않습니다.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/)

#### Returns

`AbstractUrlProvider`

#### Overrides

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`constructor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#constructor)

## Properties

### context

> `protected` `readonly` **context**: [`SiteContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/"><code>SiteContext</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:396](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L396)

호스트가 현재 활성화에 공급한 기능과 상태입니다. 생명주기 밖에서 재사용하지 마세요.

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`context`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#context)

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Disposable/classes/DisposableStore/"><code>DisposableStore</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:391](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L391)

현재 인스턴스가 소유한 Disposable 등록을 추적합니다. 기본 unload·deactivate에서 해제합니다.

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`subscriptions`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#subscriptions)

***

### url

> `abstract` `protected` `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:521](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L521)

이 선언이나 실행 작업이 대상으로 사용하는 URL입니다.

## Methods

### afterLoad()

> `protected` **afterLoad**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Provider.ts:573](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L573)

페이지 생명주기 신호 뒤 현재 문서 상태를 다시 맞춥니다. page pipeline이 있으면 dom-ready와 did-finish-load마다, 성공한 loadURL 뒤에도 호출됩니다. 한 번의 탐색에 여러 번 실행될 수 있으므로 반복 적용해도 안전하게 구현하고 리스너를 누적하지 마세요. 모든 SPA 경로 변경을 알리거나 플레이어 준비를 보장하지 않습니다. script-injection이 없으면 기본 클래스는 이 hook을 호출하지 않습니다.

#### Returns

`Promise`\<`void`\>

#### See

AbstractUrlProvider.load

***

### allowNavigation()

> **allowNavigation**(`_url`): `boolean`

정의 위치: [packages/site-api/src/Provider.ts:434](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L434)

Electron이 주 frame 탐색을 확정하기 전에 허용 여부를 결정합니다. 기본값 true는 허용하며 false로 이동을 차단합니다.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`allowNavigation`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#allownavigation)

***

### allowPictureInPicture()

> **allowPictureInPicture**(`_url`): `boolean`

정의 위치: [packages/site-api/src/Provider.ts:468](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L468)

현재 URL에서 PiP 진입을 허용할지 반환합니다. 기본값 true이며 로그인 등 재생 화면이 아닌 경로는 Provider가 제외할 수 있습니다.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`allowPictureInPicture`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#allowpictureinpicture)

***

### beforeLoad()

> `protected` **beforeLoad**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Provider.ts:562](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L562)

탐색을 시작하기 전에 인스턴스를 준비합니다. load()는 이 hook이 끝난 후 afterLoad 이벤트를 연결하고 viewer.loadURL()을 호출합니다. Disposable 주입 등록은 여기서 하되 대상 DOM이 준비되었다고 가정하면 안 됩니다. 실패하면 해당 탐색이 시작되지 않습니다.

#### Returns

`Promise`\<`void`\>

#### See

AbstractUrlProvider.load

***

### createPictureInPictureSubtitleController()

> **createPictureInPictureSubtitleController**(`session`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

정의 위치: [packages/site-api/src/Provider.ts:477](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L477)

사이트별 자막 대상이나 자체 자막 처리가 필요하면 재정의합니다. 앱이 공용 배율 설정을 적용하고 PiP 종료·진입 실패·탐색·플레이어 교체 시 adapter를 해제합니다. undefined를 반환하면 자막 adapter를 만들지 않습니다.

#### Parameters

##### session

[`ProviderPictureInPictureSession`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/ProviderPictureInPictureSession/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`createPictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#createpictureinpicturesubtitlecontroller)

***

### getShortFormVideoPublisher()

> **getShortFormVideoPublisher**(): `Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

정의 위치: [packages/site-api/src/Provider.ts:427](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L427)

현재 숏폼 영상의 게시자를 조회해 공용 빠른 차단 동작에 제공합니다. 기본 구현은 undefined이며 현재 대상을 찾을 수 없을 때도 undefined를 반환할 수 있습니다.

#### Returns

`Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`getShortFormVideoPublisher`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#getshortformvideopublisher)

***

### getSpaceKeyAction()

> **getSpaceKeyAction**(`_url`): `string` \| `undefined`

정의 위치: [packages/site-api/src/Provider.ts:463](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L463)

이 URL의 일반 Space를 처리할 action을 반환하며 PiP에서도 Provider.onAction으로 직접 전달됩니다. undefined면 PiP 밖에서 페이지 기본 동작을 유지합니다. 조합 입력·조합키는 제외하고 PiP 밖 텍스트 입력은 보호합니다. 동기적이고 부수 효과 없이 판단하세요. PiP 복귀·SPA 탐색으로 요소가 교체될 수 있으므로 현재 플레이어는 onAction 안에서 매번 찾습니다.

#### Parameters

##### \_url

`string`

#### Returns

`string` \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`getSpaceKeyAction`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#getspacekeyaction)

***

### getTabNavigationPolicy()

> **getTabNavigationPolicy**(`_url`): `"menu"` \| `"controls"`

정의 위치: [packages/site-api/src/Provider.ts:451](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L451)

현재 URL에서 TAB을 누가 처리할지 선택합니다. controls는 기본 컨트롤 이동, menu는 편집 영역이 아닌 플레이어 컨트롤보다 앱 메뉴를 우선합니다. 텍스트 편집·Escape 해제는 앱 공통 규칙입니다. 입력 시 동기로 호출되므로 순수하고 가볍게 유지하세요. 이전 Bundle의 기본값은 controls입니다.

#### Parameters

##### \_url

`string`

#### Returns

`"menu"` \| `"controls"`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`getTabNavigationPolicy`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#gettabnavigationpolicy)

***

### load()

> **load**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Provider.ts:535](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L535)

beforeLoad() 완료를 기다린 뒤 페이지 이벤트를 등록하고 url로 이동합니다. page pipeline이 있으면 성공한 loadURL 뒤에도 afterLoad()를 호출합니다. ERR_ABORTED면 마지막 직접 호출 없이 반환하고 다른 탐색 오류는 전파합니다. 이벤트 기반 호출은 이미 실행되었을 수 있습니다. 같은 인스턴스에서 load()를 반복하면 리스너가 추가되므로 일반적인 재활성화는 새 인스턴스를 사용합니다.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`load`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#load)

***

### onAction()

> **onAction**(`_action`): `Promise`\<`boolean`\>

정의 위치: [packages/site-api/src/Provider.ts:416](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L416)

context.actions.createUrl()로 만든 action을 처리합니다. 처리했다면 true, 다른 handler에 맡길 action이면 false를 반환하세요. 기본 구현은 false입니다.

#### Parameters

##### \_action

`string`

#### Returns

`Promise`\<`boolean`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`onAction`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#onaction)

***

### onBeforeRequest()

> **onBeforeRequest**(`_details`): [`SiteRequestRedirect`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

정의 위치: [packages/site-api/src/Provider.ts:439](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L439)

전송 전 요청을 선택적으로 취소하거나 다른 URL로 보냅니다. 기본값 undefined는 변경하지 않음입니다. 이 hook에서 동기적인 판단을 수행하세요.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`onBeforeRequest`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#onbeforerequest)

***

### onBeforeSendHeaders()

> **onBeforeSendHeaders**(`_details`): [`SiteRequestHeaders`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SiteRequestHeaders/) \| `undefined`

정의 위치: [packages/site-api/src/Provider.ts:487](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L487)

사이트 요청 헤더를 선택적으로 교체합니다. 기본값 undefined는 원래 헤더를 유지합니다.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestHeaders`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SiteRequestHeaders/) \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`onBeforeSendHeaders`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#onbeforesendheaders)

***

### onNewWindow()

> **onNewWindow**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/)

정의 위치: [packages/site-api/src/Provider.ts:407](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L407)

target=_blank 또는 window.open의 처리 정책을 반환합니다. 기본 구현은 빈 주소·about:blank·HTTP(S)를 Session을 공유하는 popup으로 열고 다른 scheme은 거부합니다.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/)

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`onNewWindow`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#onnewwindow)

***

### onSettingsChanged()

> **onSettingsChanged**(`_settings`): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Provider.ts:424](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L424)

load 전과 사용자 설정 저장 때 Provider 이름 공간의 설정을 받습니다. 누락된 key는 기본값으로 처리하세요. 최초 호출에는 페이지가 아직 준비되지 않을 수 있습니다.

#### Parameters

##### \_settings

[`ProviderSettings`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`onSettingsChanged`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#onsettingschanged)

***

### requirePage()

> `protected` **requirePage**(): [`SitePagePipeline`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePagePipeline/)

정의 위치: [packages/site-api/src/Provider.ts:508](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L508)

권한으로 제한된 page pipeline을 반환합니다. script-injection이 없으면 오류입니다. 선택적인 페이지 기능은 context.page를 직접 확인하세요. 문서를 만들거나 로드하는 함수가 아닙니다.

#### Returns

[`SitePagePipeline`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePagePipeline/)

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`requirePage`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#requirepage)

***

### unload()

> **unload**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Provider.ts:499](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L499)

현재 Provider가 소유한 등록을 해제합니다. 기본 구현은 subscriptions를 정리합니다. 재정의 시 사용자 정리가 실패해도 super.unload()가 실행되도록 finally를 권장합니다. 다음 활성화에 이 context를 재사용하지 마세요.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/).[`unload`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/#unload)
