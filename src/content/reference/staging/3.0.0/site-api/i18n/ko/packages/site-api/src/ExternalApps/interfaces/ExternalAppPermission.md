---
title: "ExternalAppPermission"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "각각 독립적으로 동의할 수 있는 adapter의 자원 접근 선언입니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppPermission.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:5](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L5)

각각 독립적으로 동의할 수 있는 adapter의 자원 접근 선언입니다.

## Properties

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:7](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L7)

action의 필수 권한 목록에서 참조하는 adapter 내부 식별자입니다.

### kind

> `readonly` **kind**: [`ExternalAppPermissionKind`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/type-aliases/ExternalAppPermissionKind/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/type-aliases/ExternalAppPermissionKind/"><code>ExternalAppPermissionKind</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:9](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L9)

실제 구현은 Kawaikara 내부에 남는 호스트 작업 종류입니다.

***

### origins

> `readonly` **origins**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L11)

정확한 HTTPS origin 목록입니다. 쿠키 권한은 wildcard 도메인으로 부여하지 않습니다.
