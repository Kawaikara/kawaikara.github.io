---
title: "PluginContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "활성 Plugin에 공급하는 페이지·설정·action·서비스·정리 범위입니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/interfaces/PluginContext.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:117](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L117)

활성 Plugin에 공급하는 페이지·설정·action·서비스·정리 범위입니다.

## Properties

### actions

> `readonly` **actions**: [`PluginActionsAPI`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginActionsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginActionsAPI/"><code>PluginActionsAPI</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:127](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L127)

앱이 소유하는 action URL 생성과 handler 등록 서비스입니다.

### app

> `readonly` **app**: [`PluginAppAPI`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginAppAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginAppAPI/"><code>PluginAppAPI</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:119](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L119)

앱이 제공하는 제한된 서비스입니다. Electron 객체나 앱 manager를 노출하지 않습니다.

***

### capabilities

> `readonly` **capabilities**: [`CapabilityRegistry`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityRegistry/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityRegistry/"><code>CapabilityRegistry</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:131](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L131)

현재 Provider 생명주기 안에서 공유하는 버전 있는 서비스입니다.

***

### lifetime

> `readonly` **lifetime**: [`PluginLifetime`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginLifetime/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginLifetime/"><code>PluginLifetime</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:133](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L133)

자동으로 정리할 등록과 취소 신호를 소유하는 활성화 범위입니다.

***

### network?

> `readonly` `optional` **network?**: [`PluginNetworkAPI`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginNetworkAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginNetworkAPI/"><code>PluginNetworkAPI</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:125](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L125)

소유 Bundle과 대상 Provider 양쪽에 network-interception 권한이 필요합니다.

***

### page?

> `readonly` `optional` **page?**: [`PluginPageAPI`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/type-aliases/PluginPageAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/type-aliases/PluginPageAPI/"><code>PluginPageAPI</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:123](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L123)

소유 Bundle과 대상 Provider 양쪽의 script-injection 권한이 필요한 페이지 작업 API입니다. Plugin이 종료되면 권한을 독립적으로 회수합니다.

***

### provider

> `readonly` **provider**: [`SiteContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/) & `object`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/"><code>SiteContext &amp; object</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:135](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L135)

해당 정의의 Provider 생성자 또는 활성화 context입니다. 선언된 타입에 따라 사용하세요.

#### Type Declaration

##### metadata

> `readonly` **metadata**: [`ProviderMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderMetadata/"><code>ProviderMetadata</code></a></span>

호스트가 합성하여 제공하는 Provider 메타데이터입니다.

***

### settings

> `readonly` **settings**: [`PluginSettingsAPI`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginSettingsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginSettingsAPI/"><code>PluginSettingsAPI</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:129](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L129)

이 Plugin이 선언한 설정만 노출합니다.
