---
title: "IPC_CHANNELS"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Defines the shared IPC channels constant."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/variables/IPC_CHANNELS.md"
symbolKind: "Variable"
---
> `const` **IPC\_CHANNELS**: `object`

Defined in: [src/Common/IPC.ts:45](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L45)

Defines the shared IPC channels constant.

## Type Declaration

### application

> `readonly` **application**: `object`

Application settings and system operations.

#### application.appDistribution

> `readonly` **appDistribution**: `"kawaikara:application:app-distribution"` = `'kawaikara:application:app-distribution'`

Data-only public app distribution lookup and explicit installer actions.

#### application.cancelLogImport

> `readonly` **cancelLogImport**: `"kawaikara:application:cancel-log-import"` = `'kawaikara:application:cancel-log-import'`

#### application.checkForUpdates

> `readonly` **checkForUpdates**: `"kawaikara:application:check-for-updates"` = `'kawaikara:application:check-for-updates'`

#### application.copyText

> `readonly` **copyText**: `"kawaikara:application:copy-text"` = `'kawaikara:application:copy-text'`

#### application.deleteLogFiles

> `readonly` **deleteLogFiles**: `"kawaikara:application:delete-log-files"` = `'kawaikara:application:delete-log-files'`

#### application.downloadUpdate

> `readonly` **downloadUpdate**: `"kawaikara:application:download-update"` = `'kawaikara:application:download-update'`

#### application.exitFullScreen

> `readonly` **exitFullScreen**: `"kawaikara:application:exit-full-screen"` = `'kawaikara:application:exit-full-screen'`

#### application.exportLogFiles

> `readonly` **exportLogFiles**: `"kawaikara:application:export-log-files"` = `'kawaikara:application:export-log-files'`

#### application.externalApps

> `readonly` **externalApps**: `"kawaikara:application:external-apps"` = `'kawaikara:application:external-apps'`

Trusted settings-only adapter registration operations.

#### application.fullScreenChanged

> `readonly` **fullScreenChanged**: `"kawaikara:application:full-screen-changed"` = `'kawaikara:application:full-screen-changed'`

#### application.getUpdateState

> `readonly` **getUpdateState**: `"kawaikara:application:get-update-state"` = `'kawaikara:application:get-update-state'`

#### application.importLogFiles

> `readonly` **importLogFiles**: `"kawaikara:application:import-log-files"` = `'kawaikara:application:import-log-files'`

#### application.info

> `readonly` **info**: `"kawaikara:application:info"` = `'kawaikara:application:info'`

#### application.installUpdate

> `readonly` **installUpdate**: `"kawaikara:application:install-update"` = `'kawaikara:application:install-update'`

#### application.isFullScreen

> `readonly` **isFullScreen**: `"kawaikara:application:is-full-screen"` = `'kawaikara:application:is-full-screen'`

Whether the full screen option is enabled.

#### application.listDisplays

> `readonly` **listDisplays**: `"kawaikara:application:list-displays"` = `'kawaikara:application:list-displays'`

#### application.listLogFiles

> `readonly` **listLogFiles**: `"kawaikara:application:list-log-files"` = `'kawaikara:application:list-log-files'`

#### application.listLogGroups

> `readonly` **listLogGroups**: `"kawaikara:application:list-log-groups"` = `'kawaikara:application:list-log-groups'`

#### application.messages

> `readonly` **messages**: `"kawaikara:application:messages"` = `'kawaikara:application:messages'`

#### application.openDefaultVideoAppSettings

> `readonly` **openDefaultVideoAppSettings**: `"kawaikara:application:default-video-app-settings"` = `'kawaikara:application:default-video-app-settings'`

Opens Windows' user-controlled default video application settings.

#### application.openDevTools

> `readonly` **openDevTools**: `"kawaikara:application:open-dev-tools"` = `'kawaikara:application:open-dev-tools'`

#### application.openLogDirectory

> `readonly` **openLogDirectory**: `"kawaikara:application:open-log-directory"` = `'kawaikara:application:open-log-directory'`

#### application.openLogRepositoryDirectory

> `readonly` **openLogRepositoryDirectory**: `"kawaikara:application:open-log-repository-directory"` = `'kawaikara:application:open-log-repository-directory'`

#### application.readLogFile

> `readonly` **readLogFile**: `"kawaikara:application:read-log-file"` = `'kawaikara:application:read-log-file'`

#### application.selectLogImportFiles

> `readonly` **selectLogImportFiles**: `"kawaikara:application:select-log-import-files"` = `'kawaikara:application:select-log-import-files'`

#### application.updateStateChanged

> `readonly` **updateStateChanged**: `"kawaikara:application:update-state-changed"` = `'kawaikara:application:update-state-changed'`

#### application.webExtensionConnection

> `readonly` **webExtensionConnection**: `"kawaikara:application:web-extension-connection"` = `'kawaikara:application:web-extension-connection'`

Manages the explicitly paired browser connection from trusted settings.

### bundles

> `readonly` **bundles**: `object`

#### bundles.install

> `readonly` **install**: `"kawaikara:bundles:install"` = `'kawaikara:bundles:install'`

#### bundles.list

> `readonly` **list**: `"kawaikara:bundles:list"` = `'kawaikara:bundles:list'`

#### bundles.remove

> `readonly` **remove**: `"kawaikara:bundles:remove"` = `'kawaikara:bundles:remove'`

#### bundles.runtime

> `readonly` **runtime**: `"kawaikara:bundles:runtime"` = `'kawaikara:bundles:runtime'`

#### bundles.update

> `readonly` **update**: `"kawaikara:bundles:update"` = `'kawaikara:bundles:update'`

### data

> `readonly` **data**: `object`

#### data.changeLocation

> `readonly` **changeLocation**: `"kawaikara:data:change-location"` = `'kawaikara:data:change-location'`

Confirms and schedules a different next-launch data root.

#### data.clearAllBrowserProfiles

> `readonly` **clearAllBrowserProfiles**: `"kawaikara:data:clear-all-browser-profiles"` = `'kawaikara:data:clear-all-browser-profiles'`

#### data.clearApplicationCache

> `readonly` **clearApplicationCache**: `"kawaikara:data:clear-application-cache"` = `'kawaikara:data:clear-application-cache'`

#### data.clearBrowserProfile

> `readonly` **clearBrowserProfile**: `"kawaikara:data:clear-browser-profile"` = `'kawaikara:data:clear-browser-profile'`

#### data.clearIsolatedSite

> `readonly` **clearIsolatedSite**: `"kawaikara:data:clear-isolated-site"` = `'kawaikara:data:clear-isolated-site'`

#### data.resetApplication

> `readonly` **resetApplication**: `"kawaikara:data:reset-application"` = `'kawaikara:data:reset-application'`

#### data.selectLocation

> `readonly` **selectLocation**: `"kawaikara:data:select-location"` = `'kawaikara:data:select-location'`

Selects a directory using the native Windows folder picker.

### development

> `readonly` **development**: `object`

#### development.attach

> `readonly` **attach**: `"kawaikara:development:attach"` = `'kawaikara:development:attach'`

#### development.detach

> `readonly` **detach**: `"kawaikara:development:detach"` = `'kawaikara:development:detach'`

#### development.rebuild

> `readonly` **rebuild**: `"kawaikara:development:rebuild"` = `'kawaikara:development:rebuild'`

#### development.setHotReload

> `readonly` **setHotReload**: `"kawaikara:development:set-hot-reload"` = `'kawaikara:development:set-hot-reload'`

#### development.state

> `readonly` **state**: `"kawaikara:development:state"` = `'kawaikara:development:state'`

#### development.stateChanged

> `readonly` **stateChanged**: `"kawaikara:development:state-changed"` = `'kawaikara:development:state-changed'`

#### development.vscodeConfiguration

> `readonly` **vscodeConfiguration**: `"kawaikara:development:vscode-configuration"` = `'kawaikara:development:vscode-configuration'`

### dragDrop

> `readonly` **dragDrop**: `object`

Provider-registered file drop routing.

#### dragDrop.openFiles

> `readonly` **openFiles**: `"kawaikara:drag-drop:open-files"` = `'kawaikara:drag-drop:open-files'`

OS file drops are routed by registered Providers in Main.

### logViewer

> `readonly` **logViewer**: `object`

Commands and lifecycle events for the app-owned log viewer.

#### logViewer.command

> `readonly` **command**: `"kawaikara:log-viewer:command"` = `'kawaikara:log-viewer:command'`

Performs a guarded presentation command.

#### logViewer.requestClose

> `readonly` **requestClose**: `"kawaikara:log-viewer:request-close"` = `'kawaikara:log-viewer:request-close'`

Asks the renderer to close its current transient layer first.

#### logViewer.stateChanged

> `readonly` **stateChanged**: `"kawaikara:log-viewer:state-changed"` = `'kawaikara:log-viewer:state-changed'`

Publishes Main-owned presentation state.

### media

> `readonly` **media**: `object`

#### media.pictureInPictureChanged

> `readonly` **pictureInPictureChanged**: `"kawaikara:media:picture-in-picture-changed"` = `'kawaikara:media:picture-in-picture-changed'`

#### media.toggleGamePictureInPicture

> `readonly` **toggleGamePictureInPicture**: `"kawaikara:media:toggle-game-picture-in-picture"` = `'kawaikara:media:toggle-game-picture-in-picture'`

#### media.togglePictureInPicture

> `readonly` **togglePictureInPicture**: `"kawaikara:media:toggle-picture-in-picture"` = `'kawaikara:media:toggle-picture-in-picture'`

### overlay

> `readonly` **overlay**: `object`

#### overlay.close

> `readonly` **close**: `"kawaikara:overlay:close"` = `'kawaikara:overlay:close'`

#### overlay.editingChanged

> `readonly` **editingChanged**: `"kawaikara:overlay:editing-changed"` = `'kawaikara:overlay:editing-changed'`

#### overlay.hidden

> `readonly` **hidden**: `"kawaikara:overlay:hidden"` = `'kawaikara:overlay:hidden'`

#### overlay.requestClose

> `readonly` **requestClose**: `"kawaikara:overlay:request-close"` = `'kawaikara:overlay:request-close'`

#### overlay.setView

> `readonly` **setView**: `"kawaikara:overlay:set-view"` = `'kawaikara:overlay:set-view'`

#### overlay.showExternalApp

> `readonly` **showExternalApp**: `"kawaikara:overlay:show-external-app"` = `'kawaikara:overlay:show-external-app'`

Presents a trusted missing-app request over the current Provider.

#### overlay.showExternalAppApproval

> `readonly` **showExternalAppApproval**: `"kawaikara:overlay:show-external-app-approval"` = `'kawaikara:overlay:show-external-app-approval'`

Displays external-app consent directly above the active webpage.

#### overlay.showMenu

> `readonly` **showMenu**: `"kawaikara:overlay:show-menu"` = `'kawaikara:overlay:show-menu'`

#### overlay.showPreferences

> `readonly` **showPreferences**: `"kawaikara:overlay:show-preferences"` = `'kawaikara:overlay:show-preferences'`

#### overlay.showUpdate

> `readonly` **showUpdate**: `"kawaikara:overlay:show-update"` = `'kawaikara:overlay:show-update'`

#### overlay.tabNavigationChanged

> `readonly` **tabNavigationChanged**: `"kawaikara:overlay:tab-navigation-changed"` = `'kawaikara:overlay:tab-navigation-changed'`

Reports page-owned Tab navigation independently of text editing.

### preferences

> `readonly` **preferences**: `object`

#### preferences.get

> `readonly` **get**: `"kawaikara:preferences:get"` = `'kawaikara:preferences:get'`

#### preferences.previewTheme

> `readonly` **previewTheme**: `"kawaikara:preferences:preview-theme"` = `'kawaikara:preferences:preview-theme'`

#### preferences.update

> `readonly` **update**: `"kawaikara:preferences:update"` = `'kawaikara:preferences:update'`

### providerActions

> `readonly` **providerActions**: `object`

Provider-owned source actions; no external application implementation is exposed.

#### providerActions.request

> `readonly` **request**: `"kawaikara:provider-actions:request"` = `'kawaikara:provider-actions:request'`

Dispatches through the registered Provider and its scoped app facade.

### sites

> `readonly` **sites**: `object`

#### sites.currentAddress

> `readonly` **currentAddress**: `"kawaikara:sites:current-address"` = `'kawaikara:sites:current-address'`

#### sites.goBack

> `readonly` **goBack**: `"kawaikara:sites:go-back"` = `'kawaikara:sites:go-back'`

#### sites.goForward

> `readonly` **goForward**: `"kawaikara:sites:go-forward"` = `'kawaikara:sites:go-forward'`

#### sites.list

> `readonly` **list**: `"kawaikara:sites:list"` = `'kawaikara:sites:list'`

#### sites.navigationState

> `readonly` **navigationState**: `"kawaikara:sites:navigation-state"` = `'kawaikara:sites:navigation-state'`

#### sites.open

> `readonly` **open**: `"kawaikara:sites:open"` = `'kawaikara:sites:open'`

#### sites.openAddress

> `readonly` **openAddress**: `"kawaikara:sites:open-address"` = `'kawaikara:sites:open-address'`

### social

> `readonly` **social**: `object`

Social actions exposed to app-owned Views.

#### social.developerYouTubeStatus

> `readonly` **developerYouTubeStatus**: `"kawaikara:social:developer-youtube-status"` = `'kawaikara:social:developer-youtube-status'`

Returns the developer channel live state.

#### social.openLink

> `readonly` **openLink**: `"kawaikara:social:open-link"` = `'kawaikara:social:open-link'`

Opens a known project/community link.

### video

> `readonly` **video**: `object`

Video playback and library operations.

#### video.activateLocalFile

> `readonly` **activateLocalFile**: `"kawaikara:video:activate-local-file"` = `'kawaikara:video:activate-local-file'`

#### video.directoryNavigationRequested

> `readonly` **directoryNavigationRequested**: `"kawaikara:video:directory-navigation-requested"` = `'kawaikara:video:directory-navigation-requested'`

Native back/forward command for the mounted local folder browser.

#### video.getOpenRequest

> `readonly` **getOpenRequest**: `"kawaikara:video:get-open-request"` = `'kawaikara:video:get-open-request'`

#### video.getPlaybackCapabilities

> `readonly` **getPlaybackCapabilities**: `"kawaikara:video:get-playback-capabilities"` = `'kawaikara:video:get-playback-capabilities'`

#### video.librarySnapshot

> `readonly` **librarySnapshot**: `"kawaikara:video:library-snapshot"` = `'kawaikara:video:library-snapshot'`

#### video.listDirectory

> `readonly` **listDirectory**: `"kawaikara:video:list-directory"` = `'kawaikara:video:list-directory'`

#### video.openLibraryItem

> `readonly` **openLibraryItem**: `"kawaikara:video:open-library-item"` = `'kawaikara:video:open-library-item'`

#### video.openPath

> `readonly` **openPath**: `"kawaikara:video:open-path"` = `'kawaikara:video:open-path'`

#### video.openRequestChanged

> `readonly` **openRequestChanged**: `"kawaikara:video:open-request-changed"` = `'kawaikara:video:open-request-changed'`

#### video.pictureInPictureChanged

> `readonly` **pictureInPictureChanged**: `"kawaikara:video:picture-in-picture-changed"` = `'kawaikara:video:picture-in-picture-changed'`

#### video.pictureInPicturePointerChanged

> `readonly` **pictureInPicturePointerChanged**: `"kawaikara:video:picture-in-picture-pointer-changed"` = `'kawaikara:video:picture-in-picture-pointer-changed'`

#### video.pinFolder

> `readonly` **pinFolder**: `"kawaikara:video:pin-folder"` = `'kawaikara:video:pin-folder'`

#### video.playbackRendererReady

> `readonly` **playbackRendererReady**: `"kawaikara:video:playback-renderer-ready"` = `'kawaikara:video:playback-renderer-ready'`

#### video.playbackToggleRequested

> `readonly` **playbackToggleRequested**: `"kawaikara:video:playback-toggle-requested"` = `'kawaikara:video:playback-toggle-requested'`

#### video.presentationChanged

> `readonly` **presentationChanged**: `"kawaikara:video:presentation-changed"` = `'kawaikara:video:presentation-changed'`

#### video.recoverPlaybackRenderer

> `readonly` **recoverPlaybackRenderer**: `"kawaikara:video:recover-playback-renderer"` = `'kawaikara:video:recover-playback-renderer'`

#### video.removeFolder

> `readonly` **removeFolder**: `"kawaikara:video:remove-folder"` = `'kawaikara:video:remove-folder'`

#### video.searchDirectory

> `readonly` **searchDirectory**: `"kawaikara:video:search-directory"` = `'kawaikara:video:search-directory'`

#### video.selectLocalFile

> `readonly` **selectLocalFile**: `"kawaikara:video:select-local-file"` = `'kawaikara:video:select-local-file'`

#### video.setVolumePreference

> `readonly` **setVolumePreference**: `"kawaikara:video:set-volume-preference"` = `'kawaikara:video:set-volume-preference'`

#### video.thumbnail

> `readonly` **thumbnail**: `"kawaikara:video:thumbnail"` = `'kawaikara:video:thumbnail'`

#### video.visibilityChanged

> `readonly` **visibilityChanged**: `"kawaikara:video:visibility-changed"` = `'kawaikara:video:visibility-changed'`
