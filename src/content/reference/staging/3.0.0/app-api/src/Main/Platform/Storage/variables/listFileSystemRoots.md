---
title: "listFileSystemRoots"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Enumerate accessible filesystem roots."
displayPath: "Main/Platform/Storage"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Platform/Storage/variables/listFileSystemRoots.md"
symbolKind: "Variable"
---
> `const` **listFileSystemRoots**: () => `Promise`\<`string`[]\> = `implementation.listFileSystemRoots`

Defined in: [src/Main/Platform/Storage.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/Storage.ts#L36)

Enumerate accessible filesystem roots.

Enumerate accessible filesystem roots; Linux mount discovery is not implemented.

## Returns

`Promise`\<`string`[]\>
