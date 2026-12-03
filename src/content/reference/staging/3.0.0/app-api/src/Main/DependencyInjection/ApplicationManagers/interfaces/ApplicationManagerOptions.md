---
title: "ApplicationManagerOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the application manager options contract."
displayPath: "Main/DependencyInjection/ApplicationManagers"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/DependencyInjection/ApplicationManagers/interfaces/ApplicationManagerOptions.md"
symbolKind: "Interface"
---
Defined in: [src/Main/DependencyInjection/ApplicationManagers.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/DependencyInjection/ApplicationManagers.ts#L65)

Describes the application manager options contract.

## Properties

### bundleDirectoryPath

> `readonly` **bundleDirectoryPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/DependencyInjection/ApplicationManagers.ts:67](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/DependencyInjection/ApplicationManagers.ts#L67)

The bundle directory path value.

### developmentStateFilePath

> `readonly` **developmentStateFilePath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/DependencyInjection/ApplicationManagers.ts:69](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/DependencyInjection/ApplicationManagers.ts#L69)

The development state file path value.

***

### logging

> `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/DependencyInjection/ApplicationManagers.ts:71](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/DependencyInjection/ApplicationManagers.ts#L71)

The logging value.

***

### preferenceFilePath

> `readonly` **preferenceFilePath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/DependencyInjection/ApplicationManagers.ts:73](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/DependencyInjection/ApplicationManagers.ts#L73)

The preference file path value.

***

### standardVideoLocations

> `readonly` **standardVideoLocations**: readonly [`StandardVideoLocation`](/api/staging/3.0.0/app/Main/Functional/Video/VideoLibrary/interfaces/StandardVideoLocation/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Video/VideoLibrary/interfaces/StandardVideoLocation/"><code>readonly StandardVideoLocation[]</code></a></span>

Defined in: [src/Main/DependencyInjection/ApplicationManagers.ts:77](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/DependencyInjection/ApplicationManagers.ts#L77)

The standard video locations value.

***

### videoLibraryFilePath

> `readonly` **videoLibraryFilePath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/DependencyInjection/ApplicationManagers.ts:75](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/DependencyInjection/ApplicationManagers.ts#L75)

The video library file path value.
