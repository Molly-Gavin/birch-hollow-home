import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

// Checks whether a link sent the "moveFocus" note.
// A link's state can be anything, or nothing at all, so it comes in
// as "unknown". Each check below narrows it down, the same toy box idea
// as before: is it something? Is it an object? Does it have moveFocus?
function wantsFocusMove(state: unknown): boolean {
  return (
    typeof state === "object" &&
    state !== null &&
    "moveFocus" in state &&
    state.moveFocus === true
  );
}

// Moves focus to the main heading after navigating, so screen reader users
// hear where they are. It runs when the page changes, or when a link
// asks for it with the "moveFocus" note (like the footer filter links).
export function useFocusOnPageChange() {
  const location = useLocation();

  // Every click on a link gives the location a new "key".
  // Starting with the current key means nothing happens on the first load,
  // so we never pull focus away when someone first opens the site.
  const previousKey = useRef(location.key);
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    // Same key means no link was clicked, so do nothing
    if (previousKey.current === location.key) {
      return;
    }
    previousKey.current = location.key;

    const pageChanged = previousPath.current !== location.pathname;
    previousPath.current = location.pathname;

    // Filter buttons at the top keep the same page and send no note,
    // so focus stays on the filters. That's still what we want there.
    if (!pageChanged && !wantsFocusMove(location.state)) {
      return;
    }

    // Start at the top, like a normal page load
    window.scrollTo(0, 0);

    const heading = document.querySelector("main h1");

    // querySelector could return nothing, so check before focusing
    if (heading instanceof HTMLElement) {
      // tabindex="-1" lets code focus the heading
      // without adding it to the Tab key order
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }, [location.key, location.pathname, location.state]);
}