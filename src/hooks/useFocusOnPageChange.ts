import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

// After moving to a new page, puts focus on that page's main heading.
// Screen reader users then hear the new page's name, the same as on a normal page load.
export function useFocusOnPageChange() {
  const location = useLocation();

  // Remembers which page we were on last time.
  // Starting with the current page means nothing happens on the first load,
  // so we never pull focus away when someone first opens the site.
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    // Only react when the page itself changes.
    // Changing a category filter keeps the same page, so focus stays on the filter.
    if (previousPath.current === location.pathname) {
      return;
    }
    previousPath.current = location.pathname;

    // New pages should start at the top, like a normal website
    window.scrollTo(0, 0);

    const heading = document.querySelector("main h1");

    // querySelector could return nothing. This check also tells TypeScript
    // the heading is a normal page element that can take focus.
    if (heading instanceof HTMLElement) {
      // tabindex="-1" lets code focus the heading
      // without adding it to the Tab key order
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }, [location.pathname]);
}