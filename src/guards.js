'use strict';

/* Click Guard */

function findAnchor(event) {
  for (const node of event.composedPath()) {
    if (node instanceof HTMLAnchorElement && node.hasAttribute('href')) {
      return node;
    }
  }

  return null;
}

function guardNavigation(event) {
  const anchor = findAnchor(event);

  if (!anchor) return;

  if (isChannelAnchor(anchor)) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    return;
  }

  const replacement = shortUrlToWatchUrl(anchor.href);

  if (replacement) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey) {
      window.open(replacement, '_blank', 'noopener');
    } else {
      location.href = replacement;
    }
  }
}

/*
   YouTube recycles the popup menu and rewrites its items in place, which
   the observer cannot see. Re-filter shortly after any click on home.
*/
function refilterMenuAfterClick() {
  if (!isHomePage()) return;

  setTimeout(filterRecommendationMenu, 120);
  setTimeout(filterRecommendationMenu, 400);
}

function initializeNavigationGuards() {
  document.addEventListener('click', refilterMenuAfterClick, true);
  document.addEventListener('click', guardNavigation, true);
  document.addEventListener('auxclick', guardNavigation, true);
}
