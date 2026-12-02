---
title: "ExternalAppDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "외부 앱의 신뢰된 transport adapter가 제공하는 등록 선언입니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L23)

외부 앱의 신뢰된 transport adapter가 제공하는 등록 선언입니다.

## Properties

### actions

> `readonly` **actions**: readonly [`ExternalAppAction`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppAction/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppAction/"><code>readonly ExternalAppAction[]</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:35](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L35)

이 앱의 adapter가 제공하는 함수 목록입니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L27)

변경하지 않고 유지하는 제품 식별자입니다.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L29)

외부 앱이 제공하는 표시 이름입니다.

***

### permissions

> `readonly` **permissions**: readonly [`ExternalAppPermission`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppPermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppPermission/"><code>readonly ExternalAppPermission[]</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L33)

선택 접근을 포함해 사용자가 개별적으로 동의할 수 있는 권한 요청입니다.

***

### revision

> `readonly` **revision**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:31](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L31)

adapter 동작이나 프로토콜이 달라지면 변경하는 버전입니다.

***

### schemaVersion

> `readonly` **schemaVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L25)

외부 앱 action 프로토콜과 독립적인 호스트 descriptor 형식입니다.
