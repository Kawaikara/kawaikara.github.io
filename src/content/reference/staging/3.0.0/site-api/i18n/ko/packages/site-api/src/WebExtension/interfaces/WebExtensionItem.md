---
title: "WebExtensionItem"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Provider가 소유하는 메뉴 항목의 표시·실행 정보입니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionItem.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:41](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L41)

Provider가 소유하는 메뉴 항목의 표시·실행 정보입니다.

## Extends

- [`WebExtensionLabel`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/)

## Extended by

- [`WebExtensionContextItem`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionContextItem/)

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:45](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L45)

선택 시 Kawaikara로 돌려보낼 Provider 내부 action 식별자입니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:43](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L43)

한 메뉴 안에서 항목을 구분하는 안정적인 식별자입니다.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L19)

대체 표시 문구 또는 앱이 카탈로그를 공개하기 전에 해석하는 locale 참조입니다.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/).[`title`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/#title)

***

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L21)

선택적인 언어별 문구입니다. 내장 Provider는 locale.json에 보관합니다.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/).[`translations`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/#translations)

***

### when?

> `readonly` `optional` **when?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:47](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L47)

이 항목의 표시 여부를 결정하는 선택적 boolean 설정 key입니다.
