---
title: "Site API for Bundle Authors"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Bundle Development"
description: "Build an installable .kawai Bundle using the public @kawaikara/site-api contract. You do not need to modify Kawaikara's application code."
displayPath: "BundleAuthoring"
section: "app-design"
sourceRef: "549a353"
sourcePath: "BundleAuthoring/README.md"
symbolKind: "Guide"
---
**Scope:** the App 3.0 development snapshot containing this guide, with manifest `schemaVersion: 1` and `apiVersion: 1`. Select the documentation for the App you test against. A package version or `apiVersion` alone does not guarantee that every example exists in an older App.

[한국어](/docs/staging/3.0.0/app/i18n/ko/BundleAuthoring/)

## Choose your starting point

```mermaid
flowchart TB
    A["What are you building?"] --> B["New site / menu destination"]
    A --> C["Optional feature for an existing site"]
    B --> D["Bundle with a Provider"]
    C --> E["Plugin-only Bundle"]
    D --> F["Integrate through the public Site API"]
    E --> F
```

| Goal                                           | Follow this example                         |
| ---------------------------------------------- | ------------------------------------------- |
| Open a new site                                | [Your first Bundle](/docs/staging/3.0.0/app/BundleAuthoring/FirstBundle/)       |
| Extend another Bundle's Provider               | [Plugin-only Bundle](/docs/staging/3.0.0/app/BundleAuthoring/PluginOnlyBundle/) |
| Understand registration, execution and cleanup | [Lifecycle diagrams](/docs/staging/3.0.0/app/BundleAuthoring/Lifecycle/)        |

## Learning path

1. [Your first Bundle](/docs/staging/3.0.0/app/BundleAuthoring/FirstBundle/): template, matching API package, manifests, build and local activation.
2. [Page scripts and settings](/docs/staging/3.0.0/app/BundleAuthoring/PageAndSettings/): execution boundaries, injection, settings and cleanup.
3. [Plugins and playback](/docs/staging/3.0.0/app/BundleAuthoring/PluginsAndPlayback/): optional features, actions, TAB, Space and PiP.
4. [Testing and release](/docs/staging/3.0.0/app/BundleAuthoring/TestingAndRelease/): debugging, validation, distribution and documentation publishing.
5. [Provider and page lifecycle](/docs/staging/3.0.0/app/BundleAuthoring/Lifecycle/): call order, repeated hooks, failures and retirement.

## Choose the right extension unit

| Unit     | You own                                                         | Kawaikara provides                                 |
| -------- | --------------------------------------------------------------- | -------------------------------------------------- |
| Bundle   | Distribution archive, identity, version and permission envelope | Installation, validation and update handling       |
| Provider | A site's entry URL, page behavior and playback policy           | Viewer, settings UI, profiles, menu and PiP window |
| Plugin   | An optional feature attached to a Provider                      | Activation, scoped settings, actions and disposal  |

A Bundle needs at least one Provider or root Plugin. A Plugin-only Bundle can extend Providers installed by other Bundles. A Plugin can live under its Provider or at the Bundle root; a root Plugin can target Provider IDs. These are not arbitrary Electron extensions. Use the public API, not application internals, private IPC channels or direct Electron window manipulation.

## Find an API by task

| Task                                | Entry point                                                         |
| ----------------------------------- | ------------------------------------------------------------------- |
| Open the site                       | `AbstractUrlProvider`, `context.viewer.loadURL`                     |
| Read or change page DOM             | `context.page`, `serializePageInjectionWithOptions`                 |
| Add a setting                       | `@provider({ settings })`, `onSettingsChanged`                      |
| Add an optional feature             | `@plugin`, `AbstractPlugin`                                         |
| Route a UI action                   | `context.actions.createUrl`, `onAction`, Plugin `actions.register`  |
| Choose playback keyboard behavior   | `getTabNavigationPolicy`, `getSpaceKeyAction`                       |
| Restrict PiP or customize subtitles | `allowPictureInPicture`, `createPictureInPictureSubtitleController` |
| Integrate external login            | `context.externalBrowser.login`                                     |
| Share a typed service               | `defineCapability`, `context.capabilities`                          |

Use the [Site API reference](/api/staging/3.0.0/site-api/) for signatures. The [Provider guide](/docs/staging/3.0.0/app/Plugins/Provider/) and [Bundle architecture](/docs/staging/3.0.0/app/Architecture/Bundle/) explain the remaining contracts. This tutorial focuses on the author workflow; it does not promise that every optional capability is available in every Provider context.
