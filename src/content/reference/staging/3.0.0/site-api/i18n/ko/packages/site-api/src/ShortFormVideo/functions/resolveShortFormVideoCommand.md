---
title: "resolveShortFormVideoCommand()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "표준 숏폼 action 네 가지를 previous, next, announce, ban 명령으로 변환합니다. 다른 handler가 처리할 수 있도록 알 수 없는 action에는 undefined를 반환합니다."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ShortFormVideo/functions/resolveShortFormVideoCommand.md"
symbolKind: "Function"
---
> **resolveShortFormVideoCommand**(`action`): [`ShortFormVideoCommand`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/type-aliases/ShortFormVideoCommand/) \| `undefined`

정의 위치: [packages/site-api/src/ShortFormVideo.ts:76](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L76)

표준 숏폼 action 네 가지를 previous, next, announce, ban 명령으로 변환합니다. 다른 handler가 처리할 수 있도록 알 수 없는 action에는 undefined를 반환합니다.

## Parameters

### action

`string`

## Returns

[`ShortFormVideoCommand`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/type-aliases/ShortFormVideoCommand/) \| `undefined`
