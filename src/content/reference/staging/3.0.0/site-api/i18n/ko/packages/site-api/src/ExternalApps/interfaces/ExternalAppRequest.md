---
title: "ExternalAppRequest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "adapter가 해석하는 호출입니다. manager는 앱별 parameters의 의미를 해석하지 않습니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppRequest.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:56](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L56)

adapter가 해석하는 호출입니다. manager는 앱별 parameters의 의미를 해석하지 않습니다.

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:58](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L58)

adapter가 외부에 제공하는 함수 이름입니다.

### parameters?

> `readonly` `optional` **parameters?**: [`unknown`](https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown"><code>unknown</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:60](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L60)

외부 앱 adapter가 검증해야 하는 함수별 입력입니다.
