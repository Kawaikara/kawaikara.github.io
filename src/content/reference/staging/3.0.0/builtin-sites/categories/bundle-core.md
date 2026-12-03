---
title: "Bundle Core"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · categories"
description: "Modules and symbols in the Bundle Core area of Built-in Sites. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/bundle-core"
section: "builtin-sites"
sourceRef: "549a353"
sourcePath: "categories/bundle-core.md"
symbolKind: "Reference"
---
## Classes

- [AbstractPlugin](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/) — Base class for an optional feature attached to an active Provider. Kawaikara constructs the Plugin with a scoped context, invokes activate(), and revokes its authority before cleanup on disable or Provider retirement.
- [AbstractProvider](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/) — Owns one active site integration. Kawaikara supplies its context, applies initial settings, calls load(), and calls unload() when retiring the instance. Override policies rather than manipulating Electron windows.
- [DisposableStore](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/) — Owns a set of disposable resources. clear() releases current entries while allowing reuse; dispose() permanently closes the store and makes later additions dispose immediately.

## Interfaces

- [BundleBrowserProfileDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/BundleBrowserProfileDescriptor/) — A persistent browser profile declared by one Bundle.
- [BundleDefinition](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/BundleDefinition/) — The installable extension unit. Contains Providers, root Plugins, or both; at least one is required. Root Plugins can extend Providers from other Bundles through providerIds, or apply to all Providers when no targets are declared.
- [BundleLocaleDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/BundleLocaleDescriptor/) — Describes the bundle locale descriptor contract.
- [BundleUpdateContext](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/BundleUpdateContext/) — Values provided to a trusted Bundle update resolver when Update is clicked.
- [CapabilityRegistry](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/CapabilityRegistry/) — Share contracts, never concrete Provider or Plugin class references.
- [CapabilityToken\](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/CapabilityToken/) — A versioned, typed contract shared within one active Provider instance.
- [Disposable](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/) — A resource registration whose dispose() releases owned listeners, timers or other handles. Implementations should tolerate repeated disposal.
- [ExternalAppAction](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppAction/) — An adapter-owned function, with no built-in media/download semantics.
- [ExternalAppCallback](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppCallback/) — Per-invocation callback capability. Never persist or expose it to a renderer.
- [ExternalAppDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppDescriptor/) — Registration declaration supplied by an external app's trusted transport adapter.
- [ExternalAppInfo](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppInfo/) — Public installation and registration snapshot, without native paths or secret data.
- [ExternalAppIntegration](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppIntegration/) — Provider-owned adapter for an external application's protocol. The host supplies discovery, native launch, callbacks and resource permissions. Only code shipped in the loaded Bundle implements this contract; manifests never supply executable code.
- [ExternalAppLaunchContext](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppLaunchContext/) — Permission-checked resources available while preparing an application handoff.
- [ExternalAppPermission](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppPermission/) — One independently approvable resource access declaration supplied by an adapter.
- [ExternalAppRequest](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppRequest/) — Opaque adapter-owned call; the manager does not interpret application parameters.
- [ExternalApps](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalApps/) — Narrow Provider-facing facade, with no registration, installer or executable authority.
- [ExternalLoginOptions](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalLoginOptions/) — Describes the external login options contract.
- [PictureInPictureDomSubtitleOptions](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/) — Optional convenience adapter for DOM captions; custom controllers need not use it.
- [PictureInPictureSubtitleAlignment](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleAlignment/) — Provider-owned placement; omitted axes retain the App's default alignment.
- [PictureInPictureSubtitleController](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) — A Provider-owned adapter, created once per active PiP player frame.
- [PluginActionsAPI](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginActionsAPI/) — Explicit namespaced action IDs; duplicate owners are rejected.
- [PluginAppAPI](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginAppAPI/) — Narrow services; not an Electron BrowserWindow or App attachment target.
- [PluginContext](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/) — Describes the plugin context contract.
- [PluginDefinition](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginDefinition/) — Describes the plugin definition contract.
- [PluginLifetime](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginLifetime/) — App revokes authority before asynchronous Plugin cleanup.
- [PluginManifest](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginManifest/) — Filesystem metadata owned by one Plugin directory.
- [PluginMetadata](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/PluginMetadata/) — Describes the plugin metadata contract.
- [PluginNetworkAPI](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginNetworkAPI/) — App-managed request hooks. Higher priority runs first; cancellation always wins.
- [PluginSettingsAPI](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginSettingsAPI/) — Persisted settings declared by this Plugin, including effective defaults.
- [PluginViewPanelDescriptor](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/PluginViewPanelDescriptor/) — Describes the plugin view panel descriptor contract.
- [ProviderBooleanSettingDescriptor](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderBooleanSettingDescriptor/) — Describes the provider boolean setting descriptor contract.
- [ProviderDefinition](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderDefinition/) — One Provider directory and the code loaded from its manifest entry.
- [ProviderDownloadContext](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderDownloadContext/) — Services supplied to static download handlers without activating a viewer.
- [ProviderDownloadResult](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderDownloadResult/) — Provider-selected application and the outcome used by the desktop's setup UI.
- [ProviderFileDropDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderFileDropDescriptor/) — Declarative routing; matching must not instantiate or navigate a Provider.
- [ProviderItemListSettingDescriptor](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderItemListSettingDescriptor/) — Describes the provider item list setting descriptor contract.
- [ProviderManifest](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderManifest/) — Filesystem metadata owned by one Provider directory.
- [ProviderManifestPictureInPictureDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderManifestPictureInPictureDescriptor/) — Manifest-owned PiP switch. Site-specific behavior belongs in @provider().
- [ProviderMetadata](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderMetadata/) — Describes the provider metadata contract.
- [ProviderPictureInPictureSession](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderPictureInPictureSession/) — App-owned, frame-scoped capabilities. No Electron or remote-page DOM handles.
- [ProviderSelectSettingDescriptor](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSelectSettingDescriptor/) — Defines the provider setting descriptor type.
- [ProviderSettingCategoryDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderSettingCategoryDescriptor/) — Describes the provider setting category descriptor contract.
- [ProviderSettingDescriptorBase](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/) — Describes the provider setting descriptor base contract.
- [ProviderSettingListItem](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderSettingListItem/) — Describes the provider setting list item contract.
- [ProviderSettingsDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderSettingsDescriptor/) — Describes the provider settings descriptor contract.
- [ShortFormVideoDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ShortFormVideoDescriptor/) — Standard short-form capabilities understood by Kawaikara. Providers expose these once and the app supplies local/PiP shortcuts and preference storage.
- [ShortFormVideoPublisher](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ShortFormVideoPublisher/) — Describes the short form video publisher contract.
- [SiteActions](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteActions/) — Describes the site actions contract.
- [SiteActionShortcutDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteActionShortcutDescriptor/) — Describes the site action shortcut descriptor contract.
- [SiteAddressDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteAddressDescriptor/) — Describes the site address descriptor contract.
- [SiteBrowser](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteBrowser/) — Describes the site browser contract.
- [SiteBrowserIdentityOptions](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteBrowserIdentityOptions/) — Describes the site browser identity options contract.
- [SiteContext](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteContext/) — Describes the site context contract.
- [SiteCookieClearOptions](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteCookieClearOptions/) — Describes the site cookie clear options contract.
- [SiteCookieMetadata](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteCookieMetadata/) — Describes the site cookie metadata contract.
- [SiteCookieQuery](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteCookieQuery/) — Describes the site cookie query contract.
- [SiteCookieStore](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteCookieStore/) — Describes the site cookie store contract.
- [SiteExternalBrowser](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteExternalBrowser/) — Describes the site external browser contract.
- [SiteIsolationDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteIsolationDescriptor/) — Describes the site isolation descriptor contract.
- [SiteLocaleContext](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteLocaleContext/) — Describes the site locale context contract.
- [SiteLocaleDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteLocaleDescriptor/) — Describes the site locale descriptor contract.
- [SiteLogger](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteLogger/) — Describes the site logger contract.
- [SiteMenuDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteMenuDescriptor/) — Describes the site menu descriptor contract.
- [SitePageInjection](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SitePageInjection/) — Describes the site page injection contract.
- [SitePagePipeline](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SitePagePipeline/) — Application-owned page pipeline. It centralizes document lifecycle retries, frame traversal, failure isolation, diagnostics, and teardown for Providers.
- [SitePictureInPictureDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SitePictureInPictureDescriptor/) — Describes the site picture in picture descriptor contract.
- [SiteRequestDetails](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestDetails/) — Describes the site request details contract.
- [SiteRequestRedirect](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestRedirect/) — Describes the site request redirect contract.
- [SiteShortcutDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteShortcutDescriptor/) — Describes the site shortcut descriptor contract.
- [SiteViewer](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteViewer/) — Describes the site viewer contract.
- [VideoEffectDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/VideoEffectDescriptor/) — Trusted Bundle descriptor executed beside the source video, never across frame IPC.
- [VideoEffectsAPI](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/VideoEffectsAPI/) — App checks technical support and owns quiet fallback and lifecycle, not content kinds.
- [WebExtensionActionDefinition](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionActionDefinition/) — Metadata describing an action implemented by the desktop.
- [WebExtensionContextItem](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionContextItem/) — Browser-native menu declaration in display order.
- [WebExtensionDescriptor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionDescriptor/) — App-published contract; no catalog or site behavior is bundled in the extension.
- [WebExtensionInvocation](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionInvocation/) — Desktop-only request delivered to a third-party Provider handler.
- [WebExtensionItem](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionItem/) — Provider-owned menu presentation.
- [WebExtensionLabel](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionLabel/) — Plain-text browser label; manifest titles may reference %locale.message.key%.
- [WebExtensionMenu](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionMenu/) — Declarative DOM descriptor interpreted by the generic browser adapter.
- [WebExtensionResult](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionResult/) — Supported browser effects returned by a desktop action.
- [WebExtensionSetting](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionSetting/) — Provider-declared boolean setting rendered by the adapter.

## Functions

- [builtinPluginMetadata()](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/functions/builtinPluginMetadata/) — Preserve existing preference keys while moving ownership to registered Plugins.
- [requestYouTubeDownloader()](/api/staging/3.0.0/builtin-sites/Functional/YouTubeDownloader/functions/requestYouTubeDownloader/) — Requests the companion-owned open function through a resource-scoped host facade.

## Type Aliases

- [BundleReleaseChannel](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/BundleReleaseChannel/) — Defines the bundle release channel type.
- [BundleUpdateDefinition](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/BundleUpdateDefinition/) — Validated runtime form of Bundle update metadata.
- [BundleUpdateResolver](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/BundleUpdateResolver/) — Defines the bundle update resolver type.
- [ExternalAppPermissionKind](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ExternalAppPermissionKind/) — Kawaikara-owned resources an external adapter may request.
- [ExternalAppResult](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ExternalAppResult/) — Acceptance means handed off to the application, not completion of its background job.
- [ExternalLoginResult](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ExternalLoginResult/) — Defines the external login result type.
- [FileDropScope](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/FileDropScope/) — Where a registered Provider accepts an OS file drop.
- [NewWindowPolicy](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/NewWindowPolicy/) — Defines the new window policy type.
- [PluginConstructor](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginConstructor/) — Constructor used by the Plugin loader for each activation; receives only that activation’s scoped PluginContext.
- [PluginPageAPI](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/) — A Plugin cannot dispose its Provider's page pipeline.
- [PluginViewPanelContent](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/PluginViewPanelContent/) — Defines the plugin view panel content type.
- [ProviderConstructor()](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderConstructor/) — Constructor accepted by the Provider loader, plus optional static integrations that can run without opening a viewer. Instance creation receives the host-owned SiteContext.
- [ProviderDecoratorMetadata](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderDecoratorMetadata/) — Code-owned Provider descriptors. Keep installation/discovery metadata in the manifest; settings and site-specific runtime policy belong here, with translated copy imported from the Provider's locale resource.
- [ProviderLocaleResource](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderLocaleResource/) — Defines the provider locale resource type.
- [ProviderLocalizedText](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderLocalizedText/) — Defines the provider localized text type.
- [ProviderManifestDescriptors](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderManifestDescriptors/) — Defines the provider manifest descriptors type.
- [ProviderSettingDescriptor](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/InternalDeclarations/type-aliases/ProviderSettingDescriptor/) — Supported Provider and Plugin preference controls.
- [ProviderSettings](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderSettings/) — Defines the provider settings type.
- [ProviderSettingValue](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderSettingValue/) — Defines the provider setting value type.
- [SitePageFrameScope](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/SitePageFrameScope/) — Defines the site page frame scope type.
- [SitePagePhase](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/SitePagePhase/) — Defines the site page phase type.
- [SitePermission](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/SitePermission/) — Defines the site permission type.
- [SiteRequestHeaders](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/SiteRequestHeaders/) — Defines the site request headers type.

## Variables

- [builtinBundle](/api/staging/3.0.0/builtin-sites/Index/variables/builtinBundle/) — Stores the builtin bundle value.
- [CRUNCHYROLL_ICON](/api/staging/3.0.0/builtin-sites/Icons/variables/CRUNCHYROLL_ICON/) — Defines the shared crunchyroll icon constant.
- [kawaiDownloaderIntegration](/api/staging/3.0.0/builtin-sites/Functional/KawaiDownloaderAdapter/variables/kawaiDownloaderIntegration/) — Shared app-owned integration used by the YouTube and CHZZK Providers.
- [LAFTEL_ICON](/api/staging/3.0.0/builtin-sites/Icons/variables/LAFTEL_ICON/) — Defines the shared laftel icon constant.
- [resolveBundleUpdate](/api/staging/3.0.0/builtin-sites/Update/variables/resolveBundleUpdate/) — Resolve the newest official Bundle archive for the app's release channel.

## Modules

- [Icons](/api/staging/3.0.0/builtin-sites/Icons/)
- [KawaiDownloaderAdapter](/api/staging/3.0.0/builtin-sites/Functional/KawaiDownloaderAdapter/)
- [Package entry point](/api/staging/3.0.0/builtin-sites/Index/) — Re-exports AppleMusicProvider
- [PluginMetadata](/api/staging/3.0.0/builtin-sites/Functional/PluginMetadata/)
- [Update](/api/staging/3.0.0/builtin-sites/Update/) — Renames and re-exports resolveBundleUpdate
- [YouTubeDownloader](/api/staging/3.0.0/builtin-sites/Functional/YouTubeDownloader/)
