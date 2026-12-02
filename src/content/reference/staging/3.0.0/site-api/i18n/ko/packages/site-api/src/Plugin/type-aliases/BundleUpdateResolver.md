---
title: "BundleUpdateResolver"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "현재 버전과 실행 환경을 받아 업데이트 압축 파일 URL을 반환하는 함수 계약입니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/type-aliases/BundleUpdateResolver.md"
symbolKind: "Type Alias"
---
> **BundleUpdateResolver** = (`context`) => `string` \| `Promise`\<`string`\>

정의 위치: [packages/site-api/src/Plugin.ts:64](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L64)

현재 버전과 실행 환경을 받아 업데이트 압축 파일 URL을 반환하는 함수 계약입니다.

## Parameters

### context

[`BundleUpdateContext`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleUpdateContext/)

## Returns

`string` \| `Promise`\<`string`\>
