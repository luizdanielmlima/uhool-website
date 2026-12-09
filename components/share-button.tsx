"use client";

import { useState } from "react";

type Props = { title: string; url: string };

/**
 * Opens the phone's share sheet where the browser supports it (WhatsApp,
 * Instagram...), and otherwise copies the link.
 */
export function ShareButton({ title, url }: Props) {
  const [copied, setCopied] = useState(false);

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // The person closed the share sheet.
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <button type="button" className="btn btn--white event-hero__share" onClick={share}>
      {copied ? "LINK COPIADO!" : "COMPARTILHAR"}
    </button>
  );
}
