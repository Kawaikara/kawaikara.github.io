---
title: "resolveProviderAddress()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Resolves an address to the most specific registered Provider host."
displayPath: "Main/Functional/Bundle/Provider/ProviderAddress"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderAddress/functions/resolveProviderAddress.md"
symbolKind: "Function"
---
> **resolveProviderAddress**(`value`, `providers`): [`ResolvedSiteAddress`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/ResolvedSiteAddress/) \| `undefined`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderAddress.ts:23](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderAddress.ts#L23)

Resolves an address to the most specific registered Provider host.

## Parameters

### value

`string`

User address or kawaikara://open URL containing exactly one url parameter.
Input is trimmed and limited to 16,384 characters before parsing.

### providers

`Iterable`\<[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)\>

Registrations whose declared address hosts are eligible matches.

## Returns

[`ResolvedSiteAddress`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/ResolvedSiteAddress/) \| `undefined`

A Provider ID and normalized HTTPS URL, or undefined for malformed,
unsupported, credential-bearing, explicit non-default-port or unmatched addresses.

## Remarks

The longest matching host wins; subdomains must match at a dot boundary.
Parsing failure is an ordinary unresolved result, not an exception. This function
performs no navigation, network request or Provider activation.
