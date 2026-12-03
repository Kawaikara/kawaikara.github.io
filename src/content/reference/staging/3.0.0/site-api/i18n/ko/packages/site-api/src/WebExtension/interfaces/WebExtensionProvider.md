---
title: "WebExtensionProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Viewer를 활성화하지 않고도 읽을 수 있도록 직렬화한 Provider 정보입니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionProvider.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:118](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L118)

Viewer를 활성화하지 않고도 읽을 수 있도록 직렬화한 Provider 정보입니다.

## Extends

- [`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/)

## Properties

### actionDefinitions

> `readonly` **actionDefinitions**: `Readonly`\<`Record`\<`string`, [`WebExtensionActionDefinition`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionActionDefinition/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionActionDefinition/"><code>Readonly&lt;Record&lt;string, WebExtensionActionDefinition&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:104](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L104)

action별 표시 정보와 데스크톱 실행 경로입니다.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/).[`actionDefinitions`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/#actiondefinitions)

### actions

> `readonly` **actions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:102](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L102)

Provider 내부 action 식별자 목록입니다. 명령 개수를 고정하지 않습니다.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/).[`actions`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/#actions)

***

### contextMenus?

> `readonly` `optional` **contextMenus?**: readonly [`WebExtensionContextItem`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionContextItem/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionContextItem/"><code>readonly WebExtensionContextItem[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:110](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L110)

브라우저 기본 우클릭 메뉴 항목 목록입니다.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/).[`contextMenus`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/#contextmenus)

***

### domActions?

> `readonly` `optional` **domActions?**: readonly [`WebExtensionMenu`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionMenu/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionMenu/"><code>readonly WebExtensionMenu[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:114](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L114)

독립적으로 선언하는 DOM 삽입 규칙 목록입니다.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/).[`domActions`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/#domactions)

***

### domains

> `readonly` **domains**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:124](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L124)

하위 도메인을 포함한 HTTP(S) 호스트 범위입니다.

***

### icon?

> `readonly` `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:126](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L126)

표시에만 사용하는 Provider 이미지입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:120](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L120)

앱에 전역 등록된 Provider 식별자입니다.

***

### settings?

> `readonly` `optional` **settings?**: readonly [`WebExtensionSetting`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionSetting/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionSetting/"><code>readonly WebExtensionSetting[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:108](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L108)

브라우저 adapter가 동적으로 표시할 Provider 설정 목록입니다.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/).[`settings`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/#settings)

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:122](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L122)

사용자에게 표시할 Provider 이름입니다.

***

### toolbarAction?

> `readonly` `optional` **toolbarAction?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:112](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L112)

도구 모음 버튼에 연결할 선택적 action 식별자입니다.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/).[`toolbarAction`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/#toolbaraction)

***

### version

> `readonly` **version**: `2`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>2</code></span>

정의 위치: [packages/site-api/src/WebExtension.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L100)

연결된 상태에서만 사용하는 adapter 프로토콜 버전입니다.

#### Inherited from

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/).[`version`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/#version)
