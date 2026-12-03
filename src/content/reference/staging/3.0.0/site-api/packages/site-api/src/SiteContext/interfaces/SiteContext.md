---
title: "SiteContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site context contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteContext.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:281](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L281)

Describes the site context contract.

## Properties

### actions

> `readonly` **actions**: [`SiteActions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/"><code>SiteActions</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:295](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L295)

The actions value.

### browser?

> `readonly` `optional` **browser?**: [`SiteBrowser`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowser/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowser/"><code>SiteBrowser</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:289](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L289)

Available only with the network-interception permission.

***

### capabilities?

> `readonly` `optional` **capabilities?**: [`CapabilityRegistry`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityRegistry/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityRegistry/"><code>CapabilityRegistry</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:285](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L285)

Versioned services shared with attached Plugins, scoped to this activation.

***

### cookies?

> `readonly` `optional` **cookies?**: [`SiteCookieStore`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieStore/"><code>SiteCookieStore</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:299](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L299)

Available only to Providers that declare the cookies permission.

***

### externalBrowser

> `readonly` **externalBrowser**: [`SiteExternalBrowser`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteExternalBrowser/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteExternalBrowser/"><code>SiteExternalBrowser</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:297](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L297)

The external browser value.

***

### locale?

> `readonly` `optional` **locale?**: [`SiteLocaleContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLocaleContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLocaleContext/"><code>SiteLocaleContext</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:301](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L301)

Optional in Site API v1 for source compatibility.

***

### logger

> `readonly` **logger**: [`SiteLogger`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLogger/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLogger/"><code>SiteLogger</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:293](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L293)

The logger value.

***

### page?

> `readonly` `optional` **page?**: [`SitePagePipeline`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/"><code>SitePagePipeline</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:291](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L291)

Available only to Providers that declare the script-injection permission.

***

### videoEffects?

> `readonly` `optional` **videoEffects?**: [`VideoEffectsAPI`](/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectsAPI/"><code>VideoEffectsAPI</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:283](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L283)

Optional technically supported video-effect host, independent of site identity.

***

### viewer

> `readonly` **viewer**: [`SiteViewer`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteViewer/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteViewer/"><code>SiteViewer</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:287](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L287)

The viewer value.

## Methods

### openExternal()

> **openExternal**(`url`): `Promise`\<`void`\>

Defined in: [packages/site-api/src/SiteContext.ts:307](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L307)

Ask the host to open a permitted URL in the system browser. This transfers
navigation out of the embedded viewer; it does not share the Provider session or
complete an external login flow.

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`void`\>
