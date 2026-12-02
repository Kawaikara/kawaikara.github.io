---
title: "installEditableFocusReporter()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Preload"
description: "Reports editing independently from optional remote-page Tab ownership."
displayPath: "Preload/EditableFocus"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Preload/EditableFocus/functions/installEditableFocusReporter.md"
symbolKind: "Function"
---
> **installEditableFocusReporter**(`preservePageTabNavigation?`): `void`

Defined in: [src/Preload/EditableFocus.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Preload/EditableFocus.ts#L10)

Reports editing independently from optional remote-page Tab ownership.

## Parameters

### preservePageTabNavigation?

`boolean` = `false`

Enables control traversal and Escape release only for remote pages.

## Returns

`void`

## Remarks

Escape releases Tab even if a page immediately restores focus. A pointer interaction
or another non-Tab key starts a new interaction. No keyboard event is consumed here.
