---
title: "WebExtensionSetting"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Provider가 선언하고 브라우저 adapter가 표시하는 boolean 설정입니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionSetting.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:33](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L33)

Provider가 선언하고 브라우저 adapter가 표시하는 boolean 설정입니다.

## Extends

- [`WebExtensionLabel`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/)

## Properties

### defaultValue

> `readonly` **defaultValue**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:37](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L37)

Provider를 활성화할 때 사용할 초기 설정값입니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:35](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L35)

Provider 안에서 변경 없이 유지할 설정 식별자입니다.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L19)

대체 표시 문구 또는 앱이 카탈로그를 공개하기 전에 해석하는 locale 참조입니다.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/).[`title`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/#title)

***

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L21)

선택적인 언어별 문구입니다. 내장 Provider는 locale.json에 보관합니다.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/).[`translations`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/#translations)
