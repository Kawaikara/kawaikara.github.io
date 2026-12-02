---
title: "GitHubReleaseBundleUpdateOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · BundleUpdates"
description: "채널별 GitHub 저장소와 찾을 배포 자산 이름을 지정합니다."
displayPath: "BundleUpdates"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/BundleUpdates/interfaces/GitHubReleaseBundleUpdateOptions.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/BundleUpdates.ts:5](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/BundleUpdates.ts#L5)

채널별 GitHub 저장소와 찾을 배포 자산 이름을 지정합니다.

## Properties

### assetName

> `readonly` **assetName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/BundleUpdates.ts:9](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/BundleUpdates.ts#L9)

릴리스에서 정확히 같은 이름으로 찾을 .kawai 자산 파일명입니다.

### repositories

> `readonly` **repositories**: `Readonly`\<`Record`\<[`BundleReleaseChannel`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleReleaseChannel/), `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleReleaseChannel/"><code>Readonly&lt;Record&lt;BundleReleaseChannel, string&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/BundleUpdates.ts:7](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/BundleUpdates.ts#L7)

stable·staging·nightly별 owner/repository 경로입니다.

***

### userAgent?

> `readonly` `optional` **userAgent?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/BundleUpdates.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/BundleUpdates.ts#L11)

GitHub API 요청에 사용할 User-Agent입니다. 생략하면 기본 업데이트 식별자를 사용합니다.
