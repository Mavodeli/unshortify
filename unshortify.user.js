// ==UserScript==
// @name         unshortify
// @namespace    https://mavodeli.de
// @version      1.0.0
// @description  auto-switch youtube shorts to regular video player
// @author       Mavodeli
// @source       https://github.com/Mavodeli/unshortify
// @match        *://*.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const YTSHORTSURL = "youtube.com/shorts/";
    const YTREGULARURL = "youtube.com/watch?v=";

    let lastCheckedHref = null;
    let urlChangedTimeout = false;

    function checkCurrentUrl() {
        if (urlChangedTimeout || window.location.href === lastCheckedHref) {
            return;
        }
        const currentHref = window.location.href;
        lastCheckedHref = currentHref;

        if (currentHref.includes(YTSHORTSURL)) {
            urlChangedTimeout = true;
            window.setTimeout(() => { urlChangedTimeout = false; }, 5000);
            window.location.replace(currentHref.replace(YTSHORTSURL, YTREGULARURL));
        }
    }

    checkCurrentUrl();
    window.setInterval(checkCurrentUrl, 500);
})();
