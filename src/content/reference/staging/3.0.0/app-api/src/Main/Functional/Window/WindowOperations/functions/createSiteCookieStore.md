---
title: "createSiteCookieStore()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/WindowOperations.ts:228"
displayPath: "Main/Functional/Window/WindowOperations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/WindowOperations/functions/createSiteCookieStore.md"
symbolKind: "Function"
---
> **createSiteCookieStore**(`siteSession`, `requireActive?`): [`SiteCookieStore`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieStore/)

Defined in: [src/Main/Functional/Window/WindowOperations.ts:228](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/WindowOperations.ts#L228)

Creates the site cookie store.

## Parameters

### siteSession

`Session`

### requireActive?

() => `void`

Revalidates ownership after asynchronous reads before mutating a shared Session.

## Returns

[`SiteCookieStore`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieStore/)
