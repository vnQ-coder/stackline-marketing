"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const items = [
  {
    q: "Is Stackline actually free, or is this a freemium trick?",
    a: "Genuinely free. The self-hosted edition is AGPL-3.0 and includes every feature — boards, sprints, time tracking, automation, SSO, MCP server. There is no community-tier paywall on real features. We make money from the optional Cloud hosting and Enterprise support tiers.",
  },
  {
    q: "How does it compare to Jira on day-to-day workflows?",
    a: "If you can run a Jira board, you can run a Stackline board. Same hierarchy (Epic → Story → Task → Subtask), drag-and-drop, custom workflows, swimlanes, JQL-style search. We also import your Jira project from CSV or REST API to ease migration.",
  },
  {
    q: "What about real-time? Is Socket.io actually fast?",
    a: "Yes. Board updates, page edits, comments, and notifications all propagate in under 150ms on the median connection. The architecture is Redis pub/sub → Socket.io rooms — same pattern Linear and Notion use.",
  },
  {
    q: "Can I really use Claude or Cursor to query my issues?",
    a: "Yes — every Stackline instance ships an MCP server. Add it to your Claude Code or Cursor config and ask things like 'what's blocked in sprint 14' or 'create a bug ticket for the auth regression'. It uses the same REST API + your API key.",
  },
  {
    q: "What's the production deployment story?",
    a: "We ship a production-ready Docker Compose plus Helm charts. The default setup runs Postgres + Redis + Elasticsearch + API + worker + web on a single VPS (recommended: 4 vCPU / 8GB RAM for teams under 100). Backups are a Postgres + S3 cron job we provide.",
  },
  {
    q: "Is the data really mine?",
    a: "Yes. Self-hosted means your database is on your hardware. There's a full-export-to-JSON button in the admin panel — no vendor lock-in, no API rate limits, no premium 'data portability' tier.",
  },
  {
    q: "What happens if I outgrow self-hosting?",
    a: "Switch to Cloud and we'll migrate your Postgres dump over in under an hour. Or stay on self-hosted and add a managed Postgres provider — Stackline doesn't care.",
  },
  {
    q: "Why AGPL-3.0 instead of MIT?",
    a: "AGPL-3.0 means anyone can self-host, fork, and modify Stackline — but if you offer it as a service to others, you must share your modifications. This keeps the project genuinely open while preventing a hyperscaler from white-labeling it.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-[#080b0a] border-y border-[#1a2422] relative">
      <div className="container-marketing max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="eyebrow justify-center mb-4">faq</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#d9f5e4] tracking-tight">
            $ stackline --help
          </h2>
        </motion.div>

        <div className="space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={it.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
                className="panel overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#00ff88]/[0.03] transition-colors"
                >
                  <span className="text-[15px] text-[#d9f5e4] font-medium">
                    {it.q}
                  </span>
                  <div
                    className={`flex-shrink-0 w-6 h-6 rounded border border-[#1a2422] flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-[#00ff88]/15 border-[#00ff88]/40 text-[#00ff88]"
                        : "text-[#6c8a7a]"
                    }`}
                  >
                    {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-sm text-[#6c8a7a] leading-relaxed border-t border-[#1a2422] pt-4">
                        {it.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
