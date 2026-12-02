---
title: "Interfaces"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · categories"
description: "Modules and symbols in the Interfaces area of Site API. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/interfaces"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "categories/interfaces.md"
symbolKind: "Reference"
---
## Interfaces

- [BundleBrowserProfileDescriptor](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleBrowserProfileDescriptor/) — A persistent browser profile declared by one Bundle.
- [BundleDefinition](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleDefinition/) — The installable extension unit. Contains Providers, root Plugins, or both; at least one is required. Root Plugins can extend Providers from other Bundles through providerIds, or apply to all Providers when no targets are declared.
- [BundleLocaleDescriptor](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleLocaleDescriptor/) — Describes the bundle locale descriptor contract.
- [BundleManifest](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleManifest/) — Filesystem metadata stored at the root of an installable Bundle.
- [BundleUpdateContext](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleUpdateContext/) — Values provided to a trusted Bundle update resolver when Update is clicked.
- [CapabilityRegistry](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityRegistry/) — Share contracts, never concrete Provider or Plugin class references.
- [CapabilityToken\](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityToken/) — A versioned, typed contract shared within one active Provider instance.
- [Disposable](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/) — A resource registration whose dispose() releases owned listeners, timers or other handles. Implementations should tolerate repeated disposal.
- [ExternalAppAction](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppAction/) — An adapter-owned function, with no built-in media/download semantics.
- [ExternalAppCallback](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppCallback/) — Per-invocation callback capability. Never persist or expose it to a renderer.
- [ExternalAppDescriptor](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppDescriptor/) — Registration declaration supplied by an external app's trusted transport adapter.
- [ExternalAppInfo](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppInfo/) — Public installation and registration snapshot, without native paths or secret data.
- [ExternalAppIntegration](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppIntegration/) — Provider-owned adapter for an external application's protocol. The host supplies discovery, native launch, callbacks and resource permissions. Only code shipped in the loaded Bundle implements this contract; manifests never supply executable code.
- [ExternalAppLaunchContext](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppLaunchContext/) — Permission-checked resources available while preparing an application handoff.
- [ExternalAppPermission](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppPermission/) — One independently approvable resource access declaration supplied by an adapter.
- [ExternalAppRequest](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppRequest/) — Opaque adapter-owned call; the manager does not interpret application parameters.
- [ExternalApps](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalApps/) — Narrow Provider-facing facade, with no registration, installer or executable authority.
- [ExternalLoginOptions](/api/staging/3.0.0/site-api/SiteContext/interfaces/ExternalLoginOptions/) — Describes the external login options contract.
- [GitHubReleaseBundleUpdateOptions](/api/staging/3.0.0/site-api/BundleUpdates/interfaces/GitHubReleaseBundleUpdateOptions/) — Describes the git hub release bundle update options contract.
- [PictureInPictureDomSubtitleOptions](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureDomSubtitleOptions/) — Optional convenience adapter for DOM captions; custom controllers need not use it.
- [PictureInPictureSubtitleAlignment](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleAlignment/) — Provider-owned placement; omitted axes retain the App's default alignment.
- [PictureInPictureSubtitleController](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) — A Provider-owned adapter, created once per active PiP player frame.
- [PluginActionsAPI](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginActionsAPI/) — Explicit namespaced action IDs; duplicate owners are rejected.
- [PluginAppAPI](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginAppAPI/) — Narrow services; not an Electron BrowserWindow or App attachment target.
- [PluginContext](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginContext/) — Describes the plugin context contract.
- [PluginDefinition](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/) — Describes the plugin definition contract.
- [PluginLifetime](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginLifetime/) — App revokes authority before asynchronous Plugin cleanup.
- [PluginManifest](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginManifest/) — Filesystem metadata owned by one Plugin directory.
- [PluginMetadata](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginMetadata/) — Describes the plugin metadata contract.
- [PluginNetworkAPI](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginNetworkAPI/) — App-managed request hooks. Higher priority runs first; cancellation always wins.
- [PluginRuntimeState](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginRuntimeState/) — Actual execution state is independent from the persisted desired state.
- [PluginSettingsAPI](/api/staging/3.0.0/site-api/PluginAPI/interfaces/PluginSettingsAPI/) — Persisted settings declared by this Plugin, including effective defaults.
- [PluginViewPanelDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/PluginViewPanelDescriptor/) — Describes the plugin view panel descriptor contract.
- [ProviderBooleanSettingDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderBooleanSettingDescriptor/) — Describes the provider boolean setting descriptor contract.
- [ProviderDefinition](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/) — One Provider directory and the code loaded from its manifest entry.
- [ProviderDownloadContext](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderDownloadContext/) — Services supplied to static download handlers without activating a viewer.
- [ProviderDownloadResult](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderDownloadResult/) — Provider-selected application and the outcome used by the desktop's setup UI.
- [ProviderFileDropDescriptor](/api/staging/3.0.0/site-api/DragDrop/interfaces/ProviderFileDropDescriptor/) — Declarative routing; matching must not instantiate or navigate a Provider.
- [ProviderItemListSettingDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderItemListSettingDescriptor/) — Describes the provider item list setting descriptor contract.
- [ProviderLocale\](/api/staging/3.0.0/site-api/Locale/interfaces/ProviderLocale/) — Describes the provider locale contract.
- [ProviderManifest](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderManifest/) — Filesystem metadata owned by one Provider directory.
- [ProviderManifestPictureInPictureDescriptor](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderManifestPictureInPictureDescriptor/) — Manifest-owned PiP switch. Site-specific behavior belongs in @provider().
- [ProviderMetadata](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderMetadata/) — Describes the provider metadata contract.
- [ProviderPictureInPictureSession](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/ProviderPictureInPictureSession/) — App-owned, frame-scoped capabilities. No Electron or remote-page DOM handles.
- [ProviderSelectSettingDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSelectSettingDescriptor/) — Defines the provider setting descriptor type.
- [ProviderSettingCategoryDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSettingCategoryDescriptor/) — Describes the provider setting category descriptor contract.
- [ProviderSettingDescriptorBase](/api/staging/3.0.0/site-api/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/) — Describes the provider setting descriptor base contract.
- [ProviderSettingListItem](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSettingListItem/) — Describes the provider setting list item contract.
- [ProviderSettingsDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSettingsDescriptor/) — Describes the provider settings descriptor contract.
- [ShortFormVideoDescriptor](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoDescriptor/) — Standard short-form capabilities understood by Kawaikara. Providers expose these once and the app supplies local/PiP shortcuts and preference storage.
- [ShortFormVideoPublisher](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoPublisher/) — Describes the short form video publisher contract.
- [SiteActions](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteActions/) — Describes the site actions contract.
- [SiteActionShortcutDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/SiteActionShortcutDescriptor/) — Describes the site action shortcut descriptor contract.
- [SiteAddressDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/SiteAddressDescriptor/) — Describes the site address descriptor contract.
- [SiteBrowser](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowser/) — Describes the site browser contract.
- [SiteBrowserIdentityOptions](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteBrowserIdentityOptions/) — Describes the site browser identity options contract.
- [SiteContext](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/) — Describes the site context contract.
- [SiteCookieClearOptions](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieClearOptions/) — Describes the site cookie clear options contract.
- [SiteCookieMetadata](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieMetadata/) — Describes the site cookie metadata contract.
- [SiteCookieQuery](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieQuery/) — Describes the site cookie query contract.
- [SiteCookieStore](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieStore/) — Describes the site cookie store contract.
- [SiteExternalBrowser](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteExternalBrowser/) — Describes the site external browser contract.
- [SiteExternalLoginFlow](/api/staging/3.0.0/site-api/ExternalLoginFlow/interfaces/SiteExternalLoginFlow/) — Describes the site external login flow contract.
- [SiteExternalLoginFlowOptions](/api/staging/3.0.0/site-api/ExternalLoginFlow/interfaces/SiteExternalLoginFlowOptions/) — Describes the site external login flow options contract.
- [SiteIsolationDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/SiteIsolationDescriptor/) — Describes the site isolation descriptor contract.
- [SiteLocaleContext](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLocaleContext/) — Describes the site locale context contract.
- [SiteLocaleDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/SiteLocaleDescriptor/) — Describes the site locale descriptor contract.
- [SiteLogger](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteLogger/) — Describes the site logger contract.
- [SiteLoginControlInjectionOptions](/api/staging/3.0.0/site-api/SiteUtilities/interfaces/SiteLoginControlInjectionOptions/) — Describes the site login control injection options contract.
- [SiteMenuDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/SiteMenuDescriptor/) — Describes the site menu descriptor contract.
- [SitePageInjection](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePageInjection/) — Describes the site page injection contract.
- [SitePagePipeline](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/) — Application-owned page pipeline. It centralizes document lifecycle retries, frame traversal, failure isolation, diagnostics, and teardown for Providers.
- [SitePictureInPictureDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/SitePictureInPictureDescriptor/) — Describes the site picture in picture descriptor contract.
- [SiteRequestDetails](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestDetails/) — Describes the site request details contract.
- [SiteRequestRedirect](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestRedirect/) — Describes the site request redirect contract.
- [SiteShortcutDescriptor](/api/staging/3.0.0/site-api/Provider/interfaces/SiteShortcutDescriptor/) — Describes the site shortcut descriptor contract.
- [SiteViewer](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteViewer/) — Describes the site viewer contract.
- [VideoEffectDescriptor](/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectDescriptor/) — Trusted Bundle descriptor executed beside the source video, never across frame IPC.
- [VideoEffectsAPI](/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectsAPI/) — App checks technical support and owns quiet fallback and lifecycle, not content kinds.
- [WebExtensionActionDefinition](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionActionDefinition/) — Metadata describing an action implemented by the desktop.
- [WebExtensionContextItem](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionContextItem/) — Browser-native menu declaration in display order.
- [WebExtensionDescriptor](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionDescriptor/) — App-published contract; no catalog or site behavior is bundled in the extension.
- [WebExtensionInvocation](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionInvocation/) — Desktop-only request delivered to a third-party Provider handler.
- [WebExtensionItem](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/) — Provider-owned menu presentation.
- [WebExtensionLabel](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/) — Plain-text browser label; manifest titles may reference %locale.message.key%.
- [WebExtensionMenu](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionMenu/) — Declarative DOM descriptor interpreted by the generic browser adapter.
- [WebExtensionProvider](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionProvider/) — Serialized Provider descriptor available without activating its viewer.
- [WebExtensionResult](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionResult/) — Supported browser effects returned by a desktop action.
- [WebExtensionSetting](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionSetting/) — Provider-declared boolean setting rendered by the adapter.
