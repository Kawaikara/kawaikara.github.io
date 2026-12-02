---
title: "validateWebExtensionBrowserResult()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "브라우저 action 결과가 ok: true와 허용된 clipboard 문자열만 포함하는지 검사합니다. 클립보드 권한이 없거나 16384자를 넘으면 오류입니다. 임의 명령·코드를 실행하는 결과는 허용하지 않습니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/WebExtension/functions/validateWebExtensionBrowserResult.md"
symbolKind: "Function"
---
> **validateWebExtensionBrowserResult**(`value`, `clipboardAllowed`): `asserts value is { clipboard?: string; ok: true }`

정의 위치: [packages/site-api/src/WebExtension.ts:534](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L534)

브라우저 action 결과가 ok: true와 허용된 clipboard 문자열만 포함하는지 검사합니다. 클립보드 권한이 없거나 16384자를 넘으면 오류입니다. 임의 명령·코드를 실행하는 결과는 허용하지 않습니다.

## Parameters

### value

`unknown`

### clipboardAllowed

`boolean`

## Returns

`asserts value is { clipboard?: string; ok: true }`
