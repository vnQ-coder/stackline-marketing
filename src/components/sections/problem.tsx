"use client";

import { motion } from "framer-motion";
import { DollarSign, Lock, Snail, EyeOff } from "lucide-react";

const problems = [
  {
    icon: DollarSign,
    title: "Per-seat pricing punishes growth",
    body: "$8–17/user/month means a 60-person team pays $7,800+ a year just to track tickets. New hire? That's another invoice.",
  },
  {
    icon: Lock,
    title: "Your data is on someone else's server",
    body: "Issue history, sprint plans, internal discussions — locked inside a vendor cloud. Export tools are deliberately painful.",
  },
  {
    icon: Snail,
    title: "Bloated UI built for committees",
    body: "Every screen is a maze of nested fields no one configured. Loading a board takes 6 seconds. Engineers stop using it.",
  },
  {
    icon: EyeOff,
    title: "No way to plug into your tools",
    body: "Sealed APIs, premium webhooks, no MCP. Want to query issues from Claude or Cursor? Build a brittle adapter yourself.",
  },
];

export function Problem() {
  return (
    <section className="section-padding relative">
      <div className="container-marketing">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="eyebrow justify-center mb-4">the problem</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#d9f5e4]">
            Project tracking is broken.{" "}
            <span className="text-phosphor">It doesn&apos;t have to be.</span>
          </h2>
          <p className="text-base text-[#6c8a7a] max-w-2xl mx-auto leading-relaxed mt-4">
            Modern teams need a tool that respects their wallet, their data,
            and their attention. The status quo respects none of these.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {problems.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                className="panel p-5 flex gap-4"
              >
                <div className="w-10 h-10 rounded-md bg-[#ff5eaa]/10 border border-[#ff5eaa]/25 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-[#ff5eaa]" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#d9f5e4] mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#6c8a7a] leading-relaxed">{p.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
