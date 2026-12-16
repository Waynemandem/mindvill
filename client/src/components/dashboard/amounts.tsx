"use client";

// "Hide amounts" for checking the dashboard on a bus or in a banking hall. The choice is
// remembered on this device. useSyncExternalStore keeps the server render (amounts shown)
// and the first client render in agreement, then switches to the saved choice.
import { useSyncExternalStore } from "react";
import { formatNaira } from "@/lib/money";
import { EyeIcon, EyeOffIcon } from "./icons";

const KEY = "mv:hide-amounts";
const EVENT = "mv:hide-amounts-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}
const read = () => localStorage.getItem(KEY) === "1";

export function useAmountsHidden() {
  return useSyncExternalStore(subscribe, read, () => false);
}

function setHidden(hidden: boolean) {
  localStorage.setItem(KEY, hidden ? "1" : "0");
  window.dispatchEvent(new Event(EVENT));
}

export function HideAmountsToggle({ className = "" }: { className?: string }) {
  const hidden = useAmountsHidden();
  return (
    <button
      type="button"
      onClick={() => setHidden(!hidden)}
      aria-pressed={hidden}
      className={`inline-flex h-10 items-center gap-2 rounded-full border border-sand bg-paper px-3.5 text-sm font-medium text-ink transition-colors hover:border-ink/30 ${className}`}
    >
      {hidden ? <EyeOffIcon width={18} height={18} /> : <EyeIcon width={18} height={18} />}
      <span>{hidden ? "Show amounts" : "Hide amounts"}</span>
    </button>
  );
}

/** A naira amount that blurs when the seller has hidden amounts. */
export function Amount({ kobo, zero = "₦0", className = "" }: { kobo: number; zero?: string; className?: string }) {
  const hidden = useAmountsHidden();
  const text = kobo === 0 ? zero : formatNaira(kobo);
  return (
    <span className={`tabular relative inline-block ${className}`}>
      <span aria-hidden={hidden} className={`transition-[filter] duration-200 ${hidden ? "select-none blur-[9px]" : ""}`}>
        {text}
      </span>
      {hidden && <span className="sr-only">Amount hidden</span>}
    </span>
  );
}
