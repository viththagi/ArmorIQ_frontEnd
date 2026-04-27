import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-stroke bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-2">
          <Logo />
          <p className="mt-3 text-[14px] text-ink-soft max-w-xs">
            Cryptographic firewall for AI agents. Verify intent. Block what
            shouldn&rsquo;t happen.
          </p>
        </div>

        <FooterCol
          title="Product"
          links={[
            { label: "Platform", href: "#platform" },
            { label: "Why ArmorIQ", href: "#differentiation" },
            { label: "Pricing", href: "#" },
            { label: "Changelog", href: "#" },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { label: "About", href: "#" },
            { label: "Security", href: "#" },
            { label: "Contact", href: "mailto:hello@armoriq.ai" },
            { label: "Careers", href: "#" },
          ]}
        />
      </div>
      <div className="border-t border-stroke">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] font-mono text-ink-soft">
          <span>© {new Date().getFullYear()} ArmorIQ Inc. All verdicts signed.</span>
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-success pulse-dot" />
            </span>
            all systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-mono text-[11px] tracking-widest uppercase text-ink-soft">
        {title}
      </h3>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-[14px] text-ink hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
