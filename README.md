# Reproduction: `composedPath` called during event replay

Minimal reproduction for an error thrown when a click on a `mat-select`
(inside a `mat-form-field`) is replayed by Angular's hydration event replay
(`provideClientHydration(withEventReplay())`).

```
Error: `composedPath` called during event replay.
    at PointerEvent.<anonymous> (main.js)        <- @angular/core patches composedPath to throw during replay
    at _getEventTarget (@angular/cdk/platform)   <- calls event.composedPath() unconditionally
    at MatSelect.onContainerClick (@angular/material/select)
    at EventDispatcher.dispatchToDelegate (@angular/core event replay)
```

## Versions

- `@angular/core` 21.2.x
- `@angular/material` / `@angular/cdk` 21.2.2

## Setup

The app is a vanilla `ng new --ssr` project (live SSR via `RenderMode.Server`)
with two tweaks to make the race deterministic:

- `src/main.ts` delays client bootstrap (and therefore hydration) by
  **20 seconds**, so there is a comfortable window in which clicks are queued
  by the event-replay contract. In a real app this window exists on slow
  devices/networks.
- `src/app/app.html` contains a `mat-form-field` with a `mat-select`.
  `MatSelect.onContainerClick` calls the CDK's `_getEventTarget`, which calls
  `event.composedPath()` — patched by Angular core to throw on replayed
  events. (`MatInput.onContainerClick` does not use the event, so a plain
  `matInput` does not trigger the error.)

Note: `angular.json` sets `security.allowedHosts: ["localhost"]`, otherwise
Angular v21's SSRF protection silently falls back to client-side rendering
(no hydration, no replay, no repro).

## Steps to reproduce

```bash
npm install
npm run build
node dist/repro-cdk-composedpath/server/server.mjs   # serves on :4000 (or PORT=xxxx)
```

1. Open http://localhost:4000 with DevTools console open.
2. Within 20 seconds of page load, click on the "Country" select.
3. Wait for the `[repro] hydrated` console message (20 s after load).
4. The replayed click throws `` Error: `composedPath` called during event replay. ``
   and reaches the application `ErrorHandler`.

If you click *after* hydration, the select opens normally and no error occurs
— the bug only affects clicks queued during the pre-hydration window.
