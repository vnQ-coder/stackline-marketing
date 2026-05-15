"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Check, Zap, GitBranch, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons/brand";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

const trustPoints = [
  { icon: Check, label: "AGPL-3.0 licensed" },
  { icon: Server, label: "Self-hosted in 2 min" },
  { icon: Zap, label: "No per-seat pricing" },
];

const columns = [
  {
    key: "backlog",
    label: "BACKLOG",
    count: 12,
    color: "text-[#6c8a7a]",
    cards: [
      { id: "SL-104", title: "Add bulk-edit to issue list", tag: "story", priority: "med" },
      { id: "SL-108", title: "Webhook retry exponential backoff", tag: "task", priority: "low" },
    ],
  },
  {
    key: "progress",
    label: "IN PROGRESS",
    count: 3,
    color: "text-[#5eead4]",
    cards: [
      {
        id: "SL-097",
        title: "Sprint burndown chart v2",
        tag: "story",
        priority: "high",
        assigned: "RB",
      },
      {
        id: "SL-101",
        title: "MCP server: natural-language search",
        tag: "epic",
        priority: "high",
        assigned: "MJ",
      },
    ],
  },
  {
    key: "review",
    label: "REVIEW",
    count: 2,
    color: "text-[#ffb84d]",
    cards: [
      {
        id: "SL-092",
        title: "GitHub PR auto-link & status sync",
        tag: "task",
        priority: "med",
        assigned: "AK",
        pr: "#427",
      },
    ],
  },
  {
    key: "done",
    label: "DONE",
    count: 47,
    color: "text-[#00ff88]",
    cards: [
      {
        id: "SL-088",
        title: "Real-time board updates via WebSocket",
        tag: "story",
        priority: "high",
        assigned: "LN",
      },
    ],
  },
];

const priorityColor = {
  high: "text-[#ff5eaa]",
  med: "text-[#ffb84d]",
  low: "text-[#6c8a7a]",
};

const tagColor = {
  story: "bg-[#5eead4]/15 text-[#5eead4] border-[#5eead4]/30",
  task: "bg-[#00ff88]/15 text-[#00ff88] border-[#00ff88]/30",
  epic: "bg-[#ff5eaa]/15 text-[#ff5eaa] border-[#ff5eaa]/30",
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-12 lg:pb-20">
      {/* Background — grid + radial green glow */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" aria-hidden />
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 70% 30%, rgba(0, 255, 136, 0.10) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 20% 80%, rgba(94, 234, 212, 0.06) 0%, transparent 60%)",
        }}
      />

      <div className="container-marketing relative z-10 grid lg:grid-cols-[1fr_1.15fr] gap-10 items-center pt-8">
        {/* Left column */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div custom={0} variants={fadeUp} className="eyebrow mb-5">
            v2.4 · open source · self-hosted
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.05] tracking-tight text-[#d9f5e4]"
          >
            The Jira alternative
            <br />
            <span className="text-phosphor glow-text">that respects your stack.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            className="mt-6 text-base md:text-lg text-[#6c8a7a] max-w-lg leading-relaxed"
          >
            Scrum boards, sprints, time tracking, real-time collaboration, GitHub integration, and a
            built-in MCP server. <span className="text-[#d9f5e4]">Self-hosted</span>,{" "}
            <span className="text-[#d9f5e4]">unlimited seats</span>,{" "}
            <span className="text-[#00ff88]">free forever</span>.
          </motion.p>

          <motion.div custom={3} variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="group">
              <span>$ docker compose up</span>
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
            <Button size="lg" variant="outline">
              <GithubIcon size={15} />
              <span>Star on GitHub</span>
            </Button>
          </motion.div>

          <motion.ul
            custom={4}
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {trustPoints.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-xs font-mono text-[#6c8a7a]"
              >
                <Icon size={12} className="text-[#00ff88]" strokeWidth={2.5} />
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right column — terminal kanban board mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative"
        >
          {/* Glow behind mockup */}
          <div
            className="absolute -inset-6 rounded-2xl blur-3xl opacity-50 pointer-events-none"
            aria-hidden
            style={{
              background:
                "linear-gradient(135deg, rgba(0, 255, 136, 0.18), rgba(94, 234, 212, 0.10))",
            }}
          />

          <div className="relative panel panel-glow overflow-hidden scanlines">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a2422] bg-[#080b0a]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5e5e]/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffb84d]/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#00ff88]/70" />
              </div>
              <span className="ml-3 text-[11px] text-[#3d5448] font-mono flex-1 text-center">
                stackline.local/sprint-14
              </span>
              <span className="text-[10px] text-[#00ff88] font-mono flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#00ff88]"
                  style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
                />
                live
              </span>
            </div>

            {/* Sprint header */}
            <div className="px-4 py-3 border-b border-[#1a2422] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GitBranch size={13} className="text-[#5eead4]" />
                <div>
                  <div className="text-[13px] font-semibold text-[#d9f5e4] font-mono">
                    Sprint 14 · API v2 hardening
                  </div>
                  <div className="text-[10px] text-[#3d5448] font-mono mt-0.5">
                    6 days remaining · 64% complete
                  </div>
                </div>
              </div>
              <div className="text-[10px] text-[#6c8a7a] font-mono">
                <span className="text-[#00ff88]">47</span>
                <span className="text-[#3d5448]"> / </span>
                <span className="text-[#d9f5e4]">73 pts</span>
              </div>
            </div>

            {/* Kanban columns */}
            <div className="grid grid-cols-4 gap-2 p-3 bg-[#050706]/60">
              {columns.map((col) => (
                <div key={col.key} className="space-y-2 min-w-0">
                  <div className="flex items-center justify-between px-1.5">
                    <span
                      className={`text-[9px] font-mono font-bold tracking-wider ${col.color}`}
                    >
                      {col.label}
                    </span>
                    <span className="text-[9px] font-mono text-[#3d5448] tabular">
                      {col.count}
                    </span>
                  </div>

                  {col.cards.map((card) => (
                    <div
                      key={card.id}
                      className="rounded-md border border-[#1a2422] bg-[#0d1110] p-2.5 hover:border-[#00ff88]/40 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] font-mono text-[#3d5448]">
                          {card.id}
                        </span>
                        <span
                          className={`text-[9px] font-mono ${priorityColor[card.priority as keyof typeof priorityColor]}`}
                        >
                          ●
                        </span>
                      </div>
                      <div className="text-[11px] text-[#d9f5e4] leading-tight mb-2 line-clamp-2">
                        {card.title}
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border ${tagColor[card.tag as keyof typeof tagColor]}`}
                        >
                          {card.tag}
                        </span>
                        {"assigned" in card && card.assigned && (
                          <div className="w-4 h-4 rounded-full bg-[#1a2422] border border-[#233330] flex items-center justify-center text-[8px] font-mono font-bold text-[#5eead4]">
                            {card.assigned}
                          </div>
                        )}
                        {"pr" in card && card.pr && (
                          <span className="text-[8px] font-mono text-[#5eead4]">
                            {card.pr}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}

                  {col.cards.length === 0 && (
                    <div className="border border-dashed border-[#1a2422] rounded-md h-12" />
                  )}
                </div>
              ))}
            </div>

            {/* Footer bar — fake terminal command line */}
            <div className="border-t border-[#1a2422] px-4 py-2 bg-[#080b0a] flex items-center gap-2 font-mono text-[10px]">
              <span className="text-[#00ff88]">$</span>
              <span className="text-[#6c8a7a]">stackline sprint:status</span>
              <span className="text-[#3d5448]">—</span>
              <span className="text-[#5eead4]">3 in_progress</span>
              <span className="text-[#3d5448]">·</span>
              <span className="text-[#ffb84d]">2 review</span>
              <span className="ml-auto text-[#3d5448] cursor-blink"></span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
