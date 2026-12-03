---
title: "WebExtensionDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "앱이 공개하는 브라우저 연동 계약입니다. 확장 프로그램 안에 사이트 카탈로그나 사이트별 동작을 하드코딩하지 않습니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:98](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L98)

앱이 공개하는 브라우저 연동 계약입니다. 확장 프로그램 안에 사이트 카탈로그나 사이트별 동작을 하드코딩하지 않습니다.

## Extended by

- [`WebExtensionProvider`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionProvider/)

## Properties

### actionDefinitions

> `readonly` **actionDefinitions**: `Readonly`\<`Record`\<`string`, [`WebExtensionActionDefinition`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionActionDefinition/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionActionDefinition/"><code>Readonly&lt;Record&lt;string, WebExtensionActionDefinition&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:104](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L104)

action별 표시 정보와 데스크톱 실행 경로입니다.

### actions

> `readonly` **actions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:102](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L102)

Provider 내부 action 식별자 목록입니다. 명령 개수를 고정하지 않습니다.

***

### contextMenus?

> `readonly` `optional` **contextMenus?**: readonly [`WebExtensionContextItem`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionContextItem/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionContextItem/"><code>readonly WebExtensionContextItem[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:110](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L110)

브라우저 기본 우클릭 메뉴 항목 목록입니다.

***

### domActions?

> `readonly` `optional` **domActions?**: readonly [`WebExtensionMenu`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionMenu/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionMenu/"><code>readonly WebExtensionMenu[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:114](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L114)

독립적으로 선언하는 DOM 삽입 규칙 목록입니다.

***

### settings?

> `readonly` `optional` **settings?**: readonly [`WebExtensionSetting`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionSetting/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionSetting/"><code>readonly WebExtensionSetting[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:108](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L108)

브라우저 adapter가 동적으로 표시할 Provider 설정 목록입니다.

***

### toolbarAction?

> `readonly` `optional` **toolbarAction?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:112](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L112)

도구 모음 버튼에 연결할 선택적 action 식별자입니다.

***

### version

> `readonly` **version**: `2`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>2</code></span>

정의 위치: [packages/site-api/src/WebExtension.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L100)

연결된 상태에서만 사용하는 adapter 프로토콜 버전입니다.
