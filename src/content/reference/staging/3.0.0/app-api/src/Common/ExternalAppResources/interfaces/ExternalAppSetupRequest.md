---
title: "ExternalAppSetupRequest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Trusted Main-to-overlay request. Presentation does not grant executable or installer authority."
displayPath: "Common/ExternalAppResources"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/ExternalAppResources/interfaces/ExternalAppSetupRequest.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalAppResources.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalAppResources.ts#L18)

Trusted Main-to-overlay request. Presentation does not grant executable or installer authority.

## Properties

### appId

> `readonly` **appId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppResources.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalAppResources.ts#L22)

App selected by the Provider's trusted adapter.

### distributionUrl?

> `readonly` `optional` **distributionUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppResources.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalAppResources.ts#L20)

Registered Provider distribution source, resolved by Main.

***

### providerId

> `readonly` **providerId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppResources.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalAppResources.ts#L24)

Provider that initiated the request.

***

### sourceUrl

> `readonly` **sourceUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppResources.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalAppResources.ts#L26)

Already validated source passed back through the normal permission boundary on retry.
