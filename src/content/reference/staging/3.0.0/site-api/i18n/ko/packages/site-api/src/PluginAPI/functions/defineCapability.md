---
title: "defineCapability()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "메서드로만 구성된 서비스 계약 token을 만듭니다. 빈 id나 1 이상 정수가 아닌 version은 오류이며 결과는 동결됩니다. 실제 구현은 등록하지 않으므로 capabilities.provide를 별도로 호출해야 합니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/functions/defineCapability.md"
symbolKind: "Function"
---
> **defineCapability**\<`T`\>(`id`, `version`): [`CapabilityToken`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityToken/)\<`T`\>

정의 위치: [packages/site-api/src/PluginAPI.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L26)

메서드로만 구성된 서비스 계약 token을 만듭니다. 빈 id나 1 이상 정수가 아닌 version은 오류이며 결과는 동결됩니다. 실제 구현은 등록하지 않으므로 capabilities.provide를 별도로 호출해야 합니다.

## Type Parameters

### T

`T` *extends* `object`

## Parameters

### id

`string`

### version

`number`

## Returns

[`CapabilityToken`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityToken/)\<`T`\>
