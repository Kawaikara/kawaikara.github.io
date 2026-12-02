---
target: /api/staging/3.0.0/site-api/Provider/classes/AbstractUrlProvider/
locale: en
title: When does afterLoad run?
---

Use `afterLoad()` to find elements in the current document and reconcile their state. It does not guarantee that a video player is ready or report every SPA route change.

```mermaid
flowchart TD
  A["load()"] --> B["Await beforeLoad()"]
  B --> C["Register listeners if page exists"]
  C --> D["viewer.loadURL(url)"]
  D --> E["dom-ready / did-finish-load"]
  E --> F["afterLoad() for each event"]
  D --> G["Navigation promise resolves"]
  G --> H["Additional afterLoad() if page exists"]
```

One navigation can invoke the hook several times. Reuse existing DOM elements and avoid accumulating event listeners. Event callbacks and navigation completion do not await each other; the two branches in the diagram do not establish a fixed execution order.

`beforeLoad()` is awaited before navigation. Prepare injections and disposable registrations there. A rejection prevents navigation from starting. An `ERR_ABORTED` from `loadURL()` skips the final hook invocation, although event callbacks may already have run. Other navigation errors propagate to the caller.

This base class does not invoke `afterLoad()` without `context.page`. Check the `script-injection` permission and page pipeline first. See [Provider and Page Lifecycle](/docs/staging/3.0.0/app/BundleAuthoring/Lifecycle/) for activation, repeated calls, and cleanup.
