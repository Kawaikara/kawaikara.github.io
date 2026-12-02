---
title: "IpcBindings"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Registration scope that keeps cleanup alongside the resource it owns."
displayPath: "Main/Functional/IPC/IpcBindings"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/IPC/IpcBindings/interfaces/IpcBindings.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/IPC/IpcBindings.ts:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/IpcBindings.ts#L8)

Registration scope that keeps cleanup alongside the resource it owns.

## Methods

### addCleanup()

> **addCleanup**(`dispose`): `void`

Defined in: [src/Main/Functional/IPC/IpcBindings.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/IpcBindings.ts#L17)

Owns another subscription or timer created by this group.

#### Parameters

##### dispose

[`DisposeIpc`](/api/staging/3.0.0/app/Main/Functional/IPC/IpcBindings/type-aliases/DisposeIpc/)

#### Returns

`void`

### handle()

> **handle**(`channel`, `listener`): `void`

Defined in: [src/Main/Functional/IPC/IpcBindings.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/IpcBindings.ts#L10)

Registers a request handler and records its matching removal.

#### Parameters

##### channel

`"kawaikara:log-viewer:command"` \| `"kawaikara:log-viewer:state-changed"` \| `"kawaikara:log-viewer:request-close"` \| `"kawaikara:sites:list"` \| `"kawaikara:sites:current-address"` \| `"kawaikara:sites:navigation-state"` \| `"kawaikara:sites:go-back"` \| `"kawaikara:sites:go-forward"` \| `"kawaikara:sites:open"` \| `"kawaikara:sites:open-address"` \| `"kawaikara:social:open-link"` \| `"kawaikara:social:developer-youtube-status"` \| `"kawaikara:application:web-extension-connection"` \| `"kawaikara:application:external-apps"` \| `"kawaikara:application:app-distribution"` \| `"kawaikara:application:default-video-app-settings"` \| `"kawaikara:application:info"` \| `"kawaikara:application:list-displays"` \| `"kawaikara:application:open-dev-tools"` \| `"kawaikara:application:open-log-directory"` \| `"kawaikara:application:open-log-repository-directory"` \| `"kawaikara:application:list-log-files"` \| `"kawaikara:application:list-log-groups"` \| `"kawaikara:application:read-log-file"` \| `"kawaikara:application:export-log-files"` \| `"kawaikara:application:delete-log-files"` \| `"kawaikara:application:select-log-import-files"` \| `"kawaikara:application:import-log-files"` \| `"kawaikara:application:cancel-log-import"` \| `"kawaikara:application:check-for-updates"` \| `"kawaikara:application:get-update-state"` \| `"kawaikara:application:download-update"` \| `"kawaikara:application:install-update"` \| `"kawaikara:application:update-state-changed"` \| `"kawaikara:application:messages"` \| `"kawaikara:application:copy-text"` \| `"kawaikara:application:is-full-screen"` \| `"kawaikara:application:exit-full-screen"` \| `"kawaikara:application:full-screen-changed"` \| `"kawaikara:bundles:runtime"` \| `"kawaikara:bundles:list"` \| `"kawaikara:bundles:install"` \| `"kawaikara:bundles:update"` \| `"kawaikara:bundles:remove"` \| `"kawaikara:development:state"` \| `"kawaikara:development:attach"` \| `"kawaikara:development:rebuild"` \| `"kawaikara:development:set-hot-reload"` \| `"kawaikara:development:detach"` \| `"kawaikara:development:vscode-configuration"` \| `"kawaikara:development:state-changed"` \| `"kawaikara:overlay:close"` \| `"kawaikara:overlay:set-view"` \| `"kawaikara:overlay:editing-changed"` \| `"kawaikara:overlay:tab-navigation-changed"` \| `"kawaikara:overlay:show-menu"` \| `"kawaikara:overlay:show-preferences"` \| `"kawaikara:overlay:show-update"` \| `"kawaikara:overlay:show-external-app"` \| `"kawaikara:overlay:show-external-app-approval"` \| `"kawaikara:overlay:request-close"` \| `"kawaikara:overlay:hidden"` \| `"kawaikara:media:toggle-picture-in-picture"` \| `"kawaikara:media:toggle-game-picture-in-picture"` \| `"kawaikara:media:picture-in-picture-changed"` \| `"kawaikara:drag-drop:open-files"` \| `"kawaikara:video:select-local-file"` \| `"kawaikara:video:get-playback-capabilities"` \| `"kawaikara:video:get-open-request"` \| `"kawaikara:video:activate-local-file"` \| `"kawaikara:video:open-request-changed"` \| `"kawaikara:video:library-snapshot"` \| `"kawaikara:video:list-directory"` \| `"kawaikara:video:open-path"` \| `"kawaikara:video:search-directory"` \| `"kawaikara:video:pin-folder"` \| `"kawaikara:video:remove-folder"` \| `"kawaikara:video:open-library-item"` \| `"kawaikara:video:thumbnail"` \| `"kawaikara:video:presentation-changed"` \| `"kawaikara:video:picture-in-picture-changed"` \| `"kawaikara:video:picture-in-picture-pointer-changed"` \| `"kawaikara:video:visibility-changed"` \| `"kawaikara:video:playback-toggle-requested"` \| `"kawaikara:video:directory-navigation-requested"` \| `"kawaikara:video:recover-playback-renderer"` \| `"kawaikara:video:playback-renderer-ready"` \| `"kawaikara:video:set-volume-preference"` \| `"kawaikara:provider-actions:request"` \| `"kawaikara:preferences:get"` \| `"kawaikara:preferences:preview-theme"` \| `"kawaikara:preferences:update"` \| `"kawaikara:data:select-location"` \| `"kawaikara:data:change-location"` \| `"kawaikara:data:clear-browser-profile"` \| `"kawaikara:data:clear-isolated-site"` \| `"kawaikara:data:clear-all-browser-profiles"` \| `"kawaikara:data:clear-application-cache"` \| `"kawaikara:data:reset-application"`

##### listener

(`event`, ...`args`) => `any`

#### Returns

`void`

***

### on()

> **on**(`channel`, `listener`): `void`

Defined in: [src/Main/Functional/IPC/IpcBindings.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/IPC/IpcBindings.ts#L15)

Registers an event listener and records that exact listener for removal.

#### Parameters

##### channel

`"kawaikara:log-viewer:command"` \| `"kawaikara:log-viewer:state-changed"` \| `"kawaikara:log-viewer:request-close"` \| `"kawaikara:sites:list"` \| `"kawaikara:sites:current-address"` \| `"kawaikara:sites:navigation-state"` \| `"kawaikara:sites:go-back"` \| `"kawaikara:sites:go-forward"` \| `"kawaikara:sites:open"` \| `"kawaikara:sites:open-address"` \| `"kawaikara:social:open-link"` \| `"kawaikara:social:developer-youtube-status"` \| `"kawaikara:application:web-extension-connection"` \| `"kawaikara:application:external-apps"` \| `"kawaikara:application:app-distribution"` \| `"kawaikara:application:default-video-app-settings"` \| `"kawaikara:application:info"` \| `"kawaikara:application:list-displays"` \| `"kawaikara:application:open-dev-tools"` \| `"kawaikara:application:open-log-directory"` \| `"kawaikara:application:open-log-repository-directory"` \| `"kawaikara:application:list-log-files"` \| `"kawaikara:application:list-log-groups"` \| `"kawaikara:application:read-log-file"` \| `"kawaikara:application:export-log-files"` \| `"kawaikara:application:delete-log-files"` \| `"kawaikara:application:select-log-import-files"` \| `"kawaikara:application:import-log-files"` \| `"kawaikara:application:cancel-log-import"` \| `"kawaikara:application:check-for-updates"` \| `"kawaikara:application:get-update-state"` \| `"kawaikara:application:download-update"` \| `"kawaikara:application:install-update"` \| `"kawaikara:application:update-state-changed"` \| `"kawaikara:application:messages"` \| `"kawaikara:application:copy-text"` \| `"kawaikara:application:is-full-screen"` \| `"kawaikara:application:exit-full-screen"` \| `"kawaikara:application:full-screen-changed"` \| `"kawaikara:bundles:runtime"` \| `"kawaikara:bundles:list"` \| `"kawaikara:bundles:install"` \| `"kawaikara:bundles:update"` \| `"kawaikara:bundles:remove"` \| `"kawaikara:development:state"` \| `"kawaikara:development:attach"` \| `"kawaikara:development:rebuild"` \| `"kawaikara:development:set-hot-reload"` \| `"kawaikara:development:detach"` \| `"kawaikara:development:vscode-configuration"` \| `"kawaikara:development:state-changed"` \| `"kawaikara:overlay:close"` \| `"kawaikara:overlay:set-view"` \| `"kawaikara:overlay:editing-changed"` \| `"kawaikara:overlay:tab-navigation-changed"` \| `"kawaikara:overlay:show-menu"` \| `"kawaikara:overlay:show-preferences"` \| `"kawaikara:overlay:show-update"` \| `"kawaikara:overlay:show-external-app"` \| `"kawaikara:overlay:show-external-app-approval"` \| `"kawaikara:overlay:request-close"` \| `"kawaikara:overlay:hidden"` \| `"kawaikara:media:toggle-picture-in-picture"` \| `"kawaikara:media:toggle-game-picture-in-picture"` \| `"kawaikara:media:picture-in-picture-changed"` \| `"kawaikara:drag-drop:open-files"` \| `"kawaikara:video:select-local-file"` \| `"kawaikara:video:get-playback-capabilities"` \| `"kawaikara:video:get-open-request"` \| `"kawaikara:video:activate-local-file"` \| `"kawaikara:video:open-request-changed"` \| `"kawaikara:video:library-snapshot"` \| `"kawaikara:video:list-directory"` \| `"kawaikara:video:open-path"` \| `"kawaikara:video:search-directory"` \| `"kawaikara:video:pin-folder"` \| `"kawaikara:video:remove-folder"` \| `"kawaikara:video:open-library-item"` \| `"kawaikara:video:thumbnail"` \| `"kawaikara:video:presentation-changed"` \| `"kawaikara:video:picture-in-picture-changed"` \| `"kawaikara:video:picture-in-picture-pointer-changed"` \| `"kawaikara:video:visibility-changed"` \| `"kawaikara:video:playback-toggle-requested"` \| `"kawaikara:video:directory-navigation-requested"` \| `"kawaikara:video:recover-playback-renderer"` \| `"kawaikara:video:playback-renderer-ready"` \| `"kawaikara:video:set-volume-preference"` \| `"kawaikara:provider-actions:request"` \| `"kawaikara:preferences:get"` \| `"kawaikara:preferences:preview-theme"` \| `"kawaikara:preferences:update"` \| `"kawaikara:data:select-location"` \| `"kawaikara:data:change-location"` \| `"kawaikara:data:clear-browser-profile"` \| `"kawaikara:data:clear-isolated-site"` \| `"kawaikara:data:clear-all-browser-profiles"` \| `"kawaikara:data:clear-application-cache"` \| `"kawaikara:data:reset-application"`

##### listener

(`event`, ...`args`) => `void`

#### Returns

`void`
