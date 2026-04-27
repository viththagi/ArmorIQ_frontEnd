"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Cell = "yes" | "partial" | "no";

const ROWS: { feature: string; rbac: Cell; filter: Cell; observ: Cell; armoriq: Cell; note?: string }[] = [
  { feature: "Stops the call before side effects", rbac: "no", filter: "no", observ: "no", armoriq: "yes" },
  { feature: "Cryptographically signed policy", rbac: "no", filter: "no", observ: "no", armoriq: "yes" },
  { feature: "Works across model + framework", rbac: "partial", filter: "partial", observ: "yes", armoriq: "yes" },
  { feature: "Survives prompt injection", rbac: "no", filter: "no", observ: "no", armoriq: "yes" },
  { feature: "Sub-4ms verdict latency", rbac: "yes", filter: "partial", observ: "yes", armoriq: "yes" },
  { feature: "Audit trail with signed verdicts", rbac: "no", filter: "no", observ: "partial", armoriq: "yes" },
];

export function Differentiation() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".diff-eyebrow, .diff-title, .diff-lede", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".diff-heading", start: "top 80%" },
      });

      gsap.from(".diff-table-row", {
        opacity: 0,
        y: 14,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".diff-table", start: "top 75%" },
      });

      gsap.from(".diff-table-head", {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: ".diff-table", start: "top 78%" },
      });

      // Highlight column animates in last
      gsap.from(".diff-highlight", {
        opacity: 0,
        scaleY: 0.94,
        transformOrigin: "top",
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".diff-table", start: "top 78%" },
      });

      // Checkmarks draw in via stroke-dashoffset
      gsap.utils.toArray<SVGPathElement>(".cell-tick").forEach((path) => {
        const len = path.getTotalLength?.() ?? 24;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: path, start: "top 90%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="differentiation"
      className="relative py-24 lg:py-32 bg-surface"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="diff-heading max-w-2xl">
          <p className="diff-eyebrow font-mono text-[12px] tracking-widest text-primary uppercase">
            Why ArmorIQ
          </p>
          <h2 className="diff-title mt-3 text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.05] tracking-tight font-bold text-ink text-balance">
            Other tools watch. ArmorIQ stops.
          </h2>
          <p className="diff-lede mt-5 text-[17px] leading-relaxed text-ink-muted text-balance">
            Most agent &ldquo;security&rdquo; today is post-hoc — logs, dashboards,
            sometimes a filter on the prompt. Useful, but never on the
            critical path. ArmorIQ is.
          </p>
        </div>

        <div className="diff-table mt-14 lg:mt-16 relative">
          {/* highlight column underlay */}
          <div
            className="diff-highlight hidden md:block absolute top-0 right-0 w-[24%] lg:w-[22%] h-full rounded-2xl bg-white border-2 border-primary shadow-[0_24px_60px_-30px_rgba(224,123,76,0.4)] z-0"
            aria-hidden
          />

          <div className="relative z-10 overflow-x-auto no-scrollbar">
            <table className="w-full min-w-[640px] border-separate border-spacing-0">
              <thead>
                <tr className="diff-table-head">
                  <th className="text-left text-[12px] font-mono uppercase tracking-widest text-ink-soft px-3 pb-4 w-[30%]">
                    Capability
                  </th>
                  <th className="text-center text-[13px] font-medium text-ink-soft px-2 pb-4 w-[16%]">
                    RBAC
                  </th>
                  <th className="text-center text-[13px] font-medium text-ink-soft px-2 pb-4 w-[16%]">
                    Prompt filter
                  </th>
                  <th className="text-center text-[13px] font-medium text-ink-soft px-2 pb-4 w-[16%]">
                    Observability
                  </th>
                  <th className="text-center text-[13px] font-bold text-primary px-2 pb-4 w-[22%]">
                    <span className="inline-flex flex-col items-center gap-1">
                      ArmorIQ
                      <span className="font-mono text-[10px] text-ink-soft tracking-wider">
                        signed · 0xa3f…e2b
                      </span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <tr
                    key={i}
                    className="diff-table-row group"
                  >
                    <td className="px-3 py-4 text-[14px] lg:text-[15px] text-ink border-t border-stroke align-middle">
                      {row.feature}
                    </td>
                    <CellTd value={row.rbac} />
                    <CellTd value={row.filter} />
                    <CellTd value={row.observ} />
                    <CellTd value={row.armoriq} highlight />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-8 text-[13px] text-ink-soft font-mono text-center">
          <span className="text-success">●</span> supported &nbsp;·&nbsp;
          <span className="text-primary">◐</span> partial &nbsp;·&nbsp;
          <span className="text-danger">○</span> not supported
        </p>
      </div>
    </section>
  );
}

function CellTd({ value, highlight }: { value: Cell; highlight?: boolean }) {
  return (
    <td
      className={`px-2 py-4 text-center border-t border-stroke align-middle ${
        highlight ? "bg-transparent" : ""
      }`}
    >
      <CellGlyph value={value} highlight={highlight} />
    </td>
  );
}

function CellGlyph({ value, highlight }: { value: Cell; highlight?: boolean }) {
  if (value === "yes") {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-label="Yes">
          <circle
            cx="12"
            cy="12"
            r="11"
            stroke={highlight ? "var(--color-primary)" : "var(--color-success)"}
            strokeWidth="1.5"
            opacity="0.25"
          />
          <path
            className="cell-tick"
            d="M7 12.5l3.2 3.2L17 9"
            stroke={highlight ? "var(--color-primary)" : "var(--color-success)"}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-label="Partial">
          <circle cx="12" cy="12" r="9" fill="none" stroke="var(--color-ink-soft)" strokeWidth="1.5" opacity="0.4" />
          <path d="M12 3a9 9 0 0 1 0 18z" fill="var(--color-primary)" opacity="0.7" />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-7 h-7" aria-label="No">
      <svg width="20" height="20" viewBox="0 0 24 24">
        <line
          x1="5"
          y1="12"
          x2="19"
          y2="12"
          stroke="var(--color-ink-soft)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </span>
  );
}
