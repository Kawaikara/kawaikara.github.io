---
title: "WebExtensionInvocation"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Desktop-only request delivered to a third-party Provider handler."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionInvocation.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/WebExtension.ts:130](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L130)

Desktop-only request delivered to a third-party Provider handler.

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:132](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L132)

Validated Provider-local action identity.

### settings

> `readonly` **settings**: `Readonly`\<`Record`\<`string`, `boolean`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, boolean&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:136](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L136)

Values selected in this Provider's browser settings.

***

### url

> `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:134](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L134)

Browser-derived URL validated against the Provider domains.
