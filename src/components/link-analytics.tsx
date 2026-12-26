"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useEffect } from "react";

const PRIVATE = /^(mailto:|tel:|https:\/\/api\.whatsapp\.com)/;
// Sites whose analytics we (or the team) can read. Never tag this site's own links:
// UTMs on internal links overwrite where the visitor really came from.
const TAGGED = /(^|\.)(budeglobal\.in|circuitdigest\.(cloud|com))$/;

function addUtm(link: HTMLAnchorElement, location: string) {
  if (!TAGGED.test(link.hostname) || link.hostname === window.location.hostname) return;
  const url = new URL(link.href);
  if (url.searchParams.has("utm_source")) return;
  url.searchParams.set("utm_source", "aravind-portfolio");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "portfolio");
  url.searchParams.set("utm_content", location);
  link.href = url.href;
}

// One listener on the document covers every link, including ones added later.
function track(event: MouseEvent) {
  if (event.type === "auxclick" && event.button !== 1) return; // middle click only, not right click
  const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
  if (!link) return;

  const place = link.closest("section[id], #dock, header, footer");
  const location = place?.id || place?.tagName.toLowerCase() || "page";
  sendGAEvent("event", "link_click", {
    // GA forbids sending email addresses and phone numbers, so keep only the kind of link.
    link_url: PRIVATE.exec(link.href)?.[0] ?? link.href.replace(/[?&]utm_source=.*$/, "").replace(/\/$/, ""), // "/blog" and "/blog/" are one page
    link_text: (link.innerText.replace(/\s+/g, " ").trim() || link.ariaLabel || "").slice(0, 100),
    link_location: location,
  });
  addUtm(link, location); // runs before the browser follows the link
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
