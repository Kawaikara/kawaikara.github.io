---
title: "MANAGER_TOKENS"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/DependencyInjection/ApplicationManagers.ts:32"
displayPath: "Main/DependencyInjection/ApplicationManagers"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/DependencyInjection/ApplicationManagers/variables/MANAGER_TOKENS.md"
symbolKind: "Variable"
---
> `const` **MANAGER\_TOKENS**: `object`

Defined in: [src/Main/DependencyInjection/ApplicationManagers.ts:32](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/DependencyInjection/ApplicationManagers.ts#L32)

Defines the shared manager tokens constant.

## Type Declaration

### bundles

> `readonly` **bundles**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`BundleManager`](/api/staging/3.0.0/app/Main/Manager/BundleManager/classes/BundleManager/)\>

### data

> `readonly` **data**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`ApplicationDataManager`](/api/staging/3.0.0/app/Main/Manager/ApplicationDataManager/classes/ApplicationDataManager/)\>

### development

> `readonly` **development**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`BundleDevelopmentManager`](/api/staging/3.0.0/app/Main/Manager/BundleDevelopmentManager/classes/BundleDevelopmentManager/)\>

### developmentConnection

> `readonly` **developmentConnection**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`DevelopmentConnection`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/)\>

Running development peers; production never starts this transport.

### externalApps

> `readonly` **externalApps**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`ExternalAppManager`](/api/staging/3.0.0/app/Main/Manager/ExternalAppManager/classes/ExternalAppManager/)\>

Generic registry; app-specific adapters are wired here, never inside the manager.

### externalBrowser

> `readonly` **externalBrowser**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`ExternalBrowserManager`](/api/staging/3.0.0/app/Main/Manager/ExternalBrowserManager/classes/ExternalBrowserManager/)\>

### ipc

> `readonly` **ipc**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`IpcManager`](/api/staging/3.0.0/app/Main/Manager/IPCManager/classes/IpcManager/)\>

### logging

> `readonly` **logging**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)\>

### pictureInPictureFactory

> `readonly` **pictureInPictureFactory**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`PictureInPictureManagerFactory`](/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/type-aliases/PictureInPictureManagerFactory/)\>

### preferences

> `readonly` **preferences**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)\>

### shortcuts

> `readonly` **shortcuts**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`ShortcutManager`](/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/)\>

### sites

> `readonly` **sites**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)\>

### social

> `readonly` **social**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`SocialManager`](/api/staging/3.0.0/app/Main/Manager/SocialManager/classes/SocialManager/)\>

Shared social integrations and View-facing actions.

### updates

> `readonly` **updates**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`UpdateManager`](/api/staging/3.0.0/app/Main/Manager/UpdateManager/classes/UpdateManager/)\>

### videoLibrary

> `readonly` **videoLibrary**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`VideoLibraryManager`](/api/staging/3.0.0/app/Main/Manager/VideoLibraryManager/classes/VideoLibraryManager/)\>

### viewerRuntime

> `readonly` **viewerRuntime**: [`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/)\>
