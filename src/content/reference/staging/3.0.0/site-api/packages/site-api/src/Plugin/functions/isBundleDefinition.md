---
title: "isBundleDefinition()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Shallow discriminator for programmatic Bundle definitions. Checks kind, a nonempty providers array and a plugins array only. It does not validate nested manifests, permissions, versions or executable entries; never use it as an installation security check."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/functions/isBundleDefinition.md"
symbolKind: "Function"
---
> **isBundleDefinition**(`value`): `value is BundleDefinition`

Defined in: [packages/site-api/src/Plugin.ts:447](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L447)

Shallow discriminator for programmatic Bundle definitions. Checks kind, a
nonempty providers array and a plugins array only. It does not validate nested
manifests, permissions, versions or executable entries; never use it as an
installation security check.

## Parameters

### value

`unknown`

## Returns

`value is BundleDefinition`
