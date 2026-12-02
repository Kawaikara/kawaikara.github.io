---
title: "ExternalAppCallbackOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Invocation-scoped resources and app-specific callback behavior."
displayPath: "Main/Functional/ExternalApps/ExternalAppCallbackServer"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppCallbackServer/interfaces/ExternalAppCallbackOptions.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:60](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L60)

Invocation-scoped resources and app-specific callback behavior.

## Properties

### host?

> `readonly` `optional` **host?**: [`ExternalAppHost`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppHost/"><code>ExternalAppHost</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:62](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L62)

Permission-checked resources; omit for an app that needs no host access.

### onEvent?

> `readonly` `optional` **onEvent?**: [`ExternalAppCallbackEventHandler`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/type-aliases/ExternalAppCallbackEventHandler/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/type-aliases/ExternalAppCallbackEventHandler/"><code>ExternalAppCallbackEventHandler</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:64](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L64)

Optional event receiver; event delivery is rejected when omitted.
