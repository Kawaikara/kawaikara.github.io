---
title: "serializePageInjection()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "독립적으로 실행 가능한 함수를 page.execute 또는 page.register에 전달할 JavaScript 호출 문자열로 만듭니다. 실행은 하지 않습니다. 클로저와 import는 전달되지 않으므로 DOM 의존성은 페이지 안에서 해결해야 합니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteUtilities/functions/serializePageInjection.md"
symbolKind: "Function"
---
> **serializePageInjection**(`entryPoint`): `string`

정의 위치: [packages/site-api/src/SiteUtilities.ts:160](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteUtilities.ts#L160)

독립적으로 실행 가능한 함수를 page.execute 또는 page.register에 전달할 JavaScript 호출 문자열로 만듭니다. 실행은 하지 않습니다. 클로저와 import는 전달되지 않으므로 DOM 의존성은 페이지 안에서 해결해야 합니다.

## Parameters

### entryPoint

() => `unknown`

## Returns

`string`
