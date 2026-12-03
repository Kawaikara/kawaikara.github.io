---
title: "PluginContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Describes the plugin context contract."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/interfaces/PluginContext.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Plugin.ts:117](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L117)

Describes the plugin context contract.

## Properties

### actions

> `readonly` **actions**: [`PluginActionsAPI`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginActionsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginActionsAPI/"><code>PluginActionsAPI</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:127](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L127)

App-owned action routing.

### app

> `readonly` **app**: [`PluginAppAPI`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginAppAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginAppAPI/"><code>PluginAppAPI</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:119](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L119)

App services, excluding Electron and application managers.

***

### capabilities

> `readonly` **capabilities**: [`CapabilityRegistry`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityRegistry/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityRegistry/"><code>CapabilityRegistry</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:131](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L131)

Versioned services within this Provider lifetime.

***

### lifetime

> `readonly` **lifetime**: [`PluginLifetime`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginLifetime/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginLifetime/"><code>PluginLifetime</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:133](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L133)

Automatically cleaned registration and cancellation scope.

***

### network?

> `readonly` `optional` **network?**: [`PluginNetworkAPI`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginNetworkAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginNetworkAPI/"><code>PluginNetworkAPI</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:125](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L125)

Requires network-interception in both the Plugin-owning Bundle and target Provider.

***

### page?

> `readonly` `optional` **page?**: [`PluginPageAPI`](/api/staging/3.0.0/site-api/PluginAPI/type-aliases/PluginPageAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/type-aliases/PluginPageAPI/"><code>PluginPageAPI</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:123](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L123)

Page operations require script-injection in both the Plugin-owning Bundle and target Provider. Authority is revoked independently when this Plugin stops.

***

### provider

> `readonly` **provider**: [`SiteContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/) & `object`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/"><code>SiteContext &amp; object</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:135](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L135)

The provider value.

#### Type Declaration

##### metadata

> `readonly` **metadata**: [`ProviderMetadata`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/ProviderMetadata/"><code>ProviderMetadata</code></a></span>

The metadata value.

***

### settings

> `readonly` **settings**: [`PluginSettingsAPI`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginSettingsAPI/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginSettingsAPI/"><code>PluginSettingsAPI</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:129](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L129)

Only settings declared by this Plugin are exposed.
