"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const FRAMEWORKS = ["LangChain", "OpenAI Agents", "CrewAI", "AutoGen", "Vercel AI", "LlamaIndex"];

export function TrustBar() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".trust-item", {
        opacity: 0,
        y: 8,
        duration: 0.5,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 90%" },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-label="Compatible frameworks"
      className="border-y border-stroke bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 lg:py-10">
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <p className="trust-item shrink-0 font-mono text-[11px] tracking-widest uppercase text-ink-soft">
            Drops into your stack ·
          </p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {FRAMEWORKS.map((f) => (
              <li
                key={f}
                className="trust-item text-[15px] font-medium text-ink/70 hover:text-ink transition-colors"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
