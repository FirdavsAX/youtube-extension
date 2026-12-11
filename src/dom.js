'use strict';

/* Initial Dom Cleanup */

const AD_SELECTOR = [
  'ytd-ad-slot-renderer',
  'ytd-in-feed-ad-layout-renderer',
  'ytd-display-ad-renderer',
  'ytd-promoted-sparkles-web-renderer',
  'ytd-banner-promo-renderer',
].join(',');

const SHORT_ITEM_SELECTOR = [
  'ytm-shorts-lockup-view-model',
  'ytm-shorts-lockup-view-model-v2',
  'ytd-reel-item-renderer',
].join(',');

/*
   Structure-independent "first N videos" limiter. Works whether items are
   direct children of the grid or wrapped in ytd-rich-grid-row, and
   does not count ads or Shorts toward the limit.
*/
function limitHomeVideos() {
  if (!isHomePage()) return;

  const items = document.querySelectorAll(
    'ytd-rich-grid-renderer ytd-rich-item-renderer',
  );

  let shown = 0;

  for (const item of items) {
    let hide = true;

    if (!item.querySelector(AD_SELECTOR) && !item.querySelector(SHORT_ITEM_SELECTOR)) {
      if (shown < HOME_VIDEO_LIMIT) {
        shown += 1;
        hide = false;
      }
    }

    if (hide) {
      if (item.getAttribute(HIDE_ATTR) !== 'true') item.setAttribute(HIDE_ATTR, 'true');
    } else if (item.hasAttribute(HIDE_ATTR)) {
      item.removeAttribute(HIDE_ATTR);
    }
  }
}

/*
   Card "⋮" menu: keep only the recommendation controls
   ("Not interested", "Don't recommend channel"), hide the rest.
*/
const MENU_ITEM_SELECTOR = [
  'ytd-menu-service-item-renderer',
  'ytd-menu-navigation-item-renderer',
  'yt-list-item-view-model',
].join(',');

const KEEP_MENU_TEXT = /not interested|don.?t recommend|do not recommend|recommend channel/i;

function filterMenuItem(item) {
  const keep = !isHomePage() || KEEP_MENU_TEXT.test(item.textContent || '');

  if (keep) {
    item.removeAttribute('data-yt-minimal-menu-hide');
  } else {
    item.setAttribute('data-yt-minimal-menu-hide', 'true');
  }
}

function filterRecommendationMenu(root = document) {
  if (root instanceof Element && root.matches(MENU_ITEM_SELECTOR)) {
    filterMenuItem(root);
  }

  if (!root.querySelectorAll) return;

  for (const item of root.querySelectorAll(
    `ytd-popup-container ${MENU_ITEM_SELECTOR.split(',').join(', ytd-popup-container ')}`,
  )) {
    filterMenuItem(item);
  }
}

function processMinimalDom(root = document) {
  if (root instanceof HTMLAnchorElement) {
    neutralizeChannelAnchor(root);
    normalizeShortAnchor(root);
  }

  neutralizeChannelLinks(root);
  normalizeShortLinks(root);
  limitHomeVideos();
  filterRecommendationMenu(root);
}
