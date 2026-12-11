'use strict';

/* Shorts -> Normal Watch Url */

function getShortIdFromPath(pathname) {
  const match = pathname.match(/^\/shorts\/([^/?#]+)/i);

  if (!match) {
    return null;
  }

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

function createWatchUrl(shortId) {
  const watchUrl = new URL('/watch', location.origin);
  watchUrl.searchParams.set('v', shortId);
  return watchUrl.href;
}

function shortUrlToWatchUrl(value) {
  try {
    const url = new URL(value, location.origin);

    if (url.origin !== location.origin) {
      return null;
    }

    const shortId = getShortIdFromPath(url.pathname);

    if (!shortId) {
      return null;
    }

    return createWatchUrl(shortId);
  } catch {
    return null;
  }
}

function redirectDirectShortsPage() {
  const shortId = getShortIdFromPath(location.pathname);

  if (!shortId) {
    return false;
  }

  location.replace(createWatchUrl(shortId));

  return true;
}

function normalizeShortAnchor(anchor) {
  if (!(anchor instanceof HTMLAnchorElement)) return;
  if (!anchor.href) return;

  const replacement = shortUrlToWatchUrl(anchor.href);

  if (!replacement) return;

  anchor.href = replacement;
}

function normalizeShortLinks(root = document) {
  if (!root.querySelectorAll) return;

  const anchors = root.querySelectorAll('a[href*="/shorts/"]');

  for (const anchor of anchors) {
    normalizeShortAnchor(anchor);
  }
}
