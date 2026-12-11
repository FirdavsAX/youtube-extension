'use strict';

/* Routing */

function isHomePage() {
  return location.pathname === '/';
}

function isWatchPage() {
  return location.pathname === '/watch';
}

function isSearchPage() {
  return location.pathname === '/results';
}
