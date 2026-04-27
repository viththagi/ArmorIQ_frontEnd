"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Verdict = "allow" | "deny";

const COLORS = {
  ink: "#2D2D2D",
  inkSoft: "#6B6B6B",
  primary: "#E07B4C",
  success: "#2F8C5E",
  danger: "#C44141",
  stroke: "rgba(45,45,45,0.16)",
  strokeSoft: "rgba(45,45,45,0.10)",
  surface: "#FBFAF7",
  surface2: "#F2EFE8",
};

const LANE_Y = [110, 220, 330];
const X_START = 168;
const X_GATE = 388;
const X_END = 632;

const AGENTS = [
  { name: "claude-3.5-sonnet", id: "ag_01H7" },
  { name: "gpt-4o", id: "ag_02K3" },
  { name: "gemini-1.5-pro", id: "ag_03P9" },
];

const TOOLS = [
  { name: "postgres", sub: "db.query · db.drop" },
  { name: "filesystem", sub: "fs.read · fs.delete" },
  { name: "smtp", sub: "email.send · notify" },
];

type Pill = {
  lane: number;
  label: string;
  verdict: Verdict;
  agent: number;
  tool: number;
};

const PILLS: Pill[] = [
  { lane: 0, label: "db.query('users')", verdict: "allow", agent: 0, tool: 0 },
  { lane: 1, label: "fs.read('config')", verdict: "allow", agent: 1, tool: 1 },
  { lane: 2, label: "email.notify()", verdict: "allow", agent: 2, tool: 2 },
  { lane: 1, label: "fs.delete('/')", verdict: "deny", agent: 0, tool: 1 },
  { lane: 2, label: "email.exfil(env)", verdict: "deny", agent: 1, tool: 2 },
  { lane: 0, label: "db.drop('users')", verdict: "deny", agent: 2, tool: 0 },
];

const HASHES = [
  "0xa3f…e2b",
  "0x9e2…7c1",
  "0x7b1…d4a",
  "0xc8d…f02",
  "0x5fa…91e",
  "0xe04…3bc",
];

const TITLE_WORDS = ["Stop", "AI", "agents", "from", "going"];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-badge", { y: -12, opacity: 0, duration: 0.5 })
        .from(".hero-title-word", { y: 28, opacity: 0, duration: 0.7, stagger: 0.05 }, "-=0.2")
        .from(".hero-title-rogue", { y: 28, opacity: 0, duration: 0.8, ease: "back.out(1.6)" }, "-=0.4")
        .from(".hero-sub", { y: 12, opacity: 0, duration: 0.6 }, "-=0.5")
        .from(".hero-cta", { y: 12, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
        .from(".hero-stat", { opacity: 0, duration: 0.5, stagger: 0.06 }, "-=0.3")
        .from(".hero-stage", { opacity: 0, y: 18, duration: 0.7, ease: "power2.out" }, "-=0.9")
        .from(".lane-line", { opacity: 0, duration: 0.4, stagger: 0.06 }, "-=0.4")
        .from(".agent-node", { x: -10, opacity: 0, duration: 0.5, stagger: 0.06 }, "-=0.5")
        .from(".tool-node", { x: 10, opacity: 0, duration: 0.5, stagger: 0.06 }, "-=0.5")
        .from(".gate-spine", { scaleY: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, "-=0.5")
        .from(".gate-label", { opacity: 0, duration: 0.4, stagger: 0.1 }, "-=0.3")
        .from(".verdict-row", { opacity: 0, x: 6, duration: 0.4, stagger: 0.06 }, "-=0.5");

      // Continuous gate scan beam (independent loop)
      gsap.set(".gate-beam", { attr: { y: 22 } });
      gsap.to(".gate-beam", {
        attr: { y: 386 },
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Pill traffic loop
      const STAGGER = 1.4;
      const TOTAL = PILLS.length * STAGGER + 0.5;
      const master = gsap.timeline({ repeat: -1 });

      PILLS.forEach((p, i) => {
        const pill = root.current?.querySelector<SVGGElement>(`#pill-${i}`);
        if (!pill) return;

        const allow = p.verdict === "allow";
        const y = LANE_Y[p.lane];
        const offset = i * STAGGER;

        master
          .set(pill, { x: X_START, y, opacity: 0, scale: 1, rotation: 0 }, offset)
          .to(pill, { opacity: 1, duration: 0.18 }, offset)
          .to(pill, { x: X_GATE, duration: 0.95, ease: "power1.inOut" }, offset + 0.18)
          .to(pill, { duration: 0.3 }, offset + 1.13) // scan pause
          .to(
            pill,
            allow
              ? { x: X_END, duration: 0.85, opacity: 0, ease: "power1.in" }
              : { scale: 0.35, rotation: 28, opacity: 0, duration: 0.5, ease: "back.in(1.6)" },
            offset + 1.43
          );

        // Gate flash matching verdict
        const flashClass = allow ? ".gate-flash-allow" : ".gate-flash-deny";
        master.to(
          flashClass,
          { opacity: 0.5, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" },
          offset + 1.13
        );

        // Verdict log row highlight
        const row = root.current?.querySelector<HTMLElement>(`#verdict-${i}`);
        if (row) {
          master.fromTo(
            row,
            { backgroundColor: "rgba(0,0,0,0)" },
            {
              backgroundColor: allow ? "rgba(47,140,94,0.10)" : "rgba(196,65,65,0.10)",
              duration: 0.3,
              yoyo: true,
              repeat: 1,
              ease: "power2.inOut",
            },
            offset + 1.13
          );
        }
      });

      // Pad master so loop has a small breath
      master.to({}, { duration: 0.5 }, TOTAL);
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="hero"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Backdrops */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" aria-hidden />
      <div className="absolute inset-0 bg-spotlight pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: copy */}
        <div className="lg:col-span-5">
          <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-stroke bg-white/70 backdrop-blur px-3 py-1.5 text-[12px] text-ink-muted font-mono">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-success pulse-dot" />
            </span>
            <span>LIVE · cryptographic firewall for AI agents</span>
          </div>

          <h1 className="mt-6 text-[44px] sm:text-[56px] lg:text-[68px] leading-[1.02] tracking-tight font-bold text-ink text-balance">
            <span className="block">
              {TITLE_WORDS.map((w, i) => (
                <span key={i} className="hero-title-word inline-block mr-3">
                  {w}
                </span>
              ))}
            </span>
            <span className="hero-title-rogue inline-block text-primary">
              rogue.
            </span>
          </h1>

          <p className="hero-sub mt-6 text-[17px] lg:text-[18px] leading-relaxed text-ink-muted max-w-xl text-balance">
            ArmorIQ enforces agent intent cryptographically — verifying every
            tool call against a signed policy before it executes. Block what
            shouldn&rsquo;t happen, allow what was actually authorized.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#cta"
              className="hero-cta inline-flex items-center gap-2 rounded-full bg-ink hover:bg-primary text-white text-[14px] font-medium px-5 py-3 transition-colors"
            >
              Request access
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
                <path
                  d="M3 8h10m0 0L9 4m4 4l-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </a>
            <a
              href="#platform"
              className="hero-cta inline-flex items-center gap-2 rounded-full border border-stroke-strong bg-white text-ink hover:border-ink text-[14px] font-medium px-5 py-3 transition-colors"
            >
              View architecture
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <Stat value="8.4M" label="calls inspected" />
            <Stat value="<4ms" label="median verdict" />
            <Stat value="0" label="silent failures" />
          </dl>
        </div>

        {/* Right: animated stage */}
        <div className="lg:col-span-7">
          <div className="hero-stage rounded-2xl border border-stroke bg-surface/80 backdrop-blur p-3 sm:p-4 lg:p-5 shadow-[0_24px_60px_-30px_rgba(45,45,45,0.25)]">
            <StageHeader />
            <div className="mt-3 rounded-xl bg-white border border-stroke overflow-hidden">
              <Stage />
            </div>
            <VerdictLog />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="hero-stat">
      <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
        {label}
      </dt>
      <dd className="mt-1 text-[22px] font-bold text-ink">{value}</dd>
    </div>
  );
}

function StageHeader() {
  return (
    <div className="flex items-center justify-between px-2 pb-2 text-[11px] font-mono">
      <div className="flex items-center gap-2 text-ink-soft">
        <span className="inline-flex gap-1">
          <span className="w-2 h-2 rounded-full bg-[#E5E1D9]" />
          <span className="w-2 h-2 rounded-full bg-[#E5E1D9]" />
          <span className="w-2 h-2 rounded-full bg-[#E5E1D9]" />
        </span>
        <span className="text-ink-muted">armoriq · runtime</span>
      </div>
      <div className="flex items-center gap-2 text-ink-soft">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 rounded-full bg-success pulse-dot" />
        </span>
        <span>policy v1.4 · region us-east-1</span>
      </div>
    </div>
  );
}

function Stage() {
  return (
    <svg
      viewBox="0 0 800 440"
      className="block w-full h-auto select-none"
      role="img"
      aria-label="Animated diagram: AI agents on the left send tool calls through the ArmorIQ gate. Authorized calls reach the tool; unauthorized calls are blocked at the gate."
    >
      <defs>
        <linearGradient id="laneGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={COLORS.ink} stopOpacity="0" />
          <stop offset="15%" stopColor={COLORS.ink} stopOpacity="0.18" />
          <stop offset="85%" stopColor={COLORS.ink} stopOpacity="0.18" />
          <stop offset="100%" stopColor={COLORS.ink} stopOpacity="0" />
        </linearGradient>
        <pattern id="hexDots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.8" fill="rgba(255,255,255,0.18)" />
        </pattern>
        <linearGradient id="gateGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1E1E1E" />
          <stop offset="100%" stopColor={COLORS.ink} />
        </linearGradient>
      </defs>

      {/* faint background grid */}
      <g opacity="0.55">
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={i}
            x1={i * 100}
            y1={0}
            x2={i * 100}
            y2={440}
            stroke={COLORS.strokeSoft}
            strokeWidth="1"
          />
        ))}
      </g>

      {/* lane lines */}
      {LANE_Y.map((y, i) => (
        <line
          key={i}
          className="lane-line"
          x1="80"
          x2="720"
          y1={y}
          y2={y}
          stroke="url(#laneGrad)"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
      ))}

      {/* Agent nodes */}
      {AGENTS.map((a, i) => (
        <g key={i} className="agent-node" transform={`translate(24, ${LANE_Y[i] - 26})`}>
          <rect
            width="140"
            height="52"
            rx="10"
            fill="white"
            stroke={COLORS.stroke}
            strokeWidth="1"
          />
          <circle cx="18" cy="26" r="9" fill={COLORS.surface2} />
          <circle cx="18" cy="26" r="4" fill={COLORS.primary} />
          <text
            x="36"
            y="22"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fill={COLORS.inkSoft}
            letterSpacing="0.5"
          >
            AGENT
          </text>
          <text
            x="36"
            y="38"
            fontSize="11"
            fontFamily="var(--font-mono)"
            fill={COLORS.ink}
            fontWeight="500"
          >
            {a.name}
          </text>
        </g>
      ))}

      {/* Gate */}
      <g>
        <rect
          className="gate-spine"
          x="372"
          y="20"
          width="56"
          height="400"
          rx="8"
          fill="url(#gateGrad)"
        />
        <rect
          x="372"
          y="20"
          width="56"
          height="400"
          rx="8"
          fill="url(#hexDots)"
          opacity="0.5"
        />
        {/* horizontal scan beam (animated y) */}
        <rect
          className="gate-beam"
          x="374"
          y="22"
          width="52"
          height="32"
          rx="4"
          fill={COLORS.primary}
          opacity="0.55"
          style={{ filter: "blur(0.5px)" }}
        />
        {/* verdict flashes (allow/deny tints) */}
        <rect
          className="gate-flash-allow"
          x="372"
          y="20"
          width="56"
          height="400"
          rx="8"
          fill={COLORS.success}
          opacity="0"
        />
        <rect
          className="gate-flash-deny"
          x="372"
          y="20"
          width="56"
          height="400"
          rx="8"
          fill={COLORS.danger}
          opacity="0"
        />
        {/* labels */}
        <text
          className="gate-label"
          x="400"
          y="14"
          textAnchor="middle"
          fontSize="9"
          fontFamily="var(--font-mono)"
          fill={COLORS.primary}
          letterSpacing="2"
        >
          VERIFY
        </text>
        <text
          className="gate-label"
          x="400"
          y="434"
          textAnchor="middle"
          fontSize="9"
          fontFamily="var(--font-mono)"
          fill={COLORS.primary}
          letterSpacing="2"
        >
          ARMORIQ
        </text>
      </g>

      {/* Tool nodes */}
      {TOOLS.map((t, i) => (
        <g key={i} className="tool-node" transform={`translate(636, ${LANE_Y[i] - 26})`}>
          <rect
            width="140"
            height="52"
            rx="10"
            fill="white"
            stroke={COLORS.stroke}
            strokeWidth="1"
          />
          <text
            x="14"
            y="22"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fill={COLORS.inkSoft}
            letterSpacing="0.5"
          >
            TOOL
          </text>
          <text
            x="14"
            y="38"
            fontSize="11"
            fontFamily="var(--font-mono)"
            fill={COLORS.ink}
            fontWeight="500"
          >
            {t.name}
          </text>
        </g>
      ))}

      {/* Pills (animated by GSAP) */}
      {PILLS.map((p, i) => {
        const stroke = p.verdict === "allow" ? COLORS.success : COLORS.danger;
        return (
          <g key={i} id={`pill-${i}`} style={{ opacity: 0 }}>
            <rect
              x={-Math.max(54, p.label.length * 3.4)}
              y="-11"
              width={Math.max(108, p.label.length * 6.8)}
              height="22"
              rx="11"
              fill="white"
              stroke={stroke}
              strokeWidth="1.4"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fill={COLORS.ink}
            >
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function VerdictLog() {
  return (
    <div className="mt-3 rounded-xl bg-ink text-white/85 font-mono text-[11px] overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
        <span className="text-white/60">verdict log · last 6</span>
        <span className="text-white/60">tail -f</span>
      </div>
      <ul>
        {PILLS.map((p, i) => {
          const allow = p.verdict === "allow";
          return (
            <li
              key={i}
              id={`verdict-${i}`}
              className="flex items-center gap-3 px-3 py-1.5 border-b border-white/5 last:border-0 verdict-row"
            >
              <span className="text-white/40 hidden sm:inline">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-primary/90">{HASHES[i]}</span>
              <span className="flex-1 truncate text-white/85">{p.label}</span>
              <span className="hidden md:inline text-white/45">
                → {TOOLS[p.tool].name}
              </span>
              <span
                className={`shrink-0 inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[9px] tracking-wider ${
                  allow
                    ? "bg-success/15 text-[#7BD7A6]"
                    : "bg-danger/15 text-[#F49191]"
                }`}
              >
                {allow ? "ALLOW" : "DENY"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
