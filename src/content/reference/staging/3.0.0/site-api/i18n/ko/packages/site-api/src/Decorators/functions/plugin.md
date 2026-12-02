---
title: "plugin()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Decorators"
description: "Plugin 생성자에 메타데이터와 복사한 providerIds/panels 배열을 동결하여 저장합니다. 빈 id는 오류입니다. 활성화하지 않고 같은 생성자를 반환하며 id는 Plugin manifest와 일치해야 합니다."
displayPath: "Decorators"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Decorators/functions/plugin.md"
symbolKind: "Function"
---
> **plugin**(`metadata`): \<`T`\>(`target`) => `T`

정의 위치: [packages/site-api/src/Decorators.ts:49](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Decorators.ts#L49)

Plugin 생성자에 메타데이터와 복사한 providerIds/panels 배열을 동결하여 저장합니다. 빈 id는 오류입니다. 활성화하지 않고 같은 생성자를 반환하며 id는 Plugin manifest와 일치해야 합니다.

## Parameters

### metadata

[`PluginMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginMetadata/)

## Returns

\<`T`\>(`target`) => `T`
