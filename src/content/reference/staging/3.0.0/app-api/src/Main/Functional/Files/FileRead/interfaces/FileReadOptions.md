---
title: "FileReadOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Constraints for reading untrusted local files. Schema and text encoding stay with the caller."
displayPath: "Main/Functional/Files/FileRead"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Files/FileRead/interfaces/FileReadOptions.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Files/FileRead.ts:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Files/FileRead.ts#L13)

Constraints for reading untrusted local files. Schema and text encoding stay with the caller.

## Properties

### maxBytes?

> `readonly` `optional` **maxBytes?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Files/FileRead.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Files/FileRead.ts#L15)

Maximum number of bytes; growing files are also bounded during the read.

### rejectSymbolicLinks?

> `readonly` `optional` **rejectSymbolicLinks?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Files/FileRead.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Files/FileRead.ts#L17)

Reject a symbolic link at the final path component. Parent ownership is checked by the domain.
