'use strict';

/* Initialization */

function initialize() {
  if (redirectDirectShortsPage() || redirectChannelPage()) {
    return;
  }

  updatePageState();
  processMinimalDom();

  initializeNavigation();
  initializeNavigationGuards();
  initializeObserver();
}

initialize();
