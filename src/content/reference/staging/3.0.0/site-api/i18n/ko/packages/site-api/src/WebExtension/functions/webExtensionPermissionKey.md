---
title: "webExtensionPermissionKey()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "권한 동의 비교용 문자열을 만듭니다. 호스트·action handler·클립보드·DOM 사용 여부·설정 key를 정렬해 반영합니다. 문구·아이콘 같은 표시 변경만으로는 기존 동의를 무효화하지 않습니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/functions/webExtensionPermissionKey.md"
symbolKind: "Function"
---
> **webExtensionPermissionKey**(`provider`): `string`

정의 위치: [packages/site-api/src/WebExtension.ts:514](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L514)

권한 동의 비교용 문자열을 만듭니다. 호스트·action handler·클립보드·DOM 사용 여부·설정 key를 정렬해 반영합니다. 문구·아이콘 같은 표시 변경만으로는 기존 동의를 무효화하지 않습니다.

## Parameters

### provider

[`WebExtensionProvider`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionProvider/)

## Returns

`string`
