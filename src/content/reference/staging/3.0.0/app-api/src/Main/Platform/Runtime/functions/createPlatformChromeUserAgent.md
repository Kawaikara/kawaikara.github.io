---
title: "createPlatformChromeUserAgent()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Platform/Runtime.ts:34"
displayPath: "Main/Platform/Runtime"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Platform/Runtime/functions/createPlatformChromeUserAgent.md"
symbolKind: "Function"
---
> **createPlatformChromeUserAgent**(`chromeVersion`, `platform`): `string`

Defined in: [src/Main/Platform/Runtime.ts:34](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Platform/Runtime.ts#L34)

Creates a reduced Chrome user agent for the platform Electron actually runs on.

## Parameters

### chromeVersion

`string`

Electron's Chromium version, such as `process.versions.chrome`.

### platform

`Platform`

The Node.js platform identifier.

## Returns

`string`

A Chrome-style UA without Electron or application product tokens.
