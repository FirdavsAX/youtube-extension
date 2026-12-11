'use strict';

/* Page State */

function updatePageState() {
  const html = document.documentElement;

  for (const className of MODE_CLASSES) {
    html.classList.remove(className);
  }

  if (isHomePage()) {
    html.classList.add(HOME_CLASS);
  }

  if (isWatchPage()) {
    html.classList.add(WATCH_CLASS);
  }

  if (isSearchPage()) {
    html.classList.add(SEARCH_CLASS);
  }
}
