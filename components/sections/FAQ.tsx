"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const QUESTIONS = [
  {
    q: "How is this different from API-level RBAC?",
    a: "RBAC controls who can call an endpoint. ArmorIQ controls why a call is happening — verifying that the agent's stated intent matches the action it's about to take. Two different layers; you should run both.",
  },
  {
    q: "Does it slow down my agent?",
    a: "Median verdict latency is under 4ms. The verifier runs in-process (or as a sidecar) and is on the same path as the tool call, not a network round-trip away.",
  },
  {
    q: "What if the agent invents a new tool at runtime?",
    a: "Unsigned tools fail closed. The agent cannot call anything that wasn't declared in its signed policy at provisioning time, and the policy itself can't be rewritten by the agent.",
  },
  {
    q: "What models / frameworks does it work with?",
    a: "Anything that funnels through a tool-calling layer — LangChain, OpenAI Agents, CrewAI, AutoGen, Vercel AI, LlamaIndex, or your own. ArmorIQ wraps the call site, not the model.",
  },
  {
    q: "Where does the policy live?",
    a: "Issued by your control plane, signed with your key, served from anywhere. We don't hold it; we just verify it. Audit trail is signed and append-only.",
  },
];

export function FAQ() {
  const root = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.from(".faq-eyebrow, .faq-title", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
      gsap.from(".faq-row", {
        opacity: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".faq-list", start: "top 85%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="faq" className="py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <p className="faq-eyebrow font-mono text-[12px] tracking-widest text-primary uppercase">
          FAQ
        </p>
        <h2 className="faq-title mt-3 text-[36px] sm:text-[44px] leading-[1.05] tracking-tight font-bold text-ink text-balance">
          The questions engineers actually ask.
        </h2>

        <ul className="faq-list mt-12 space-y-3">
          {QUESTIONS.map((item, i) => {
            const open = openIdx === i;
            return (
              <li
                key={i}
                className="faq-row rounded-xl border border-stroke bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : i)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4"
                >
                  <span className="text-[16px] font-medium text-ink">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 w-7 h-7 rounded-full border border-stroke-strong flex items-center justify-center transition-transform ${
                      open ? "rotate-45 bg-ink text-white border-ink" : "text-ink"
                    }`}
                    aria-hidden
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12">
                      <path
                        d="M6 1v10M1 6h10"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-muted">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
