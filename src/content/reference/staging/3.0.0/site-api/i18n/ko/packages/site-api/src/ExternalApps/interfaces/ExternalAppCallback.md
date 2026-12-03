---
title: "ExternalAppCallback"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "한 번의 호출에만 유효한 callback 접근 정보입니다. 영구 저장하거나 Renderer에 노출하지 마세요."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppCallback.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:105](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L105)

한 번의 호출에만 유효한 callback 접근 정보입니다. 영구 저장하거나 Renderer에 노출하지 마세요.

## Properties

### callbackUrl

> `readonly` **callbackUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:109](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L109)

인증된 루프백 이벤트 주소입니다. 호스트 작업은 뒤에 /host를 붙입니다.

### requestId

> `readonly` **requestId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:107](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L107)

요청을 연결하는 불투명한 추적 식별자입니다.

***

### token

> `readonly` **token**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:111](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L111)

현재 호출에 한정된 비밀 bearer 인증정보입니다.
