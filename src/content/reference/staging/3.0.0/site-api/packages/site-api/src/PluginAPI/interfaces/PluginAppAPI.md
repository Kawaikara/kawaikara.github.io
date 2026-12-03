---
title: "PluginAppAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Narrow services; not an Electron BrowserWindow or App attachment target."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginAppAPI.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PluginAPI.ts:87](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L87)

Narrow services; not an Electron BrowserWindow or App attachment target.

## Properties

### locale?

> `readonly` `optional` **locale?**: [`SiteLocaleContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLocaleContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLocaleContext/"><code>SiteLocaleContext</code></a></span>

Defined in: [packages/site-api/src/PluginAPI.ts:93](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L93)

Main resolves locale; translation resources remain Bundle-owned.

### logger

> `readonly` **logger**: [`SiteLogger`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLogger/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLogger/"><code>SiteLogger</code></a></span>

Defined in: [packages/site-api/src/PluginAPI.ts:91](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L91)

App tags the logger with the Plugin id.

***

### videoEffects?

> `readonly` `optional` **videoEffects?**: [`VideoEffectsAPI`](/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectsAPI/"><code>VideoEffectsAPI</code></a></span>

Defined in: [packages/site-api/src/PluginAPI.ts:89](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L89)

Permission-filtered and lifetime-scoped video processing service.
