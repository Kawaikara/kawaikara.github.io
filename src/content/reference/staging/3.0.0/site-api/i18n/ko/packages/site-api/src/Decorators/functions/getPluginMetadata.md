---
title: "getPluginMetadata()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Decorators"
description: "@plugin이 생성자에 저장한 메타데이터를 읽고 표시가 없으면 undefined를 반환합니다. manifest 검증이나 Plugin 활성화는 수행하지 않습니다."
displayPath: "Decorators"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Decorators/functions/getPluginMetadata.md"
symbolKind: "Function"
---
> **getPluginMetadata**(`target`): [`PluginMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginMetadata/) \| `undefined`

정의 위치: [packages/site-api/src/Decorators.ts:78](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Decorators.ts#L78)

@plugin이 생성자에 저장한 메타데이터를 읽고 표시가 없으면 undefined를 반환합니다. manifest 검증이나 Plugin 활성화는 수행하지 않습니다.

## Parameters

### target

[`PluginConstructor`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/PluginConstructor/)

## Returns

[`PluginMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginMetadata/) \| `undefined`
