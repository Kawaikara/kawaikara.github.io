---
title: "ExternalAppSettingsState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Settings snapshot of registered applications and the next approval prompt."
displayPath: "Common/ExternalApps"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/ExternalApps/interfaces/ExternalAppSettingsState.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalApps.ts:60](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L60)

Settings snapshot of registered applications and the next approval prompt.

## Properties

### approval?

> `readonly` `optional` **approval?**: [`ExternalAppApproval`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppApproval/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppApproval/"><code>ExternalAppApproval</code></a></span>

Defined in: [src/Common/ExternalApps.ts:80](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L80)

At most one prompt is shown; concurrent requests are serialized.

### connectionAutomatic?

> `readonly` `optional` **connectionAutomatic?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/ExternalApps.ts:64](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L64)

Development-only liveness; absent in installed production applications.

***

### connectionCandidates?

> `readonly` `optional` **connectionCandidates?**: readonly `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>readonly object[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:66](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L66)

The connection candidates value.

***

### descriptors?

> `readonly` `optional` **descriptors?**: readonly [`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/"><code>readonly ExternalAppDescriptor[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:89](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L89)

Available adapter declarations, containing no executable code or resource values.

***

### development?

> `readonly` `optional` **development?**: readonly `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>readonly object[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:73](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L73)

The development value.

***

### icons?

> `readonly` `optional` **icons?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [src/Common/ExternalApps.ts:62](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L62)

Validated cached PNG data URLs; no remote fetches in the Renderer.

***

### providers?

> `readonly` `optional` **providers?**: readonly [`ExternalAppProvider`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/) & `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/"><code>readonly ExternalAppProvider &amp; object[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:84](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L84)

Current Provider declarations; absent/unloaded Providers have no editable access.

***

### registrations

> `readonly` **registrations**: readonly [`ExternalAppRegistration`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/"><code>readonly ExternalAppRegistration[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:82](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L82)

Finalized registrations only.
