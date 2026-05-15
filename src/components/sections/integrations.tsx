"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Webhook,
  Terminal,
  Code2,
  GitPullRequest,
  Mail,
  Zap,
  Bot,
  CircleDot,
  Network,
} from "lucide-react";
import { GithubIcon, SlackIcon } from "@/components/icons/brand";

const integrations = [
  { icon: GithubIcon, label: "GitHub" },
  { icon: SlackIcon, label: "Slack" },
  { icon: Bot, label: "Claude" },
  { icon: Code2, label: "Cursor" },
  { icon: Terminal, label: "MCP" },
  { icon: Webhook, label: "Webhooks" },
  { icon: Globe, label: "REST API" },
  { icon: GitPullRequest, label: "GitLab" },
  { icon: Mail, label: "SMTP" },
  { icon: Zap, label: "Zapier" },
  { icon: CircleDot, label: "Linear-import" },
  { icon: Network, label: "SAML SSO" },
];

export function Integrations() {
  return (
    <section
      id="integrations"
      className="section-padding bg-[#080b0a] border-y border-[#1a2422] relative"
    >
      <div className="container-marketing">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="eyebrow justify-center mb-4">integrations</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#d9f5e4] tracking-tight">
            Plug into{" "}
            <span className="text-phosphor">every tool you already use.</span>
          </h2>
          <p className="text-base text-[#6c8a7a] max-w-2xl mx-auto leading-relaxed mt-4">
            REST API, webhooks, OAuth — all in the free tier. Plus a built-in MCP
            server so your AI agents can read and write issues directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 max-w-4xl mx-auto">
          {integrations.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
                whileHover={{ y: -3 }}
                className="panel aspect-square flex flex-col items-center justify-center gap-2.5 cursor-default group"
              >
                <Icon
                  size={22}
                  className="text-[#6c8a7a] group-hover:text-[#00ff88] transition-colors"
                  strokeWidth={1.75}
                />
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#6c8a7a] group-hover:text-[#d9f5e4] transition-colors">
                  {it.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* MCP highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 max-w-3xl mx-auto panel overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#1a2422] bg-[#080b0a]">
            <Terminal size={13} className="text-[#00ff88]" />
            <span className="text-[10px] font-mono text-[#3d5448]">
              claude-code · MCP connection
            </span>
            <span className="ml-auto flex items-center gap-1.5 text-[10px] font-mono text-[#00ff88]">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#00ff88]"
                style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
              />
              connected
            </span>
          </div>
          <div className="p-5 font-mono text-[13px] leading-relaxed">
            <div>
              <span className="text-[#00ff88]">{"> "}</span>
              <span className="text-[#d9f5e4]">
                Hey Claude — what&apos;s blocking the API v2 sprint?
              </span>
            </div>
            <div className="mt-3 text-[#6c8a7a]">
              <span className="text-[#5eead4]">stackline-mcp:</span> 2 high-priority
              issues are blocked.
              <span className="text-[#ffb84d]"> SL-101</span> waiting on AWS quota
              increase.
              <span className="text-[#ffb84d]"> SL-097</span> blocked by review on
              <span className="text-[#5eead4]"> PR #427</span>. Estimated slip: 1.5
              days.
            </div>
            <div className="mt-2 text-[#3d5448]">
              <span className="cursor-blink"></span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
