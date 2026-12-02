---
title: "ProviderConstructor()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Provider loader가 받는 생성자와, Viewer를 열지 않고 사용할 수 있는 선택적 정적 연동 계약입니다. 생성 시 앱 소유 SiteContext를 받습니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/type-aliases/ProviderConstructor.md"
symbolKind: "Type Alias"
---
> **ProviderConstructor** = [`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/)

정의 위치: [packages/site-api/src/Provider.ts:591](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L591)

Provider loader가 받는 생성자와, Viewer를 열지 않고 사용할 수 있는 선택적 정적 연동 계약입니다. 생성 시 앱 소유 SiteContext를 받습니다.

> **new ProviderConstructor**(`context`): [`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/)

Kawaikara가 해당 Provider를 열 때에만 Viewer 인스턴스를 생성합니다.

## Parameters

### context

[`SiteContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/)

## Returns

[`AbstractProvider`](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/)

## Properties

### externalAppIntegrations?

> `readonly` `optional` **externalAppIntegrations?**: readonly [`ExternalAppIntegration`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppIntegration/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppIntegration/"><code>readonly ExternalAppIntegration[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:595](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L595)

이 Provider가 소유하는 외부 앱 연동입니다. id는 manifest에도 선언되어야 합니다.

## Methods

### onDownload()?

> `optional` **onDownload**(`url`, `context`): `Promise`\<[`ProviderDownloadResult`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderDownloadResult/)\>

정의 위치: [packages/site-api/src/Provider.ts:602](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L602)

Viewer를 생성하지 않고 선언된 다운로드 action을 처리합니다.

#### Parameters

##### url

`string`

Provider의 선언 호스트와 대조한 HTTPS 소스입니다.

##### context

[`ProviderDownloadContext`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderDownloadContext/)

외부 앱 조회·전달 기능이며 직접 프로세스를 실행할 권한은 없습니다.

#### Returns

`Promise`\<[`ProviderDownloadResult`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderDownloadResult/)\>

Provider가 선택한 앱과 전달 결과입니다.

### onWebExtensionAction()?

> `optional` **onWebExtensionAction**(`request`): `Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionResult/)\>

정의 위치: [packages/site-api/src/Provider.ts:607](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L607)

Viewer를 로드하지 않고 호출할 수 있는 선택적 브라우저 action의 데스크톱 handler입니다.

#### Parameters

##### request

[`WebExtensionInvocation`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionInvocation/)

#### Returns

`Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionResult/)\>
