"use client";

import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    cmd: "$ git clone github.com/stackline/stackline",
    title: "Clone the repo",
    body: "One repository. Production-ready Docker Compose included for VPS deploys.",
  },
  {
    n: "02",
    cmd: "$ cp .env.example .env && nano .env",
    title: "Set one secret",
    body: "Pick a JWT_SECRET. That's literally the only required value. SMTP, OAuth, S3 are all optional.",
  },
  {
    n: "03",
    cmd: "$ docker compose up -d",
    title: "Boot the stack",
    body: "Postgres, Redis, Elasticsearch, API, worker, web — all spun up. Migrations run automatically.",
  },
  {
    n: "04",
    cmd: "$ open http://localhost:8091",
    title: "Ship your first sprint",
    body: "Sign in, create a project, drag your first issue. Median time to first issue: 1 minute 47 seconds.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="container-marketing">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="eyebrow justify-center mb-4">how it works</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#d9f5e4] tracking-tight">
            From clone to first sprint{" "}
            <span className="text-phosphor">in 4 commands.</span>
          </h2>
          <p className="text-base text-[#6c8a7a] max-w-xl mx-auto leading-relaxed mt-4">
            No SaaS onboarding. No sales call. No credit card. Just Docker and
            your terminal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="panel overflow-hidden"
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#1a2422] bg-[#080b0a]">
                <span className="text-[10px] font-mono text-[#3d5448]">step</span>
                <span className="text-[10px] font-mono text-[#00ff88] font-bold tabular">
                  {s.n}
                </span>
                <span className="ml-auto text-[10px] font-mono text-[#3d5448]">
                  ~ stackline
                </span>
              </div>
              {/* Command line */}
              <div className="px-5 pt-4 pb-3 font-mono text-[13px] text-[#5eead4] break-all">
                {s.cmd}
              </div>
              {/* Content */}
              <div className="px-5 pb-5">
                <h3 className="text-lg font-semibold text-[#d9f5e4] mb-1.5">
                  {s.title}
                </h3>
                <p className="text-sm text-[#6c8a7a] leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
