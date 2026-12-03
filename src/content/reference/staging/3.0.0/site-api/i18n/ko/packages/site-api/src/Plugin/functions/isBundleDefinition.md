---
title: "isBundleDefinition()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "코드로 구성한 Bundle을 얕게 판별합니다. kind와 providers/plugins 배열을 확인하며 두 배열 중 하나에는 항목이 있어야 합니다. 내부 manifest·권한·버전·진입 파일은 검증하지 않으므로 설치 보안 검사에 사용하면 안 됩니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/functions/isBundleDefinition.md"
symbolKind: "Function"
---
> **isBundleDefinition**(`value`): `value is BundleDefinition`

정의 위치: [packages/site-api/src/Plugin.ts:450](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L450)

코드로 구성한 Bundle을 얕게 판별합니다. kind와 providers/plugins 배열을 확인하며 두 배열 중 하나에는 항목이 있어야 합니다. 내부 manifest·권한·버전·진입 파일은 검증하지 않으므로 설치 보안 검사에 사용하면 안 됩니다.

## Parameters

### value

`unknown`

## Returns

`value is BundleDefinition`
