// ==UserScript==
// @name         Block YouTube Shorts
// @namespace    https://github.com/user/tapermonkey-scripts
// @version      1.0
// @description  Hide Shorts and block Shorts pages without blocking regular YouTube videos.
// @author       User
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @match        https://youtube.com/*
// @run-at       document-start
// @grant        GM_addStyle
// @noframes
// ==/UserScript==

(() => {
  const shortsPath = /^\/(?:(?:@[^/]+|(?:channel|c|user)\/[^/]+)\/)?shorts(?:\/|$)/;

  function redirectShorts() {
    if (!shortsPath.test(location.pathname)) return false;
    location.replace("/");
    return true;
  }

  if (redirectShorts()) return;
  window.addEventListener("yt-navigate-finish", redirectShorts, true);
  window.addEventListener("popstate", redirectShorts);

  window.addEventListener("click", (event) => {
    const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement);
    if (link?.origin === location.origin && shortsPath.test(link.pathname)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  const shortsLink = 'a:is([href="/shorts"], [href^="/shorts/"], [href^="/shorts?"])';
  GM_addStyle(`
    ytd-reel-shelf-renderer,
    ytm-reel-shelf-renderer,
    ytd-rich-shelf-renderer[is-shorts],
    grid-shorts-container-view-model,
    ytm-shorts-lockup-view-model,
    ytm-shorts-lockup-view-model-v2,
    ytd-rich-section-renderer:has(grid-shorts-container-view-model),
    :is(ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer, ytd-rich-item-renderer,
        ytd-video-renderer, ytm-pivot-bar-item-renderer):has(${shortsLink}),
    ${shortsLink} {
      display: none !important;
    }
  `);
})();
