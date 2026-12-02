---
title: "ExternalLoginOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the external login options contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/ExternalLoginOptions.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L17)

Describes the external login options contract.

## Properties

### autoActivate?

> `readonly` `optional` **autoActivate?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L25)

Activate a login control once the temporary browser has rendered the
start page. This avoids asking the user to repeat the click that already
initiated external login in Kawaikara.

#### fallbackLabels?

> `readonly` `optional` **fallbackLabels?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

The fallback labels value.

#### selector

> `readonly` **selector**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The selector value.

### awaitBrowserCleanup?

> `readonly` `optional` **awaitBrowserCleanup?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:66](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L66)

Wait for the external browser process to close before restoring the viewer.

***

### completionUrlFlags?

> `readonly` `optional` **completionUrlFlags?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L34)

The completion URL flags value.

***

### completionUrlPattern

> `readonly` **completionUrlPattern**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L32)

A regular-expression source matched against the external page URL.

***

### cookieImportMode?

> `readonly` `optional` **cookieImportMode?**: `"preserve-source"` \| `"domain-scoped-https"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;preserve-source&quot; | &quot;domain-scoped-https&quot;</code></span>

Defined in: [packages/site-api/src/SiteContext.ts:64](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L64)

Cookie conversion used while importing the completed browser cookie jar.
`domain-scoped-https` matches the legacy main-branch behavior required by
services whose anti-bot cookies depend on Chromium's HTTPS source scope.

***

### cookieSettleMs?

> `readonly` `optional` **cookieSettleMs?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:68](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L68)

Milliseconds the captured cookie jar must remain unchanged before import.

***

### locale?

> `readonly` `optional` **locale?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:40](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L40)

Locale used by the temporary login view.

***

### replaceSessionCookies?

> `readonly` `optional` **replaceSessionCookies?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:52](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L52)

Replace every cookie in the target Electron Session with the completed
external browser's cookie jar. The external browser remains temporary;
no browser storage other than cookies is transferred.

***

### requiredCookies?

> `readonly` `optional` **requiredCookies?**: readonly [`SiteCookieMetadata`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieMetadata/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieMetadata/"><code>readonly SiteCookieMetadata[]</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:70](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L70)

Required unpartitioned name/domain cookies, checked before clearing existing site data.

***

### resetSessionOrigins?

> `readonly` `optional` **resetSessionOrigins?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:46](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L46)

HTTPS origins whose existing site data is cleared before the external
browser's cookies are imported. Use only for sites whose login state is
not safe to merge with an existing embedded-browser session.

***

### returnUrl?

> `readonly` `optional` **returnUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L36)

Viewer URL restored after the external login browser closes.

***

### seedSessionCookies?

> `readonly` `optional` **seedSessionCookies?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:58](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L58)

Seed the temporary external browser with the target Session's cookies.
Use only with a dedicated authentication profile. This preserves existing
accounts when a service opens an add-account flow.

***

### siteTitle?

> `readonly` `optional` **siteTitle?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L38)

Human-readable site name displayed by the temporary login view.

***

### startUrl

> `readonly` **startUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L19)

The start URL value.

***

### strictCookieSynchronization?

> `readonly` `optional` **strictCookieSynchronization?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:72](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L72)

Reject cookie write/verification failures instead of reporting login completion.
