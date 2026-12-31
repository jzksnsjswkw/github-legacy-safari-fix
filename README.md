# GitHub Legacy Safari Fix (iOS 16) / GitHub 旧版 Safari 修复（iOS 16）

Tampermonkey userscript that fixes the GitHub error page:  
用于修复 GitHub 错误页面的 Tampermonkey 油猴脚本：

> **Looks like something went wrong!**  
> **看起来出了点问题！**

on iOS 16 Safari (and other WebKit browsers missing newer Web APIs).  
适用于 iOS 16 Safari（以及其他缺少较新 Web API 的 WebKit 浏览器）。

## What it fixes / 修复内容

GitHub's newer frontend uses several modern JavaScript and Web APIs that are not available on iOS 16.5 Safari.  
GitHub 新版前端使用了一些 iOS 16.5 Safari 尚不支持的现代 JavaScript 和 Web API。

This userscript polyfills them at `document-start`:  
本油猴脚本会在 `document-start` 阶段为它们注入 polyfill：

- `Promise.withResolvers`
- `URL.canParse` / `URL.parse`
- `Object.groupBy` / `Map.groupBy`
- `AbortSignal.any`
- `Promise.try`
- `Set.prototype.union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`
- `Iterator` helpers (`map`, `filter`, `take`, `drop`, `flatMap`, `reduce`, `toArray`, `forEach`, `some`, `every`, `find`)  
  `Iterator` 辅助方法（`map`、`filter`、`take`、`drop`、`flatMap`、`reduce`、`toArray`、`forEach`、`some`、`every`、`find`）
- **Popover API** (`showPopover`, `hidePopover`, `togglePopover`, `:popover-open` selector support)  
  **Popover API**（`showPopover`、`hidePopover`、`togglePopover`，以及 `:popover-open` 选择器支持）

The Popover polyfill is important because GitHub's Primer React tooltip code calls `element.matches(':popover-open')`.  
Popover polyfill 很重要，因为 GitHub 的 Primer React 提示框代码会调用 `element.matches(':popover-open')`。

Without it Safari 16.5 throws a `SyntaxError` and GitHub falls back to its 500 error page.  
如果没有它，Safari 16.5 会抛出 `SyntaxError`，随后 GitHub 会回退显示 500 错误页面。

## Install with Tampermonkey / 使用 Tampermonkey 安装

1. Install the [Tampermonkey](https://www.tampermonkey.net/) extension for your browser.  
   为你的浏览器安装 [Tampermonkey](https://www.tampermonkey.net/) 扩展。

2. Open the Tampermonkey dashboard and create a new script, or open the raw script URL and let Tampermonkey install it:  
   打开 Tampermonkey 管理面板并新建脚本，或者直接打开原始脚本链接让 Tampermonkey 安装：

   ```text
   https://raw.githubusercontent.com/jzksnsjswkw/github-legacy-safari-fix/main/github-legacy-safari-fix.user.js
   ```

3. Confirm the script is enabled.  
   确认脚本已启用。

   Its metadata already sets:  
   脚本元数据已经设置好：

   ```text
   @match  https://github.com/*
   @match  https://*.github.com/*
   @run-at document-start
   @grant  none
   ```

4. Refresh GitHub.  
   刷新 GitHub 页面。

Tampermonkey handles `document-start` injection and `@grant none` page-context execution automatically, so no extra setup is needed.  
Tampermonkey 会自动处理 `document-start` 注入以及 `@grant none` 的页面上下文执行，因此不需要额外配置。

## Jailbreak tweak / 越狱插件

The same JavaScript polyfills are also packaged as a Theos jailbreak tweak in `tweak/`.  
同样的 JavaScript polyfill 也以 Theos 越狱插件的形式放在 `tweak/` 目录中。

It supports rootful, rootless and roothide packages with both arm64 and arm64e slices.  
支持 rootful、rootless 和 roothide 三种包，均包含 arm64 与 arm64e 架构。

The GitHub Actions workflow cross-compiles all schemes on Linux and applies the arm64e `__objc_data` pointer fixup required on iOS 15 and below.  
GitHub Actions workflow 会在 Linux 上交叉编译所有 scheme，并处理 iOS 15 及以下所需的 arm64e `__objc_data` 指针补丁。

Download the `.deb` files from the workflow run artifacts.  
可以从 workflow 运行产物中下载 `.deb` 安装包。

## APT source / 软件源

The tweak is also published to the shared Sileo/Cydia source: `https://jzksnsjswkw.github.io/repo/`  
该插件也会发布到共用的 Sileo/Cydia 软件源：`https://jzksnsjswkw.github.io/repo/`

Publishing is automatic: a published release builds all three schemes and uploads the debs, then the `Repository` workflow rebuilds the shared index and deploys it to GitHub Pages while carrying other projects forward.  
发布是自动的：发布 Release 后会构建三个 scheme 并上传 deb，随后 `Repository` workflow 会重建共享索引并部署到 GitHub Pages，同时保留其他项目的条目。

## Compatibility / 兼容性

- Target: iOS 16 Safari / WebKit (tested on iOS 16.5), via Tampermonkey.  
  目标环境：iOS 16 Safari / WebKit（已在 iOS 16.5 上测试），通过 Tampermonkey 使用。
- Should also work in other Tampermonkey-compatible userscript managers.  
  应该也能在其他兼容 Tampermonkey 的用户脚本管理器中运行。

## Credits / 致谢

- [PoomSmart/Polyfills](https://github.com/PoomSmart/Polyfills) — Popover and other polyfills (MIT)  
  [PoomSmart/Polyfills](https://github.com/PoomSmart/Polyfills) — Popover 和其他 polyfill（MIT）
- [qnblackcat/GitHubSafariFix](https://github.com/qnblackcat/GitHubSafariFix) — original minimal GitHub Safari fix (MIT)  
  [qnblackcat/GitHubSafariFix](https://github.com/qnblackcat/GitHubSafariFix) — 原始的精简版 GitHub Safari 修复（MIT）

## License / 许可证

MIT
