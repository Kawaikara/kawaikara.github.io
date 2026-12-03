---
title: "SiteActionShortcutDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "키 조합을 활성 Provider의 action으로 연결하는 단축키 선언입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteActionShortcutDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:89](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L89)

키 조합을 활성 Provider의 action으로 연결하는 단축키 선언입니다.

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:99](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L99)

이 Provider가 활성 상태일 때 AbstractProvider.onAction에 전달할 값입니다.

### defaultKey

> `readonly` **defaultKey**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:97](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L97)

사용자가 변경하기 전에 사용할 기본 키 조합입니다.

***

### description?

> `readonly` `optional` **description?**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:95](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L95)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:91](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L91)

전역에서 고유한 설정 id입니다. 관례적으로 provider:<provider-id>:<action> 형식을 사용합니다.

***

### title

> `readonly` **title**: [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/"><code>ProviderLocalizedText</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:93](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L93)

사용자에게 표시하는 제목입니다. 저장용 식별자는 별도의 id·key를 사용합니다.
