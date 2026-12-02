---
title: "ExternalAppCallback"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Per-invocation callback capability. Never persist or expose it to a renderer."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppCallback.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:92](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L92)

Per-invocation callback capability. Never persist or expose it to a renderer.

## Properties

### callbackUrl

> `readonly` **callbackUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:96](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L96)

Authenticated loopback event endpoint; append /host for host operations.

### requestId

> `readonly` **requestId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:94](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L94)

Opaque request correlation identity.

***

### token

> `readonly` **token**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:98](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L98)

Secret bearer credential scoped to this invocation.
