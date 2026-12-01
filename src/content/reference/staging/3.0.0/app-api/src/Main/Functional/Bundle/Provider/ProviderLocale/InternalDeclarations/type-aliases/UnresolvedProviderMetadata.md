---
title: "UnresolvedProviderMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Bundle/Provider/ProviderLocale.ts:13"
displayPath: "Main/Functional/Bundle/Provider/ProviderLocale/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderLocale/InternalDeclarations/type-aliases/UnresolvedProviderMetadata.md"
symbolKind: "Type Alias"
---
> **UnresolvedProviderMetadata** = `Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/), `"menu"` \| `"shortcut"` \| `"settings"`\> & `Required`\<`Pick`\<[`ProviderDecoratorMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderDecoratorMetadata/), `"menu"`\>\> & `Pick`\<[`ProviderDecoratorMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderDecoratorMetadata/), `"shortcut"` \| `"settings"`\>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderLocale.ts:13](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/Provider/ProviderLocale.ts#L13)

Defines the unresolved provider metadata type.
