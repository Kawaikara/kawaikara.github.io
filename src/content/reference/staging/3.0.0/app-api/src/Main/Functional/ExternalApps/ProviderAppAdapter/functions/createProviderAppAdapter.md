---
title: "createProviderAppAdapter()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/ExternalApps/ProviderAppAdapter.ts:54"
displayPath: "Main/Functional/ExternalApps/ProviderAppAdapter"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/ExternalApps/ProviderAppAdapter/functions/createProviderAppAdapter.md"
symbolKind: "Function"
---
> **createProviderAppAdapter**(`integration`, `callbacks`, `development?`): [`ExternalAppAdapter`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/)

Defined in: [src/Main/Functional/ExternalApps/ProviderAppAdapter.ts:54](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/ExternalApps/ProviderAppAdapter.ts#L54)

Supplies native transport to a Bundle-owned protocol adapter.

## Parameters

### integration

[`ExternalAppIntegration`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppIntegration/)

Validated Provider code and its app-owned declaration.

### callbacks

[`ExternalAppCallbackServer`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/classes/ExternalAppCallbackServer/)

Shared authenticated resource/event transport.

### development?

[`DevelopmentConnection`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/)

Optional isolated development handoff; never falls back to native launch.

## Returns

[`ExternalAppAdapter`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/)

Generic registry adapter whose actions and event semantics remain Provider-owned.
