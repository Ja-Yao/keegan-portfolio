import { EMAIL_ADDRESS, socials } from "@/lib/constants";
import { ArrowUpRight, Check, Copy, FileDown, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function CorrespondenceFooter() {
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
      className="w-full scroll-mt-20 border-t border-outline-variant bg-surface"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-12 m3-md:px-6 m3-md:py-16 m3-exp:px-8 m3-lg:px-12 m3-lg:py-20">
        <div className="grid gap-10 m3-exp:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] m3-exp:gap-12">
          <div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-on-surface m3-exp:text-3xl">
              Correspondence
            </h2>
            <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-on-surface-variant">
              Open to research collaborations or questions about optimal
              transport, geometric algorithms, and machine learning.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy("cta-email", EMAIL_ADDRESS)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-on-primary outline-none m3-motion-interactive hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] active:rounded-lg"
              >
                {copiedKey === "cta-email" ? (
                  <>
                    <Check className="size-4" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Mail className="size-4" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
              <a
                href="/cv.pdf"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-secondary-container px-5 text-sm font-medium text-on-secondary-container outline-none m3-motion-interactive hover:bg-surface-container-highest focus-visible:ring-2 focus-visible:ring-ring active:rounded-lg"
              >
                <FileDown className="size-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
            <span className="sr-only" aria-live="polite">
              {copiedKey === "cta-email"
                ? "Email address copied to clipboard"
                : copiedKey
                  ? "Copied to clipboard"
                  : ""}
            </span>
          </div>

          <dl className="divide-y divide-outline-variant/70 m3-exp:divide-y-0">
            {socials.map((s) => {
              const isCopied = copiedKey === s.label;
              return (
                <div
                  key={s.label}
                  className="grid min-h-12 grid-cols-[6.75rem_minmax(0,1fr)] items-center gap-x-4 py-1.5 m3-md:grid-cols-[8.5rem_minmax(0,1fr)]"
                >
                  <dt className="text-sm text-on-surface-variant">{s.label}</dt>
                  <dd className="flex min-w-0 items-center gap-2">
                    {s.copyValue ? (
                      <>
                        <a
                          href={s.href}
                          target={
                            s.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            s.href.startsWith("http") ? "noreferrer" : undefined
                          }
                          className="truncate text-sm font-medium text-on-surface underline-offset-4 hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                          {s.displayValue}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(s.label, s.copyValue!)}
                          aria-label={`Copy ${s.label}`}
                          className="relative grid size-8 shrink-0 place-items-center rounded-full text-on-surface-variant outline-none m3-motion-interactive before:absolute before:-inset-2 hover:bg-surface-container-high hover:text-on-surface focus-visible:ring-2 focus-visible:ring-ring active:rounded-sm"
                        >
                          {isCopied ? (
                            <Check
                              className="size-4 text-primary"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy className="size-4" aria-hidden="true" />
                          )}
                        </button>
                      </>
                    ) : (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex min-h-11 items-center gap-1.5 truncate text-sm font-medium text-on-surface underline-offset-4 hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      >
                        <span className="truncate">{s.displayValue}</span>
                        <ArrowUpRight
                          className="size-4 shrink-0 text-on-surface-variant m3-motion-interactive group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-outline-variant pt-6 text-xs text-on-surface-variant">
          <span>Keegan Yao</span>
          <span>Computer Science Researcher</span>
          <span>Burlington, VT</span>
          <span className="tabular-nums">2026</span>
        </div>
      </div>
    </footer>
  );
}
