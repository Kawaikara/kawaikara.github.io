---
title: "summarizeLogText()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Bounds individual source lines while preserving surrounding error messages and stack frames. Plain diagnostic text is retained. Source excerpts are explicitly labelled, never promoted to runtime errors; no raw source sidecar is written by default."
displayPath: "Main/Functional/Logging/LogMessageSummary"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogMessageSummary/functions/summarizeLogText.md"
symbolKind: "Function"
---
> **summarizeLogText**(`value`): `string`

Defined in: [src/Main/Functional/Logging/LogMessageSummary.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogMessageSummary.ts#L15)

Bounds individual source lines while preserving surrounding error messages and stack frames.
Plain diagnostic text is retained. Source excerpts are explicitly labelled, never
promoted to runtime errors; no raw source sidecar is written by default.

## Parameters

### value

`string`

## Returns

`string`
