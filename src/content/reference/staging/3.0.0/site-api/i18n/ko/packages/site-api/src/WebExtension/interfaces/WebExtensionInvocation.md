---
title: "WebExtensionInvocation"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "외부 Provider handler에 전달하는 데스크톱 전용 요청입니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionInvocation.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:130](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L130)

외부 Provider handler에 전달하는 데스크톱 전용 요청입니다.

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:132](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L132)

유효성을 확인한 Provider 내부 action 식별자입니다.

### settings

> `readonly` **settings**: `Readonly`\<`Record`\<`string`, `boolean`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, boolean&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:136](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L136)

이 Provider의 브라우저 설정에서 사용자가 선택한 값입니다.

***

### url

> `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:134](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L134)

브라우저에서 받은 뒤 Provider의 허용 도메인 범위와 대조한 URL입니다.
