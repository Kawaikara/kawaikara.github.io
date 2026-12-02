---
title: "SiteNavigationState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the active site's bounded navigation state."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/interfaces/SiteNavigationState.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1206](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1206)

Describes the active site's bounded navigation state.

## Properties

### canGoBack

> `readonly` **canGoBack**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:1208](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1208)

Whether the active site can move to an earlier in-site entry.

### canGoForward

> `readonly` **canGoForward**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:1210](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1210)

Whether the active site can move to a later in-site entry.
