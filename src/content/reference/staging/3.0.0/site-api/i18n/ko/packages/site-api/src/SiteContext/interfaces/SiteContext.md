---
title: "SiteContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "활성 Provider 하나에 공급하는 호스트 기능입니다. 선택 기능은 선언 권한과 호스트 지원 여부를 확인해야 합니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteContext.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:281](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L281)

활성 Provider 하나에 공급하는 호스트 기능입니다. 선택 기능은 선언 권한과 호스트 지원 여부를 확인해야 합니다.

## Properties

### actions

> `readonly` **actions**: [`SiteActions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteActions/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteActions/"><code>SiteActions</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:295](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L295)

해당 Provider가 제공하는 action 선언 목록입니다.

### browser?

> `readonly` `optional` **browser?**: [`SiteBrowser`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteBrowser/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteBrowser/"><code>SiteBrowser</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:289](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L289)

network-interception 권한이 있을 때만 제공됩니다.

***

### capabilities?

> `readonly` `optional` **capabilities?**: [`CapabilityRegistry`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityRegistry/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityRegistry/"><code>CapabilityRegistry</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:285](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L285)

현재 활성화에 한정되며 연결된 Plugin과 공유하는 버전 있는 서비스입니다.

***

### cookies?

> `readonly` `optional` **cookies?**: [`SiteCookieStore`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieStore/"><code>SiteCookieStore</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:299](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L299)

cookies 권한을 선언한 Provider에만 제공됩니다.

***

### externalBrowser

> `readonly` **externalBrowser**: [`SiteExternalBrowser`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteExternalBrowser/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteExternalBrowser/"><code>SiteExternalBrowser</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:297](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L297)

임시 외부 브라우저 로그인·종료를 요청하는 호스트 서비스입니다.

***

### locale?

> `readonly` `optional` **locale?**: [`SiteLocaleContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLocaleContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLocaleContext/"><code>SiteLocaleContext</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:301](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L301)

기존 소스와의 호환성을 위해 Site API v1에서는 선택 속성입니다.

***

### logger

> `readonly` **logger**: [`SiteLogger`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLogger/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLogger/"><code>SiteLogger</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:293](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L293)

현재 Provider 또는 Plugin의 범위가 부착된 logger입니다.

***

### page?

> `readonly` `optional` **page?**: [`SitePagePipeline`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePagePipeline/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePagePipeline/"><code>SitePagePipeline</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:291](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L291)

script-injection 권한을 선언한 Provider에만 제공됩니다.

***

### videoEffects?

> `readonly` `optional` **videoEffects?**: [`VideoEffectsAPI`](/api/staging/3.0.0/site-api/i18n/ko/VideoEffects/interfaces/VideoEffectsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/VideoEffects/interfaces/VideoEffectsAPI/"><code>VideoEffectsAPI</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:283](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L283)

기술적으로 지원될 때 제공하는 선택적 영상 효과 서비스입니다. 사이트 식별자와는 독립적입니다.

***

### viewer

> `readonly` **viewer**: [`SiteViewer`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteViewer/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteViewer/"><code>SiteViewer</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:287](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L287)

현재 Provider의 페이지·내부 view를 여는 호스트 서비스입니다.

## Methods

### openExternal()

> **openExternal**(`url`): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/SiteContext.ts:307](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L307)

허용된 URL을 시스템 브라우저로 열도록 호스트에 요청합니다. 내장 Viewer 밖으로 이동하며 Provider Session을 공유하거나 외부 로그인 절차를 완료하지는 않습니다.

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`void`\>
