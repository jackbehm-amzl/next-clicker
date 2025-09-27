// ==UserScript==
// @name         Simple Next Clicker
// @namespace    local.next
// @match        https://atoz.amazon.work/*
// @run-at       document-idle
// @all-frames   true
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  function clickNext() {
    // grab the chevron
    const svg = document.querySelector('svg.cs-icon.next-icon');
    if (!svg) return;

    // usually wrapped in a button
    const btn = svg.closest('button, [role="button"]') || svg;
    if (!btn) return;

    // must be visible + enabled
    const style = getComputedStyle(btn);
    const visible = style.display !== 'none' && style.visibility !== 'hidden' && btn.offsetParent !== null;
    const enabled = !btn.disabled && btn.getAttribute('aria-disabled') !== 'true';

    if (visible && enabled) {
      btn.click();
      console.log('Clicked next button!');
    }
  }

  // check every second
  setInterval(clickNext, 1000);
})();
