---
title: "WebExtensionActionDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "데스크톱에서 구현한 action의 표시 문구와 실행 경로를 정의합니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionActionDefinition.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:25](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L25)

데스크톱에서 구현한 action의 표시 문구와 실행 경로를 정의합니다.

## Extends

- [`WebExtensionLabel`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/)

## Properties

### clipboard?

> `readonly` `optional` **clipboard?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:29](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L29)

해당 action의 결과로 텍스트를 클립보드에 복사할 권한을 선언합니다.

### handler

> `readonly` **handler**: `"open"` \| `"download"` \| `"provider"` \| `"share-link"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;open&quot; | &quot;download&quot; | &quot;provider&quot; | &quot;share-link&quot;</code></span>

정의 위치: [packages/site-api/src/WebExtension.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L27)

데스크톱에서 사용할 처리 경로입니다. 브라우저 adapter가 handler 구현을 실행하거나 해석하지 않습니다.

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
