---
title: "ExternalAppInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "설치·등록 상태의 공개 스냅샷입니다. 네이티브 경로나 비밀정보는 포함하지 않습니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppInfo.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L39)

설치·등록 상태의 공개 스냅샷입니다. 네이티브 경로나 비밀정보는 포함하지 않습니다.

## Properties

### actions

> `readonly` **actions**: readonly [`ExternalAppAction`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppAction/) & `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppAction/"><code>readonly ExternalAppAction &amp; object[]</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:49](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L49)

adapter action 목록입니다. 필수 권한이 없는 함수는 개별적으로 비활성화됩니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L41)

안정적인 앱 식별자입니다.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L43)

사용자에게 표시하는 외부 앱 이름입니다.

***

### registered

> `readonly` **registered**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:47](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L47)

사용자가 이 descriptor의 등록을 최종 완료한 경우에만 true입니다.

***

### version?

> `readonly` `optional` **version?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L45)

조회할 수 있는 경우 설치된 앱 버전입니다.
