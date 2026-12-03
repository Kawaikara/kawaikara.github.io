---
title: "isBundleDefinition()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Shallow discriminator for programmatic Bundle definitions. Checks kind and providers/plugins arrays with at least one entry between them. Does not validate nested manifests, permissions, versions or executable entries; never use it as an installation security check."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/functions/isBundleDefinition.md"
symbolKind: "Function"
---
> **isBundleDefinition**(`value`): `value is BundleDefinition`

Defined in: [packages/site-api/src/Plugin.ts:450](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L450)

Shallow discriminator for programmatic Bundle definitions. Checks kind and
providers/plugins arrays with at least one entry between them. Does not validate
nested manifests, permissions, versions or executable entries; never use it as an
installation security check.

## Parameters

### value

`unknown`

## Returns

`value is BundleDefinition`
