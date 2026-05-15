"use client";

import { motion } from "framer-motion";
import {
  Layout,
  GitBranch,
  Clock,
  Radio,
  Search,
  Zap,
  FileText,
  Shield,
  KeyRound,
  Brain,
  Terminal,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/brand";

const features = [
  {
    icon: Layout,
    title: "Scrum & Kanban boards",
    description:
      "Drag-and-drop, WIP limits, swimlanes by assignee / priority / epic. Quick filters and customisable columns per project.",
  },
  {
    icon: GitBranch,
    title: "Sprints that don't slip",
    description:
      "Plan, start, and complete sprints with carry-over. Burndown, velocity, cycle-time, and predictive completion built in.",
  },
  {
    icon: Clock,
    title: "Time tracking on issues",
    description:
      "Log time in '2h 30m' format. Weekly timesheets per user. Billable-hour reports exportable to CSV in one click.",
  },
  {
    icon: Radio,
    title: "Real-time collaboration",
    description:
      "Live board updates via WebSocket — no refresh. In-app + email notifications, @mentions, full activity stream.",
  },
  {
    icon: Search,
    title: "Cmd+K command palette",
    description:
      "Full-text search across issues, comments, pages. Saved views, semantic duplicate detection, natural-language search.",
  },
  {
    icon: GithubIcon,
    title: "GitHub-native",
    description:
      "Auto-link PRs and commits to issues. Auto-transition status when a PR merges. See GitHub activity inline.",
  },
  {
    icon: Zap,
    title: "Rule-based automation",
    description:
      "Trigger → condition → action. Built-in triggers for status changes, PR merges, sprint events. Execution log for every run.",
  },
  {
    icon: FileText,
    title: "Wiki + real-time editing",
    description:
      "Per-project pages with a slash-command editor (/h1, /table, /code). Nested tree. Multiplayer via WebSocket.",
  },
  {
    icon: Shield,
    title: "Granular permissions",
    description:
      "Multi-tenant with full data isolation. Four built-in roles plus custom roles with per-resource permissions.",
  },
  {
    icon: KeyRound,
    title: "Enterprise SSO",
    description:
      "Email + password, Google / GitHub OAuth, SAML 2.0, two-factor (TOTP + backup codes), JWT refresh-token rotation.",
  },
  {
    icon: Brain,
    title: "AI, opt-in",
    description:
      "GPT-powered summaries, duplicate detection, smart field suggestions, natural-language search. Bring your own key.",
  },
  {
    icon: Terminal,
    title: "MCP server built in",
    description:
      "Query your project from Claude Code or Cursor with natural language. REST API + webhooks + API-key auth for CI/CD.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export function Features() {
  return (
    <section id="features" className="section-padding bg-[#080b0a] border-y border-[#1a2422] relative">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" aria-hidden />
      <div className="container-marketing relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="eyebrow justify-center mb-4">features</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#d9f5e4] tracking-tight">
            Everything Jira does.{" "}
            <span className="text-phosphor">None of the per-seat tax.</span>
          </h2>
          <p className="text-base text-[#6c8a7a] max-w-2xl mx-auto leading-relaxed mt-4">
            A full agile toolkit, designed for engineers who actually live in the
            terminal — not for the executives selling them software.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={containerVariants}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                variants={cardVariants}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="panel p-5 group cursor-default"
              >
                <div className="w-10 h-10 rounded-md bg-[#00ff88]/[0.07] border border-[#00ff88]/20 flex items-center justify-center mb-4 transition-colors group-hover:bg-[#00ff88]/[0.12] group-hover:border-[#00ff88]/40">
                  <Icon size={17} className="text-[#00ff88]" strokeWidth={2} />
                </div>
                <h3 className="text-base font-semibold text-[#d9f5e4] mb-1.5">
                  {f.title}
                </h3>
                <p className="text-sm text-[#6c8a7a] leading-relaxed">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
