---
title: "SiteLocaleDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "번역 JSON 경로, 지원 언어와 기본 언어를 지정합니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteLocaleDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:190](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L190)

번역 JSON 경로, 지원 언어와 기본 언어를 지정합니다.

## Properties

### defaultLocale?

> `readonly` `optional` **defaultLocale?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:196](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L196)

생략하거나 inherit면 소유 Plugin의 언어를 따릅니다.

### resource?

> `readonly` `optional` **resource?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:192](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L192)

locale → 메시지 key → 문구 구조를 담은 Provider 디렉터리 기준 JSON 리소스 경로입니다.

***

### supportedLocales?

> `readonly` `optional` **supportedLocales?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:194](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L194)

SiteContext.locale을 통해 사이트 연동에 전달할 수 있는 언어 목록입니다.
