---
title: "PluginDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Plugin manifest와 실행 생성자를 묶어 코드에서 Bundle을 구성할 때 사용합니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/interfaces/PluginDefinition.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:209](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L209)

Plugin manifest와 실행 생성자를 묶어 코드에서 Bundle을 구성할 때 사용합니다.

## Properties

### manifest

> `readonly` **manifest**: [`PluginManifest`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginManifest/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginManifest/"><code>PluginManifest</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:211](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L211)

소유 디렉터리에서 읽은 설치·식별 메타데이터입니다.

### plugin

> `readonly` **plugin**: [`PluginConstructor`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/PluginConstructor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/PluginConstructor/"><code>PluginConstructor</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:213](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L213)

Plugin을 생성할 실행 클래스입니다. 이 참조 자체가 활성화를 시작하지 않습니다.
