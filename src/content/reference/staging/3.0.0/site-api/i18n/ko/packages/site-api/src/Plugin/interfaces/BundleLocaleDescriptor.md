---
title: "BundleLocaleDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Bundle에서 지원하는 언어와 기본 언어를 선언합니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/interfaces/BundleLocaleDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:29](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L29)

Bundle에서 지원하는 언어와 기본 언어를 선언합니다.

## Properties

### defaultLocale?

> `readonly` `optional` **defaultLocale?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:33](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L33)

생략하거나 inherit로 지정하면 앱의 언어 설정을 따릅니다.

### supportedLocales?

> `readonly` `optional` **supportedLocales?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:31](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L31)

이 Bundle 또는 사이트 연동이 지원한다고 선언하는 locale 목록입니다.
