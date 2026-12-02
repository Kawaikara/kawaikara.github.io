---
title: "readRecord()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads bounded same-user private records. Missing records are normal; unsafe records fail closed."
displayPath: "Main/Functional/ExternalApps/LocalConnectionRecords"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/LocalConnectionRecords/functions/readRecord.md"
symbolKind: "Function"
---
> **readRecord**(`file`): `Promise`\<`Record`\<`string`, `unknown`\> \| `undefined`\>

Defined in: [src/Main/Functional/ExternalApps/LocalConnectionRecords.ts:31](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/LocalConnectionRecords.ts#L31)

Reads bounded same-user private records. Missing records are normal; unsafe records fail closed.

## Parameters

### file

`string`

## Returns

`Promise`\<`Record`\<`string`, `unknown`\> \| `undefined`\>
