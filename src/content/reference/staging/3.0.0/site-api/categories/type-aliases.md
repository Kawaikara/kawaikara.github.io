---
title: "Type Aliases"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · categories"
description: "Modules and symbols in the Type Aliases area of Site API. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/type-aliases"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "categories/type-aliases.md"
symbolKind: "Reference"
---
## Type Aliases

- [BundleReleaseChannel](/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleReleaseChannel/) — Defines the bundle release channel type.
- [BundleUpdateDefinition](/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleUpdateDefinition/) — Validated runtime form of Bundle update metadata.
- [BundleUpdateManifest](/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleUpdateManifest/) — Update metadata stored in the top-level Bundle manifest.
- [BundleUpdateResolver](/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleUpdateResolver/) — Defines the bundle update resolver type.
- [ExternalAppPermissionKind](/api/staging/3.0.0/site-api/ExternalApps/type-aliases/ExternalAppPermissionKind/) — Kawaikara-owned resources an external adapter may request.
- [ExternalAppResult](/api/staging/3.0.0/site-api/ExternalApps/type-aliases/ExternalAppResult/) — Acceptance means handed off to the application, not completion of its background job.
- [ExternalLoginResult](/api/staging/3.0.0/site-api/SiteContext/type-aliases/ExternalLoginResult/) — Defines the external login result type.
- [FileDropScope](/api/staging/3.0.0/site-api/DragDrop/type-aliases/FileDropScope/) — Where a registered Provider accepts an OS file drop.
- [NewWindowPolicy](/api/staging/3.0.0/site-api/SiteContext/type-aliases/NewWindowPolicy/) — Defines the new window policy type.
- [PluginConstructor](/api/staging/3.0.0/site-api/Plugin/type-aliases/PluginConstructor/) — Constructor used by the Plugin loader for each activation; receives only that activation’s scoped PluginContext.
- [PluginPageAPI](/api/staging/3.0.0/site-api/PluginAPI/type-aliases/PluginPageAPI/) — A Plugin cannot dispose its Provider's page pipeline.
- [PluginViewPanelContent](/api/staging/3.0.0/site-api/Provider/type-aliases/PluginViewPanelContent/) — Defines the plugin view panel content type.
- [ProviderConstructor()](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderConstructor/) — Constructor accepted by the Provider loader, plus optional static integrations that can run without opening a viewer. Instance creation receives the host-owned SiteContext.
- [ProviderDecoratorMetadata](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderDecoratorMetadata/) — Code-owned Provider descriptors. Keep installation/discovery metadata in the manifest; settings and site-specific runtime policy belong here, with translated copy imported from the Provider's locale resource.
- [ProviderLocaleResource](/api/staging/3.0.0/site-api/Locale/type-aliases/ProviderLocaleResource/) — Defines the provider locale resource type.
- [ProviderLocalizedText](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/) — Defines the provider localized text type.
- [ProviderManifestDescriptors](/api/staging/3.0.0/site-api/Plugin/type-aliases/ProviderManifestDescriptors/) — Defines the provider manifest descriptors type.
- [ProviderSettingDescriptor](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettingDescriptor/) — Supported Provider and Plugin preference controls.
- [ProviderSettings](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/) — Defines the provider settings type.
- [ProviderSettingValue](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettingValue/) — Defines the provider setting value type.
- [ShortFormVideoAction](/api/staging/3.0.0/site-api/ShortFormVideo/type-aliases/ShortFormVideoAction/) — Defines the short form video action type.
- [ShortFormVideoCommand](/api/staging/3.0.0/site-api/ShortFormVideo/type-aliases/ShortFormVideoCommand/) — Defines the short form video command type.
- [SitePageFrameScope](/api/staging/3.0.0/site-api/SiteContext/type-aliases/SitePageFrameScope/) — Defines the site page frame scope type.
- [SitePagePhase](/api/staging/3.0.0/site-api/SiteContext/type-aliases/SitePagePhase/) — Defines the site page phase type.
- [SitePermission](/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/) — Defines the site permission type.
- [SiteRequestHeaders](/api/staging/3.0.0/site-api/Provider/type-aliases/SiteRequestHeaders/) — Defines the site request headers type.
- [WebExtensionAction](/api/staging/3.0.0/site-api/WebExtension/type-aliases/WebExtensionAction/) — Provider-local action identity; executable handlers remain in Kawaikara.
