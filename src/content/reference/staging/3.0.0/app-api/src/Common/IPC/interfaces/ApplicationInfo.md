---
title: "ApplicationInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Main-resolved application information."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/ApplicationInfo.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:564](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L564)

Main-resolved application information.

## Properties

### arch

> `readonly` **arch**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:584](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L584)

The arch value.

### buildChannel

> `readonly` **buildChannel**: [`ReleaseChannel`](/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/"><code>ReleaseChannel</code></a></span>

Defined in: [src/Common/IPC.ts:586](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L586)

The build channel value.

***

### canConfigureDefaultVideoApp?

> `readonly` `optional` **canConfigureDefaultVideoApp?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:568](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L568)

Absent on other OSes; false for unpackaged Windows runs.

***

### chromeVersion

> `readonly` **chromeVersion**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:580](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L580)

The chrome version value.

***

### dataLocation?

> `readonly` `optional` **dataLocation?**: [`ApplicationDataLocation`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationDataLocation/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationDataLocation/"><code>ApplicationDataLocation</code></a></span>

Defined in: [src/Common/IPC.ts:570](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L570)

Omitted entirely on macOS and other unsupported platforms.

***

### electronVersion

> `readonly` **electronVersion**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:578](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L578)

The Electron version value.

***

### metadata?

> `readonly` `optional` **metadata?**: [`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/"><code>ApplicationLogMetadata</code></a></span>

Defined in: [src/Common/IPC.ts:566](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L566)

Current session metadata shared with the diagnostic viewer.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:572](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L572)

The name value.

***

### platform

> `readonly` **platform**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:582](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L582)

The platform value.

***

### siteApiVersion

> `readonly` **siteApiVersion**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:576](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L576)

The site API version value.

***

### updateChannelLocked

> `readonly` **updateChannelLocked**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:588](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L588)

Whether the update channel locked option is enabled.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:574](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L574)

The version value.
