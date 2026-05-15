import { Terminal } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand";

const footerLinks = {
  Product: ["Features", "Integrations", "Pricing", "Changelog", "Roadmap"],
  Developers: ["Documentation", "API reference", "MCP server", "Self-hosting", "GitHub"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Legal: ["License (AGPL-3.0)", "Privacy", "Terms", "Security"],
};

export function Footer() {
  return (
    <footer className="bg-[#050706] border-t border-[#1a2422] pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" aria-hidden />
      <div className="container-marketing relative">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-md bg-[#0d1110] border border-[#00ff88]/40 flex items-center justify-center shadow-[0_0_18px_rgba(0,255,136,0.18)]">
                <Terminal size={16} className="text-[#00ff88]" strokeWidth={2.5} />
              </div>
              <span className="font-mono font-bold text-[#d9f5e4]">stackline</span>
            </div>
            <p className="text-sm text-[#6c8a7a] leading-relaxed mb-4">
              Open-source project tracking for engineering teams. Built for self-hosting.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#6c8a7a] hover:text-[#00ff88] transition-colors"
            >
              <GithubIcon size={14} />
              github.com/stackline
            </a>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[10px] font-mono font-semibold text-[#3d5448] uppercase tracking-[0.15em] mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#6c8a7a] hover:text-[#d9f5e4] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1a2422] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#3d5448] font-mono">
            $ stackline --version 2.4.1 · © {new Date().getFullYear()} stackline contributors
          </p>
          <p className="text-xs text-[#3d5448] font-mono">
            AGPL-3.0 · self-hosted · zero telemetry by default
          </p>
        </div>
      </div>
    </footer>
  );
}
