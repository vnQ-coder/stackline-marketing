"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "14.2k", label: "GitHub stars" },
  { value: "2,400+", label: "Self-hosted teams" },
  { value: "<2 min", label: "Median setup time" },
  { value: "$0", label: "Per-seat pricing" },
];

export function StatsBar() {
  return (
    <section className="relative border-y border-[#1a2422] bg-[#0a0d0c]/60 py-10">
      <div className="container-marketing">
        <p className="text-[10px] text-center font-mono uppercase tracking-[0.2em] text-[#3d5448] mb-6">
          $ trusted by engineering teams shipping daily
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-mono font-bold text-phosphor tabular leading-none">
                {s.value}
              </div>
              <div className="text-[11px] text-[#6c8a7a] mt-2 uppercase tracking-wider font-mono">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
