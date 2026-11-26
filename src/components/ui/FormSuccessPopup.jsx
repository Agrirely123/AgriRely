"use client";

import { useEffect } from "react";

export default function FormSuccessPopup({
  open,
  onClose,
  title = "Message sent",
  message = "We'll get back to you soon.",
}) {
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);

    const timer = window.setTimeout(() => {
      onClose?.();
    }, 4200);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-5 sm:pt-7"
      role="status"
      aria-live="polite"
      aria-labelledby="form-success-title"
    >
      <div className="pointer-events-auto relative w-full max-w-md overflow-hidden rounded-md border border-line bg-surface shadow-[0_18px_50px_rgba(26,63,115,0.16)] animate-[toast-in_0.35s_cubic-bezier(0.22,1,0.36,1)_both]">
        <div className="absolute inset-y-0 left-0 w-[3px] bg-accent" aria-hidden="true" />

        <div className="flex items-start gap-3.5 px-4 py-4 pl-5 sm:px-5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent/15 text-brand-deep">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path
                d="M20 6 9 17l-5-5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="min-w-0 flex-1 pr-1">
            <p
              id="form-success-title"
              className="font-display text-[1.05rem] font-semibold leading-snug text-brand-deep"
            >
              {title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{message}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-md p-1.5 text-muted transition hover:bg-surface-soft hover:text-brand-deep"
            aria-label="Dismiss"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
