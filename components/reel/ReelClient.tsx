"use client";

import { useEffect } from "react";

/** Starts the reel engine once the static markup is on the page. */
export function ReelClient() {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    import("@/lib/reel/engine").then(({ startReel }) => {
      const root = document.getElementById("reel");
      if (!cancelled && root) stop = startReel(root);
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);
  return null;
}
