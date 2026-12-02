---
title: "buildBundleProjectRevision()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Development"
description: "Builds one immutable revision. The caller activates it only after validation."
displayPath: "Development/BundleProjectBuilder"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Development/BundleProjectBuilder/functions/buildBundleProjectRevision.md"
symbolKind: "Function"
---
> **buildBundleProjectRevision**(`config`, `outputPath?`): `Promise`\<[`BundleDevelopmentBuildResult`](/api/staging/3.0.0/app/Development/BundleProjectBuilder/interfaces/BundleDevelopmentBuildResult/)\>

Defined in: [src/Development/BundleProjectBuilder.ts:32](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Development/BundleProjectBuilder.ts#L32)

Builds one immutable revision. The caller activates it only after validation.

## Parameters

### config

[`ResolvedBundleProjectConfig`](/api/staging/3.0.0/app/Development/BundleProjectConfig/interfaces/ResolvedBundleProjectConfig/)

### outputPath?

`string` = `config.outputPath`

## Returns

`Promise`\<[`BundleDevelopmentBuildResult`](/api/staging/3.0.0/app/Development/BundleProjectBuilder/interfaces/BundleDevelopmentBuildResult/)\>
