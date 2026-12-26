"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useEffect } from "react";

const PRIVATE = /^(mailto:|tel:|https:\/\/api\.whatsapp\.com)/;

// One listener on the document covers every link, including ones added later.
function track(event: MouseEvent) {
  if (event.type === "auxclick" && event.button !== 1) return; // middle click only, not right click
  const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
  if (!link) return;

  const place = link.closest("section[id], #dock, header, footer");
  sendGAEvent("event", "link_click", {
    // GA forbids sending email addresses and phone numbers, so keep only the kind of link.
    link_url: PRIVATE.exec(link.href)?.[0] ?? link.href.replace(/\/$/, ""), // "/blog" and "/blog/" are one page
    link_text: (link.innerText.replace(/\s+/g, " ").trim() || link.ariaLabel || "").slice(0, 100),
    link_location: place?.id || place?.tagName.toLowerCase() || "page",
  });
}

export function LinkAnalytics() {
  useEffect(() => {
    // Capture phase: still runs if a component stops the event.
    document.addEventListener("click", track, true);
    document.addEventListener("auxclick", track, true);
    return () => {
      document.removeEventListener("click", track, true);
      document.removeEventListener("auxclick", track, true);
    };
  }, []);
  return null;
}
