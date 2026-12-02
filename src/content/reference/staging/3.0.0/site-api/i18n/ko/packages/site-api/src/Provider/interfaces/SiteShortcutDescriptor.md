---
title: "SiteShortcutDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Provider 열기 단축키와 Provider 내부 action 단축키 목록입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteShortcutDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:81](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L81)

Provider 열기 단축키와 Provider 내부 action 단축키 목록입니다.

## Properties

### actions?

> `readonly` `optional` **actions?**: readonly [`SiteActionShortcutDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteActionShortcutDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteActionShortcutDescriptor/"><code>readonly SiteActionShortcutDescriptor[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:85](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L85)

공용 단축키 설정 화면에 추가할 Provider 내부 action 목록입니다.

### defaultKey?

> `readonly` `optional` **defaultKey?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:83](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L83)

사용자가 재정의하기 전까지 사용할 Electron accelerator입니다.
