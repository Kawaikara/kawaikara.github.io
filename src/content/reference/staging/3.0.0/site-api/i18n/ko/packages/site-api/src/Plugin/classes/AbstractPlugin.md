---
title: "AbstractPlugin"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "활성 Provider에 선택 기능을 추가하는 기본 클래스입니다. 앱이 범위가 제한된 context로 생성하고 activate()를 호출합니다. 비활성화나 Provider 종료 시 먼저 권한을 회수한 뒤 정리합니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/classes/AbstractPlugin.md"
symbolKind: "Class"
---
정의 위치: [packages/site-api/src/Plugin.ts:144](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L144)

활성 Provider에 선택 기능을 추가하는 기본 클래스입니다. 앱이 범위가 제한된 context로 생성하고 activate()를 호출합니다. 비활성화나 Provider 종료 시 먼저 권한을 회수한 뒤 정리합니다.

## Constructors

### Constructor

> **new AbstractPlugin**(`context`): `AbstractPlugin`

정의 위치: [packages/site-api/src/Plugin.ts:149](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L149)

호스트가 전달한 PluginContext를 보관합니다. 생성자 자체는 기능을 설치하지 않으며 실제 등록은 activate()에서 수행합니다.

#### Parameters

##### context

[`PluginContext`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginContext/)

호스트가 현재 활성화에 공급한 기능과 상태입니다. 생명주기 밖에서 재사용하지 마세요.

#### Returns

`AbstractPlugin`

## Properties

### context

> `protected` `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginContext/"><code>PluginContext</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:151](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L151)

호스트가 현재 활성화에 공급한 기능과 상태입니다. 생명주기 밖에서 재사용하지 마세요.

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Disposable/classes/DisposableStore/"><code>DisposableStore</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:146](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L146)

현재 인스턴스가 소유한 Disposable 등록을 추적합니다. 기본 unload·deactivate에서 해제합니다.

## Methods

### activate()

> `abstract` **activate**(): `void` \| `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Plugin.ts:160](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L160)

현재 활성화에 필요한 기능을 설치합니다. 초기 설정은 context.settings.get()으로 읽고 onChanged는 이후 저장에 사용합니다. 등록은 lifetime.track 또는 subscriptions에 보관하세요. Promise가 거절되면 활성화 실패로 처리되므로 추적되지 않는 리스너·타이머를 남기지 않아야 합니다.

#### Returns

`void` \| `Promise`\<`void`\>

***

### deactivate()

> **deactivate**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/Plugin.ts:177](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L177)

subscriptions에 저장한 등록을 해제합니다. 이 시점에는 앱이 Plugin 권한을 이미 회수했으므로 새로운 권한 작업을 시작하지 마세요. 재정의 시 super.deactivate()와 직접 소유한 자원의 정리를 유지해야 합니다.

#### Returns

`Promise`\<`void`\>

***

### requirePage()

> `protected` **requirePage**(): [`PluginPageAPI`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/type-aliases/PluginPageAPI/)

정의 위치: [packages/site-api/src/Plugin.ts:163](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L163)

Provider에 script-injection 권한이 없어 page API를 사용할 수 없으면 명확한 오류를 발생시킵니다. 선택적 기능이라면 context.page를 직접 확인하세요.

#### Returns

[`PluginPageAPI`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/type-aliases/PluginPageAPI/)
