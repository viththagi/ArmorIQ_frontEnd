"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function CTA() {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useGSAP(
    () => {
      gsap.from(".cta-card", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
      gsap.from(".cta-bg-blob", {
        scale: 0.6,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="cta"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div
        className="cta-bg-blob absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/15 blur-3xl pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        <div className="cta-card rounded-3xl bg-ink text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-scanlines opacity-30 pointer-events-none" aria-hidden />
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/15 blur-3xl rounded-full pointer-events-none" aria-hidden />

          <div className="relative">
            <p className="font-mono text-[11px] tracking-widest uppercase text-primary">
              Get started
            </p>
            <h2 className="mt-3 text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.05] font-bold tracking-tight text-balance">
              Put a signed firewall in front of your agents.
            </h2>
            <p className="mt-5 max-w-xl text-[16px] text-white/70 leading-relaxed">
              Private beta is open to teams running agents in production.
              Drop your email, we&rsquo;ll send a signed install token within
              a day.
            </p>

            <form
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg"
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.includes("@")) return;
                setSubmitted(true);
              }}
            >
              <label className="sr-only" htmlFor="cta-email">
                Work email
              </label>
              <input
                id="cta-email"
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitted}
                className="flex-1 rounded-full bg-white/10 border border-white/15 px-5 py-3 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                disabled={submitted}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-white text-[14px] font-medium px-6 py-3 transition-colors disabled:opacity-60"
              >
                {submitted ? "Token queued ✓" : "Request access"}
              </button>
            </form>

            <p className="mt-4 text-[12px] font-mono text-white/40">
              {submitted
                ? `signed_at=${new Date().toISOString()} · verdict=ALLOW`
                : "no spam · only your install token + onboarding link"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
