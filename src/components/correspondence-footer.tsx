import { SOCIAL_ICONS } from "@/lib/social-icons";
import { useLoaderData } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function CorrespondenceFooter() {
  const { profile } = useLoaderData({ from: "__root__" });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
        timerRef.current = null;
      }, 2400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <footer
      id="contact"
      className="flex w-full scroll-mt-20 flex-col gap-10 border-t border-outline-variant pt-10 m3-md:gap-12 m3-md:pt-14"
    >
      {/* Main Correspondence Grid */}
      <div className="grid gap-8 m3-exp:grid-cols-12 m3-exp:items-start m3-exp:gap-8">
        <div className="m3-exp:col-span-6">
          <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:text-3xl">
            Correspondence
          </h2>
          <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-on-surface-variant">
            Open to research collaborations or questions about optimal
            transport, geometric algorithms, and machine learning.
          </p>
          <span className="sr-only" aria-live="polite">
            {copiedKey ? `${copiedKey} copied to clipboard` : ""}
          </span>
        </div>

        <dl className="flex flex-col gap-0.5 m3-exp:col-span-6">
          {profile.socials.map((s) => {
            const isCopied = copiedKey === s.label;
            const icon = SOCIAL_ICONS[s.iconKey];

            if (!s.copyValue) {
              return (
                <div key={s.label} className="group/item">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-14 items-center gap-3.5 rounded-sm bg-surface-container-low px-4 py-2 outline-none m3-motion-interactive group-first/item:rounded-t-xl group-last/item:rounded-b-xl hover:rounded-lg hover:bg-surface-container-high focus-visible:ring-2 focus-visible:ring-ring active:rounded-xl"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-container text-on-surface-variant"
                    >
                      {icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs font-medium text-on-surface-variant">
                        {s.label}
                      </dt>
                      <dd className="truncate text-sm font-medium text-on-surface group-hover:text-primary">
                        {s.displayValue}
                      </dd>
                    </div>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-on-surface-variant m3-motion-interactive group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              );
            }

            return (
              <div
                key={s.label}
                className="flex min-h-14 items-center gap-3.5 rounded-sm bg-surface-container-low px-4 py-2 m3-motion-interactive first:rounded-t-xl last:rounded-b-xl hover:rounded-lg hover:bg-surface-container-high"
              >
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-container text-on-surface-variant"
                >
                  {icon}
                </span>
                <div className="min-w-0 flex-1">
                  <dt className="text-xs font-medium text-on-surface-variant">
                    {s.label}
                  </dt>
                  <dd className="min-w-0">
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                      className="inline-flex min-h-11 max-w-full items-center truncate text-sm font-medium text-on-surface underline-offset-4 hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      <span className="truncate">{s.displayValue}</span>
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(s.label, s.copyValue!)}
                  aria-label={`Copy ${s.label}`}
                  className="relative grid size-8 shrink-0 place-items-center rounded-full bg-surface-container text-on-surface-variant outline-none m3-motion-interactive before:absolute before:-inset-2 hover:bg-secondary-container hover:text-on-secondary-container focus-visible:ring-2 focus-visible:ring-ring active:rounded-md"
                >
                  {isCopied ? (
                    <Check className="size-4 text-primary" aria-hidden="true" />
                  ) : (
                    <Copy className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            );
          })}
        </dl>
      </div>

      {/* Running Colophon Strip */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-outline-variant pt-6 pb-2 text-xs text-on-surface-variant">
        <span>{profile.ownerName}</span>
        <span>{profile.role}</span>
        <span>{profile.location}</span>
        <span className="tabular-nums">2026</span>
      </div>
    </footer>
  );
}
