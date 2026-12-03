---
title: "ExternalAppAction"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "adapter 소유 함수 계약입니다. 앱은 미디어·다운로드 의미를 내장 가정하지 않습니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppAction.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L15)

adapter 소유 함수 계약입니다. 앱은 미디어·다운로드 의미를 내장 가정하지 않습니다.

## Properties

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:17](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L17)

외부 앱이 정하는 함수 이름입니다.

### permissions

> `readonly` **permissions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L19)

이 action을 활성화하는 데 필요한 권한입니다. 나머지 선언 권한은 선택 사항입니다.
