"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const STEPS = [
  {
    n: "01",
    title: "Sign intent",
    body: "When the agent is provisioned, ArmorIQ derives a cryptographic policy of what it is allowed to do — signed, versioned, attached.",
    code: `policy = sign({
  agent: "ag_01H7",
  scope: ["db.read",
          "email.notify"],
  ttl: 3600
})`,
    label: "policy.signed",
  },
  {
    n: "02",
    title: "Verify on every call",
    body: "Each tool call is intercepted before execution. ArmorIQ checks the call against the agent's signed policy in under 4ms.",
    code: `verify({
  hash: "0xa3f…e2b",
  call: "db.query",
  policy: policy
})`,
    label: "verdict.computed",
  },
  {
    n: "03",
    title: "Allow or block",
    body: "Authorized calls pass through untouched. Unauthorized calls are stopped before the side effect happens — and logged with a signed verdict.",
    code: `// allow
=> exec(call)
// deny
=> raise PolicyDenied(
     reason, signature)`,
    label: "decision.enforced",
  },
];

export function Platform() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".platform-eyebrow, .platform-title, .platform-lede", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".platform-heading", start: "top 80%" },
      });

      // Connector line draws in
      gsap.set(".platform-connector", { strokeDasharray: 1000, strokeDashoffset: 1000 });
      gsap.to(".platform-connector", {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".platform-flow",
          start: "top 70%",
        },
      });

      // Each step animates in, then the hash pill traces between them
      gsap.utils.toArray<HTMLElement>(".platform-step").forEach((step, i) => {
        gsap.from(step, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          delay: i * 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".platform-flow", start: "top 70%" },
        });
        // number stamp pop
        const num = step.querySelector(".step-num");
        if (num) {
          gsap.from(num, {
            scale: 0,
            duration: 0.5,
            delay: i * 0.12 + 0.2,
            ease: "back.out(2)",
            scrollTrigger: { trigger: ".platform-flow", start: "top 70%" },
          });
        }
      });

      // Hash pill loops between steps after section enters view
      ScrollTrigger.create({
        trigger: ".platform-flow",
        start: "top 60%",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
          tl.fromTo(
            ".hash-pill",
            { xPercent: 0, opacity: 0 },
            { opacity: 1, duration: 0.2 }
          )
            .to(".hash-pill", {
              xPercent: 100,
              duration: 1.2,
              ease: "power1.inOut",
            })
            .to(".hash-pill", {
              xPercent: 200,
              duration: 1.2,
              ease: "power1.inOut",
            })
            .to(".hash-pill", { opacity: 0, duration: 0.2 });
        },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="platform"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" aria-hidden />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <div className="platform-heading max-w-2xl">
          <p className="platform-eyebrow font-mono text-[12px] tracking-widest text-primary uppercase">
            How it works
          </p>
          <h2 className="platform-title mt-3 text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.05] tracking-tight font-bold text-ink text-balance">
            One signed policy. Every tool call verified.
          </h2>
          <p className="platform-lede mt-5 text-[17px] leading-relaxed text-ink-muted text-balance">
            ArmorIQ sits between your agent and the tools it can call. No new
            framework. No model changes. Just a cryptographic gate the agent
            cannot bypass.
          </p>
        </div>

        <div className="platform-flow mt-16 lg:mt-20 relative">
          {/* Hash pill that animates across the row (desktop) */}
          <div className="hidden lg:block absolute top-[88px] left-[16%] w-[68%] h-px pointer-events-none">
            <div
              className="hash-pill absolute -top-3 left-0 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-ink text-white px-2.5 py-1 font-mono text-[10px] shadow-md"
              style={{ opacity: 0 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              0xa3f…e2b
            </div>
          </div>

          {/* Connector line (desktop only) */}
          <svg
            className="hidden lg:block absolute top-[88px] left-[16%] w-[68%] h-px overflow-visible pointer-events-none"
            viewBox="0 0 800 4"
            preserveAspectRatio="none"
          >
            <line
              className="platform-connector"
              x1="0"
              y1="2"
              x2="800"
              y2="2"
              stroke="var(--color-stroke-strong)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </svg>

          <ol className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {STEPS.map((s) => (
              <li
                key={s.n}
                className="platform-step relative rounded-2xl border border-stroke bg-white p-6 lg:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="step-num inline-flex items-center justify-center w-12 h-12 rounded-xl bg-ink text-white font-mono text-[14px]">
                    {s.n}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-ink-soft uppercase">
                    {s.label}
                  </span>
                </div>
                <h3 className="mt-5 text-[22px] font-bold text-ink tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {s.body}
                </p>
                <pre className="mt-5 rounded-lg bg-surface-2/70 border border-stroke px-3 py-3 font-mono text-[12px] leading-relaxed text-ink overflow-x-auto no-scrollbar">
                  <code>{s.code}</code>
                </pre>
              </li>
            ))}
          </ol>
        </div>

        {/* Bottom callout */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stroke bg-surface px-6 py-5">
          <div>
            <div className="font-mono text-[11px] tracking-widest text-primary uppercase">
              By the numbers
            </div>
            <div className="mt-1 text-[16px] text-ink-muted">
              Median verdict latency under 4ms · zero side-channel leaks · no
              changes to your agent code.
            </div>
          </div>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-primary text-white text-[14px] font-medium px-5 py-3 transition-colors"
          >
            See it on your stack
          </a>
        </div>
      </div>
    </section>
  );
}
