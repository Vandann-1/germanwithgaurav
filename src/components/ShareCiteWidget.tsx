"use client";

import React, { useState } from "react";
import { Share2, Copy, Check } from "lucide-react";

interface ShareCiteWidgetProps {
  title: string;
  url: string;
}

export function ShareCiteWidget({ title, url }: ShareCiteWidgetProps) {
  const [copied, setCopied] = useState(false);

  const citationText = `Raghuvanshi, G. "${title}". German With Gaurav, ${url}`;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${title} — ${url}`
  )}`;
  const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    url
  )}`;

  return (
    <aside
      aria-label="Share or cite this resource"
      className="bg-[var(--color-bg-soft)] border border-[var(--color-border)] rounded-2xl p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Share2 className="w-4 h-4 text-[var(--color-secondary)]" aria-hidden="true" />
          <p className="text-sm font-bold text-[var(--color-text)]">
            Share or Cite This Resource
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold bg-white border border-[var(--color-border-strong)] text-[var(--color-text)] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)] transition-colors"
          >
            Share on WhatsApp
          </a>
          <a
            href={linkedinShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold bg-white border border-[var(--color-border-strong)] text-[var(--color-text)] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)] transition-colors"
          >
            Share on LinkedIn
          </a>
          <button
            type="button"
            onClick={handleCopyCitation}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold btn-cta-primary cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Citation Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Citation</span>
              </>
            )}
          </button>
        </div>
      </div>

      <p className="text-xs text-[var(--color-text-muted)] bg-white border border-[var(--color-border)] rounded-xl p-3 font-mono break-words">
        {citationText}
      </p>
    </aside>
  );
}
