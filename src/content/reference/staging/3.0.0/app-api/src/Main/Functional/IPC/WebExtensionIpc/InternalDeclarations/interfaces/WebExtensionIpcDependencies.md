---
title: "WebExtensionIpcDependencies"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Dependencies used by webextension IPC only."
displayPath: "Main/Functional/IPC/WebExtensionIpc/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/IPC/WebExtensionIpc/InternalDeclarations/interfaces/WebExtensionIpcDependencies.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/WebExtensionIpc.ts:7](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/WebExtensionIpc.ts#L7)

Dependencies used by webextension IPC only.

## Properties

### getWebExtension

> `readonly` **getWebExtension**: () => [`WebExtensionManager`](/api/staging/3.0.0/app/Main/Manager/WebExtensionManager/classes/WebExtensionManager/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/WebExtensionManager/classes/WebExtensionManager/"><code>() =&gt; WebExtensionManager | undefined</code></a></span>

Defined in: [src/Main/Functional/IPC/WebExtensionIpc.ts:9](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/IPC/WebExtensionIpc.ts#L9)

Resolves the optional bridge when a request arrives.

#### Returns

[`WebExtensionManager`](/api/staging/3.0.0/app/Main/Manager/WebExtensionManager/classes/WebExtensionManager/) \| `undefined`
