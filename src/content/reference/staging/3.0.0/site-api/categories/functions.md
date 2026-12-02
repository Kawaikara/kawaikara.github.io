---
title: "Functions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · categories"
description: "Modules and symbols in the Functions area of Site API. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/functions"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "categories/functions.md"
symbolKind: "Reference"
---
## Functions

- [createChromiumClientHints()](/api/staging/3.0.0/site-api/SiteUtilities/functions/createChromiumClientHints/) — Builds Kawaikara's default Sec-CH-UA header using the supplied UA's Chrome major version.
- [createChromiumUserAgent()](/api/staging/3.0.0/site-api/SiteUtilities/functions/createChromiumUserAgent/) — Remove whitespace-prefixed Electron/version and kawaikara/version tokens from a user-agent string, then trim it. Other tokens remain unchanged; this does not invent a Chrome version or alter request headers by itself.
- [createExternalLoginFlow()](/api/staging/3.0.0/site-api/ExternalLoginFlow/functions/createExternalLoginFlow/) — Registers a standard login-button bridge and owns pending-state, external browser cleanup, reinjection, and diagnostics for its lifetime.
- [createGitHubReleaseBundleUpdateResolver()](/api/staging/3.0.0/site-api/BundleUpdates/functions/createGitHubReleaseBundleUpdateResolver/) — Create a credential-free GitHub Releases Bundle update resolver.
- [createLoginControlInjection()](/api/staging/3.0.0/site-api/SiteUtilities/functions/createLoginControlInjection/) — Builds the standard external-login control bridge used by remote pages. createExternalLoginFlow() in site-api/ExternalLoginFlow.ts is the only runtime caller: it registers the result with the active Provider's SitePagePipeline. Built-in Netflix and CoupangPlay Providers construct that flow, but do not execute installLoginControl() directly.
- [defineBundle()](/api/staging/3.0.0/site-api/Plugin/functions/defineBundle/) — Create the programmatic Bundle definition with kind set to bundle and omitted Plugins defaulted to an empty array. Rejects a Bundle with neither Providers nor Plugins. Copies and freezes owned collections; archive installation still performs full manifest and permission validation.
- [defineCapability()](/api/staging/3.0.0/site-api/PluginAPI/functions/defineCapability/) — Define a method-only service contract without registering an implementation.
- [definePlugin()](/api/staging/3.0.0/site-api/Plugin/functions/definePlugin/) — Create a frozen Plugin definition for programmatic Bundle composition. Copies the manifest and providerIds array; does not construct or activate the Plugin or perform full manifest validation.
- [defineProvider()](/api/staging/3.0.0/site-api/Plugin/functions/defineProvider/) — Compose a Provider constructor, manifest, locale resources and child Plugins into a frozen definition. Copies owned arrays and locale dictionaries; does not open the viewer or validate an installable archive.
- [defineProviderLocale()](/api/staging/3.0.0/site-api/Locale/functions/defineProviderLocale/) — Defines a typed Provider locale resource loaded from locale.json.
- [getPluginMetadata()](/api/staging/3.0.0/site-api/Decorators/functions/getPluginMetadata/) — Read the constructor metadata installed by @plugin, or undefined when no marker is found. This lookup does not validate the manifest or activate the Plugin.
- [getProviderMetadata()](/api/staging/3.0.0/site-api/Decorators/functions/getProviderMetadata/) — Read the constructor metadata installed by @provider, or undefined when no marker is found. Returns the stored object, not a mutable copy or manifest-merged definition.
- [hasHttpScheme()](/api/staging/3.0.0/site-api/TextValidation/functions/hasHttpScheme/) — Detects an HTTP or HTTPS prefix without applying destination policy.
- [hasSupportedProviderIconSource()](/api/staging/3.0.0/site-api/TextValidation/functions/hasSupportedProviderIconSource/) — Recognizes the permitted HTTPS or image-data prefix; it does not decode images or fully validate URLs.
- [isBlankPopupUrl()](/api/staging/3.0.0/site-api/TextValidation/functions/isBlankPopupUrl/) — Recognizes about:blank with an optional query or fragment.
- [isBrowserClassList()](/api/staging/3.0.0/site-api/TextValidation/functions/isBrowserClassList/) — Recognizes the adapter's allowed CSS class-list characters.
- [isBrowserLocaleKey()](/api/staging/3.0.0/site-api/TextValidation/functions/isBrowserLocaleKey/) — Recognizes browser label locale keys; this is the adapter format, not full BCP 47 validation.
- [isBrowserProviderHost()](/api/staging/3.0.0/site-api/TextValidation/functions/isBrowserProviderHost/) — Recognizes lowercase multi-label hosts accepted by browser catalogs.
- [isBrowserProviderId()](/api/staging/3.0.0/site-api/TextValidation/functions/isBrowserProviderId/) — Recognizes bounded Provider identities in browser catalogs.
- [isBundleDefinition()](/api/staging/3.0.0/site-api/Plugin/functions/isBundleDefinition/) — Shallow discriminator for programmatic Bundle definitions. Checks kind and providers/plugins arrays with at least one entry between them. Does not validate nested manifests, permissions, versions or executable entries; never use it as an installation security check.
- [isGitHubRepositoryPath()](/api/staging/3.0.0/site-api/TextValidation/functions/isGitHubRepositoryPath/) — Recognizes an owner/repository path without additional URL segments.
- [isProviderIcon()](/api/staging/3.0.0/site-api/TextValidation/functions/isProviderIcon/) — Accepts bounded Provider icon text with a supported source prefix; image decoding remains external.
- [isSiteLoginNavigation()](/api/staging/3.0.0/site-api/SiteUtilities/functions/isSiteLoginNavigation/) — Recognize login navigation by HTTP(S) host and pathname. Hosts include subdomains and ignore a leading www.; each path matches exactly or followed by a slash. Invalid URLs and non-web schemes return false; query strings do not affect matching.
- [matchesSiteUrlHost()](/api/staging/3.0.0/site-api/SiteUtilities/functions/matchesSiteUrlHost/) — Match an HTTP(S) URL host against a case-insensitive allowlist, including subdomains at a dot boundary. Returns false when no HTTP(S) host prefix is found. This helper is not full URL validation or a private-network policy.
- [normalizeShortFormVideoPublisher()](/api/staging/3.0.0/site-api/ShortFormVideo/functions/normalizeShortFormVideoPublisher/) — Convert untrusted publisher data to a new normalized record. Requires a nonempty trimmed string id; missing labels fall back to that id. Trims an optional handle and keeps imageUrl only with an HTTPS prefix. Invalid roots return undefined; image URLs are not fetched or fully validated.
- [plugin()](/api/staging/3.0.0/site-api/Decorators/functions/plugin/) — Mark a Plugin constructor with immutable metadata and copied providerIds/panels arrays. Throws for a blank Plugin id. Returns the same constructor without activating it; the id must match the owning Plugin manifest.
- [provider()](/api/staging/3.0.0/site-api/Decorators/functions/provider/) — Mark a Provider constructor with a frozen copy of runtime metadata. Returns the same constructor; it does not instantiate the Provider or grant manifest permissions. The metadata property is non-writable and non-configurable.
- [readShortFormVideoAutoAdvance()](/api/staging/3.0.0/site-api/ShortFormVideo/functions/readShortFormVideoAutoAdvance/) — Read the standard auto-advance setting when it is boolean; otherwise return defaultValue, which defaults to true. Does not persist a preference or change playback.
- [readShortFormVideoBannedPublishers()](/api/staging/3.0.0/site-api/ShortFormVideo/functions/readShortFormVideoBannedPublishers/) — Return the standard blocked-publisher setting when it is an array; otherwise return an empty array. This does not validate individual array items or copy a stored array.
- [resolveLocaleVariant()](/api/staging/3.0.0/site-api/SiteUtilities/functions/resolveLocaleVariant/) — Select the ko or ja variant from the locale’s case-insensitive language subtag, accepting hyphen and underscore separators. Missing variants and all other languages use default. Values are returned by reference, not copied.
- [resolveShortFormVideoCommand()](/api/staging/3.0.0/site-api/ShortFormVideo/functions/resolveShortFormVideoCommand/) — Map one of the four standard short-video action ids to previous, next, announce or ban. Unknown action ids return undefined so other action handlers can continue.
- [resolveWebExtensionProvider()](/api/staging/3.0.0/site-api/WebExtension/functions/resolveWebExtensionProvider/) — Matches the most specific declared domain; ties use stable Provider identity.
- [serializePageInjection()](/api/staging/3.0.0/site-api/SiteUtilities/functions/serializePageInjection/) — Turn a self-contained function into a JavaScript invocation string for page.execute or page.register. Does not execute it. Closures and imports are not captured; all DOM dependencies must be available in the page world.
- [serializePageInjectionWithOptions()](/api/staging/3.0.0/site-api/SiteUtilities/functions/serializePageInjectionWithOptions/) — Serialize a function invocation with options encoded by JSON.stringify. Does not execute it or capture its closure. Options must be JSON-safe: cycles and bigint throw, and unsupported object values follow JSON serialization rules.
- [setRequestHeader()](/api/staging/3.0.0/site-api/SiteUtilities/functions/setRequestHeader/) — Mutate the supplied header dictionary, reusing the first existing case-insensitive name when present. Does not send a request or validate header values; callers own the dictionary and destination policy.
- [validateWebExtensionBrowserResult()](/api/staging/3.0.0/site-api/WebExtension/functions/validateWebExtensionBrowserResult/) — Browser responses have no general command or code execution channel.
- [validateWebExtensionDescriptor()](/api/staging/3.0.0/site-api/WebExtension/functions/validateWebExtensionDescriptor/) — Shared validation at both ends of the connected adapter contract.
- [validateWebExtensionProviders()](/api/staging/3.0.0/site-api/WebExtension/functions/validateWebExtensionProviders/) — Validates a catalog without imposing a Provider count limit.
- [webAuthenticationPolicy()](/api/staging/3.0.0/site-api/SiteUtilities/functions/webAuthenticationPolicy/) — Keep web OAuth in a child window that shares the Provider Session. Sending these URLs to the main viewer breaks opener/callback flows, while opening the system browser loses the Electron Session that must receive the result.
- [webExtensionItemTitle()](/api/staging/3.0.0/site-api/WebExtension/functions/webExtensionItemTitle/) — Resolves labels through exact locale, base language, then fallback text.
- [webExtensionPermissionKey()](/api/staging/3.0.0/site-api/WebExtension/functions/webExtensionPermissionKey/) — Presentation edits preserve consent; changed host, action or DOM authority does not.
- [webExtensionSettings()](/api/staging/3.0.0/site-api/WebExtension/functions/webExtensionSettings/) — Validates browser-selected values and applies Provider defaults.
- [webPopupPolicy()](/api/staging/3.0.0/site-api/SiteUtilities/functions/webPopupPolicy/) — Preserve popup/opener login flows: empty URLs, about:blank and HTTP(S) URLs return popup; other schemes return deny. This checks a scheme prefix, not a trusted-host allowlist.
