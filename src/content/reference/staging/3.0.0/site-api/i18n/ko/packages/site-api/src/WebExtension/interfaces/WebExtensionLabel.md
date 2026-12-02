---
title: "WebExtensionLabel"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "브라우저에 표시할 일반 텍스트입니다. manifest에서는 %locale.message.key% 형식의 번역 참조를 사용할 수 있습니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionLabel.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L17)

브라우저에 표시할 일반 텍스트입니다. manifest에서는 %locale.message.key% 형식의 번역 참조를 사용할 수 있습니다.

## Extended by

- [`WebExtensionActionDefinition`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionActionDefinition/)
- [`WebExtensionSetting`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionSetting/)
- [`WebExtensionItem`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionItem/)

## Properties

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L19)

대체 표시 문구 또는 앱이 카탈로그를 공개하기 전에 해석하는 locale 참조입니다.

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L21)

선택적인 언어별 문구입니다. 내장 Provider는 locale.json에 보관합니다.
