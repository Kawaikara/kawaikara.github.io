---
title: "listLogGroups()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Lists the safely readable external log groups."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogRepository/functions/listLogGroups.md"
symbolKind: "Function"
---
> **listLogGroups**(`state`): `Promise`\<[`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]\>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:71](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogRepository.ts#L71)

Lists the safely readable external log groups.

## Parameters

### state

[`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)

## Returns

`Promise`\<[`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]\>
