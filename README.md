# GitHub Legacy Safari Fix (iOS 16)

Userscript / Alook script that fixes the GitHub error page:

> **Looks like something went wrong!**

on iOS 16 Safari (and other WebKit browsers missing newer Web APIs).

## What it fixes

GitHub's newer frontend uses several modern JavaScript and Web APIs that are not available on iOS 16.5 Safari. This script polyfills them at `document-start`:

- `Promise.withResolvers`
- `URL.canParse` / `URL.parse`
- `Object.groupBy` / `Map.groupBy`
- `AbortSignal.any`
- `Promise.try`
- `Set.prototype.union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`
- `Iterator` helpers (`map`, `filter`, `take`, `drop`, `flatMap`, `reduce`, `toArray`, `forEach`, `some`, `every`, `find`)
- **Popover API** (`showPopover`, `hidePopover`, `togglePopover`, `:popover-open` selector support)

The Popover polyfill is important because GitHub's Primer React tooltip code calls `element.matches(':popover-open')`; without it Safari 16.5 throws a `SyntaxError` and GitHub falls back to its 500 error page.

## Install in Alook

1. Open Alook's userscript / custom script manager.
2. Import `github-legacy-safari-fix.user.js` or paste its contents as a new script.
3. Make sure the match patterns are:

   ```text
   https://github.com/*
   https://*.github.com/*
   ```

4. Set injection timing to **document-start** (or the closest equivalent: run before page scripts).
5. Refresh GitHub.

If Alook does not parse `==UserScript==` metadata, paste the script body directly; metadata lines are comments, but the script must still run at document-start in the page context.

## Compatibility

- Target: iOS 16 Safari / WebKit (tested on iOS 16.5).
- Should also work in other userscript managers supporting `@run-at document-start`.

## Credits

- [PoomSmart/Polyfills](https://github.com/PoomSmart/Polyfills) — Popover and other polyfills (MIT)
- [qnblackcat/GitHubSafariFix](https://github.com/qnblackcat/GitHubSafariFix) — original minimal GitHub Safari fix (MIT)

## License

MIT
