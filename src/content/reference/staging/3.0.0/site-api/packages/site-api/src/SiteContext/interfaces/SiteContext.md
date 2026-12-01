---
title: "SiteContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:220"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteContext.md"
symbolKind: "Interface"
---
Describes the site context contract.

## Properties

### actions

> `readonly` **actions**: [`SiteActions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/"><code>SiteActions</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:234](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L234)

The actions value.

### browser?

> `readonly` `optional` **browser?**: [`SiteBrowser`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowser/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowser/"><code>SiteBrowser</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:228](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L228)

Available only with the network-interception permission.

***

### capabilities?

> `readonly` `optional` **capabilities?**: [`CapabilityRegistry`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityRegistry/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityRegistry/"><code>CapabilityRegistry</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:224](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L224)

Versioned services shared with attached Plugins, scoped to this activation.

***

### cookies?

> `readonly` `optional` **cookies?**: [`SiteCookieStore`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieStore/"><code>SiteCookieStore</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:238](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L238)

Available only to Providers that declare the cookies permission.

***

### externalBrowser

> `readonly` **externalBrowser**: [`SiteExternalBrowser`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteExternalBrowser/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteExternalBrowser/"><code>SiteExternalBrowser</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:236](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L236)

The external browser value.

***

### locale?

> `readonly` `optional` **locale?**: [`SiteLocaleContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLocaleContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLocaleContext/"><code>SiteLocaleContext</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:240](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L240)

Optional in Site API v1 for source compatibility.

***

### logger

> `readonly` **logger**: [`SiteLogger`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLogger/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLogger/"><code>SiteLogger</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:232](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L232)

The logger value.

***

### page?

> `readonly` `optional` **page?**: [`SitePagePipeline`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/"><code>SitePagePipeline</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:230](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L230)

Available only to Providers that declare the script-injection permission.

***

### videoEffects?

> `readonly` `optional` **videoEffects?**: [`VideoEffectsAPI`](/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectsAPI/"><code>VideoEffectsAPI</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:222](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L222)

Optional technically supported video-effect host, independent of site identity.

***

### viewer

> `readonly` **viewer**: [`SiteViewer`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteViewer/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteViewer/"><code>SiteViewer</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:226](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L226)

The viewer value.

## Methods

### openExternal()

> **openExternal**(`url`): `Promise`\<`void`\>

Defined in: [packages/site-api/src/SiteContext.ts:242](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L242)

Opens the external.

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`void`\>
