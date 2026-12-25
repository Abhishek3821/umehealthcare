"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
function subscribe(change: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}

/** True when the device asks for less motion. False during hydration, so server and browser markup match. */
export function useStill() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
