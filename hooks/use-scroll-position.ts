"use client";

import { useSyncExternalStore } from "react";
import { navbar } from "@/lib/layout";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getScrollY() {
  return window.scrollY;
}

function getServerScrollY() {
  return 0;
}

export function useScrollPosition() {
  const scrollY = useSyncExternalStore(
    subscribe,
    getScrollY,
    getServerScrollY,
  );

  return {
    scrollY,
    isScrolled: scrollY > navbar.scrollThreshold,
    hasShadow: scrollY > navbar.scrollShadowThreshold,
  };
}
