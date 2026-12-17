"use client";

import { useState } from "react";

export function ShareButton({ title, url, className = "" }: { title: string; url: string; className?: string }) {
  const [done, setDone] = useState(false);

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return; // closed the share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      window.prompt("Copy this link", url);
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className={`inline-flex h-10 items-center gap-2 rounded-full border border-navy/15 bg-frost/80 px-4 text-sm font-semibold text-navy backdrop-blur transition-colors hover:bg-frost ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 15V4" /><path d="m7.5 8 4.5-4.5L16.5 8" /><path d="M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" />
      </svg>
      {done ? "Link copied" : "Share"}
    </button>
  );
}
