---
title: "PluginConstructor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Plugin loader가 활성화마다 사용하는 생성자 계약입니다. 해당 활성화에 한정된 PluginContext를 받습니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/type-aliases/PluginConstructor.md"
symbolKind: "Type Alias"
---
> **PluginConstructor** = (`context`) => [`AbstractPlugin`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/classes/AbstractPlugin/)

정의 위치: [packages/site-api/src/Plugin.ts:188](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L188)

Plugin loader가 활성화마다 사용하는 생성자 계약입니다. 해당 활성화에 한정된 PluginContext를 받습니다.

## Parameters

### context

[`PluginContext`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginContext/)

## Returns

[`AbstractPlugin`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/classes/AbstractPlugin/)
