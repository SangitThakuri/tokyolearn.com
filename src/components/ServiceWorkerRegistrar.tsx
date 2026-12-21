"use client";

import { useEffect } from "react";

/** Registers the small offline cache. No state, safe to render on the server. */
export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Offline support is a progressive enhancement.
      });
    }
  }, []);
  return null;
}
