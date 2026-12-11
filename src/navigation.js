'use strict';

/* Spa Navigation */

function initializeNavigation() {
  window.addEventListener(
    'yt-navigate-start',
    () => {
      /*
         Don't strip mode classes here: it flashes the unrestricted UI.
         Only guard against Shorts/channel targets, then wait for finish.
      */
      redirectDirectShortsPage();
      redirectChannelPage();
    },
    { passive: true },
  );

  window.addEventListener(
    'yt-navigate-finish',
    () => {
      if (redirectDirectShortsPage() || redirectChannelPage()) return;
      updatePageState();
      processMinimalDom();
    },
    { passive: true },
  );

  window.addEventListener(
    'popstate',
    () => {
      if (redirectDirectShortsPage() || redirectChannelPage()) return;
      updatePageState();
      processMinimalDom();
    },
    { passive: true },
  );
}
