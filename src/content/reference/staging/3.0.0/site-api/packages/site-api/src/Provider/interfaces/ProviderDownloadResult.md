---
title: "ProviderDownloadResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Provider-selected application and the outcome used by the desktop's setup UI."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderDownloadResult.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:619](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L619)

Provider-selected application and the outcome used by the desktop's setup UI.

## Properties

### appId

> `readonly` **appId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:621](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L621)

Selected application, including when not installed.

### result

> `readonly` **result**: [`ExternalAppResult`](/api/staging/3.0.0/site-api/ExternalApps/type-aliases/ExternalAppResult/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ExternalApps/type-aliases/ExternalAppResult/"><code>ExternalAppResult</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:623](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L623)

Handoff or action dispatch outcome.
