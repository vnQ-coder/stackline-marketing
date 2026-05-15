"use client";

import { motion } from "framer-motion";

const quotes = [
  {
    body: "We ripped out Jira and replaced it with Stackline in a weekend. Same workflows, zero per-seat fees, and the MCP server actually makes my Claude sessions useful.",
    name: "Priya Mehta",
    role: "Engineering Manager",
    company: "Mercator (Series B)",
    avatar: "PM",
    color: "text-[#00ff88]",
  },
  {
    body: "Self-host in 2 minutes wasn't marketing fluff — I literally ran docker compose up while making coffee. Sprint planning the same morning. This is what dev tools should feel like.",
    name: "Yuki Sato",
    role: "Staff Engineer",
    company: "ironbright.io",
    avatar: "YS",
    color: "text-[#5eead4]",
  },
  {
    body: "Our security team approved Stackline in one meeting because we run it on our own VPC. Try doing that with a SaaS Jira instance.",
    name: "Marcus Holland",
    role: "Director of Platform",
    company: "Northway Capital",
    avatar: "MH",
    color: "text-[#ffb84d]",
  },
];

export function Testimonials() {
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
          <p className="eyebrow justify-center mb-4">teams shipping with stackline</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#d9f5e4] tracking-tight">
            Engineers love it.{" "}
            <span className="text-phosphor">Finance loves it more.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {quotes.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="panel p-6 flex flex-col"
            >
              <blockquote className="text-[15px] text-[#d9f5e4] leading-relaxed flex-1">
                <span className="text-[#00ff88] font-mono text-2xl leading-none align-top mr-1">
                  &ldquo;
                </span>
                {q.body}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 pt-4 border-t border-[#1a2422]">
                <div
                  className={`w-9 h-9 rounded-md bg-[#0d1110] border border-[#1a2422] flex items-center justify-center font-mono text-xs font-bold ${q.color}`}
                >
                  {q.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#d9f5e4] leading-tight">
                    {q.name}
                  </div>
                  <div className="text-xs text-[#6c8a7a] font-mono mt-0.5">
                    {q.role} · {q.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
