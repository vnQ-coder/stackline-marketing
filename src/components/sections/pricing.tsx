"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Self-hosted",
    price: "$0",
    period: "/forever",
    description: "Run it on your own infra. Unlimited everything.",
    cta: "Clone the repo",
    highlighted: true,
    badge: "Open source",
    features: [
      "Unlimited users",
      "Unlimited projects + issues",
      "Real-time boards & sprints",
      "Time tracking + reports",
      "GitHub / GitLab integration",
      "MCP server + REST API + webhooks",
      "SAML 2.0 / SSO",
      "Community support (Discord)",
    ],
  },
  {
    name: "Cloud",
    price: "$8",
    period: "/team / month",
    description: "We host. We patch. We back up. You ship.",
    cta: "Start free trial",
    highlighted: false,
    features: [
      "Everything in Self-hosted",
      "Managed Postgres + Elastic",
      "Daily encrypted backups",
      "99.9% SLA",
      "Email + chat support",
      "Single-tenant available",
      "EU / US data residency",
      "Migrate-from-Jira tool",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For teams with compliance, audit, and air-gap needs.",
    cta: "Talk to us",
    highlighted: false,
    features: [
      "Everything in Cloud",
      "Air-gapped deployment",
      "SOC 2 Type II report",
      "Dedicated CSM + SLA",
      "Custom integrations",
      "Priority security patches",
      "On-prem upgrade tooling",
      "24/7 phone support",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-[#080b0a] border-y border-[#1a2422] relative">
      <div className="container-marketing">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="eyebrow justify-center mb-4">pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#d9f5e4] tracking-tight">
            Pick a plan.{" "}
            <span className="text-phosphor">None of them charge per seat.</span>
          </h2>
          <p className="text-base text-[#6c8a7a] max-w-xl mx-auto leading-relaxed mt-4">
            Self-host for free, forever. Or let us run it. Either way, your team
            never pays more for adding another engineer.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative panel p-7 flex flex-col ${
                plan.highlighted
                  ? "border-[#00ff88]/50 panel-glow"
                  : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#00ff88] text-[#050706] text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold text-[#d9f5e4] mb-1 font-mono">
                  {plan.name}
                </h3>
                <p className="text-sm text-[#6c8a7a] mb-5 leading-relaxed">
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-4xl font-bold font-mono tabular ${
                      plan.highlighted ? "text-phosphor" : "text-[#d9f5e4]"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-xs text-[#6c8a7a] font-mono">
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-2.5 flex-1 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      size={14}
                      className={`mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? "text-[#00ff88]" : "text-[#5eead4]"
                      }`}
                      strokeWidth={2.5}
                    />
                    <span className="text-sm text-[#d9f5e4]">{f}</span>
                  </li>
                ))}
              </ul>

              <Button variant={plan.highlighted ? "default" : "outline"} className="w-full">
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
