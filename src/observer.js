'use strict';

/* Mutation Observer */

function initializeObserver() {
  const pending = new Set();
  let scheduled = false;

  function flush() {
    scheduled = false;

    const nodes = [...pending];
    pending.clear();

    for (const node of nodes) {
      if (node.isConnected) processMinimalDom(node);
    }

    limitHomeVideos();
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(flush);
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'attributes') {
        if (mutation.target instanceof Element) pending.add(mutation.target);
        continue;
      }

      for (const node of mutation.addedNodes) {
        if (node instanceof Element) pending.add(node);
      }
    }

    if (pending.size) schedule();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['href'],
  });
}
