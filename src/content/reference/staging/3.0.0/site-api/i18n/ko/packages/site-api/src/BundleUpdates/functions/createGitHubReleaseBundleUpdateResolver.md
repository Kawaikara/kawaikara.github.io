---
title: "createGitHubReleaseBundleUpdateResolver()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · BundleUpdates"
description: "인증정보 없이 GitHub Releases를 조회하는 Bundle 업데이트 resolver를 만듭니다. 채널별 저장소의 최근 20개 중 첫 비초안 릴리스를 선택하며 stable에서는 prerelease도 제외합니다. 지정 자산이 없거나 HTTP 요청이 실패하면 예외입니다. 반환값은 다운로드 URL이며 설치까지 수행하지 않습니다."
displayPath: "BundleUpdates"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/BundleUpdates/functions/createGitHubReleaseBundleUpdateResolver.md"
symbolKind: "Function"
---
> **createGitHubReleaseBundleUpdateResolver**(`options`): [`BundleUpdateResolver`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateResolver/)

정의 위치: [packages/site-api/src/BundleUpdates.ts:30](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/BundleUpdates.ts#L30)

인증정보 없이 GitHub Releases를 조회하는 Bundle 업데이트 resolver를 만듭니다. 채널별 저장소의 최근 20개 중 첫 비초안 릴리스를 선택하며 stable에서는 prerelease도 제외합니다. 지정 자산이 없거나 HTTP 요청이 실패하면 예외입니다. 반환값은 다운로드 URL이며 설치까지 수행하지 않습니다.

## Parameters

### options

[`GitHubReleaseBundleUpdateOptions`](/api/staging/3.0.0/site-api/i18n/ko/BundleUpdates/interfaces/GitHubReleaseBundleUpdateOptions/)

## Returns

[`BundleUpdateResolver`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateResolver/)
