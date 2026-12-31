# GitHub Legacy Safari Fix (iOS 16)

Tampermonkey userscript that fixes the GitHub error page:

> **Looks like something went wrong!**

on iOS 16 Safari (and other WebKit browsers missing newer Web APIs).

## What it fixes

GitHub's newer frontend uses several modern JavaScript and Web APIs that are not available on iOS 16.5 Safari. This userscript polyfills them at `document-start`:

- `Promise.withResolvers`
- `URL.canParse` / `URL.parse`
- `Object.groupBy` / `Map.groupBy`
- `AbortSignal.any`
- `Promise.try`
- `Set.prototype.union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`
- `Iterator` helpers (`map`, `filter`, `take`, `drop`, `flatMap`, `reduce`, `toArray`, `forEach`, `some`, `every`, `find`)
- **Popover API** (`showPopover`, `hidePopover`, `togglePopover`, `:popover-open` selector support)

The Popover polyfill is important because GitHub's Primer React tooltip code calls `element.matches(':popover-open')`; without it Safari 16.5 throws a `SyntaxError` and GitHub falls back to its 500 error page.

## Install with Tampermonkey

1. Install the [Tampermonkey](https://www.tampermonkey.net/) extension for your browser.
2. Open the Tampermonkey dashboard and create a new script, or open the raw script URL and let Tampermonkey install it:

   ```text
   https://raw.githubusercontent.com/jzksnsjswkw/github-legacy-safari-fix/main/github-legacy-safari-fix.user.js
   ```

3. Confirm the script is enabled. Its metadata already sets:

   ```text
   @match  https://github.com/*
   @match  https://*.github.com/*
   @run-at document-start
   @grant  none
   ```

4. Refresh GitHub.

Tampermonkey handles `document-start` injection and `@grant none` page-context execution automatically, so no extra setup is needed.

## Compatibility

- Target: iOS 16 Safari / WebKit (tested on iOS 16.5), via Tampermonkey.
- Should also work in other Tampermonkey-compatible userscript managers.

## Credits

- [PoomSmart/Polyfills](https://github.com/PoomSmart/Polyfills) — Popover and other polyfills (MIT)
- [qnblackcat/GitHubSafariFix](https://github.com/qnblackcat/GitHubSafariFix) — original minimal GitHub Safari fix (MIT)

## License

MIT
