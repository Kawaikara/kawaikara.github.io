---
title: "FileDropResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Safe routing summary returned to the app-owned drop UI, without file paths."
displayPath: "Common/DragDrop"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/DragDrop/type-aliases/FileDropResult.md"
symbolKind: "Type Alias"
---
> **FileDropResult** = \{ `status`: `"opened"` \| `"unsupported"` \| `"busy"`; \} \| \{ `providers`: readonly `object`[]; `status`: `"selection-required"`; \}

Defined in: [src/Common/DragDrop.ts:2](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/DragDrop.ts#L2)

Safe routing summary returned to the app-owned drop UI, without file paths.

## Union Members

### Type Literal

\{ `status`: `"opened"` \| `"unsupported"` \| `"busy"`; \}

#### status

> `readonly` **status**: `"opened"` \| `"unsupported"` \| `"busy"`

Result of the completed or rejected handoff.

### Type Literal

\{ `providers`: readonly `object`[]; `status`: `"selection-required"`; \}

#### providers

> `readonly` **providers**: readonly `object`[]

Eligible owners, never automatically ordered as a priority list.

#### status

> `readonly` **status**: `"selection-required"`

No Provider has run; a future chooser must obtain explicit consent.
