'use strict';

/* Channel Url Blocking */

function isChannelPath(pathname) {
  return (
    /^\/@[^/]+(?:\/.*)?$/i.test(pathname) ||
    /^\/channel\/[^/]+(?:\/.*)?$/i.test(pathname) ||
    /^\/c\/[^/]+(?:\/.*)?$/i.test(pathname) ||
    /^\/user\/[^/]+(?:\/.*)?$/i.test(pathname)
  );
}

function isChannelUrl(value) {
  if (!value) return false;

  try {
    const url = new URL(value, location.origin);

    if (url.origin !== location.origin) {
      return false;
    }

    return isChannelPath(url.pathname);
  } catch {
    return false;
  }
}

function isChannelAnchor(anchor) {
  return anchor instanceof HTMLAnchorElement && isChannelUrl(anchor.href);
}

function neutralizeChannelAnchor(anchor) {
  if (!(anchor instanceof HTMLAnchorElement)) return;
  if (!isChannelAnchor(anchor)) return;

  /*
     Keep the visible channel name/avatar, but remove the navigation
     target. No "already processed" flag: YouTube recycles anchors and
     may set a new href later, which must be neutralized again.
  */
  anchor.removeAttribute('href');
  anchor.dataset.ytMinimalChannelBlocked = 'true';

  anchor.setAttribute('aria-disabled', 'true');
  anchor.setAttribute('tabindex', '-1');
}

function redirectChannelPage() {
  if (!isChannelPath(location.pathname)) return false;

  location.replace(location.origin + '/');
  return true;
}

function neutralizeChannelLinks(root = document) {
  if (!root.querySelectorAll) return;

  const anchors = root.querySelectorAll('a[href]');

  for (const anchor of anchors) {
    neutralizeChannelAnchor(anchor);
  }
}
