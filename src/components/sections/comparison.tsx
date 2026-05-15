"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

type Row = {
  feature: string;
  stackline: string | boolean;
  jira: string | boolean;
  linear: string | boolean;
};

const rows: Row[] = [
  { feature: "Per-seat pricing", stackline: "$0 forever", jira: "$8.15/user/mo", linear: "$10/user/mo" },
  { feature: "Self-hostable", stackline: true, jira: "Enterprise only", linear: false },
  { feature: "Source code access", stackline: true, jira: false, linear: false },
  { feature: "Real-time boards (WebSocket)", stackline: true, jira: true, linear: true },
  { feature: "Sprint planning + burndown", stackline: true, jira: true, linear: "Limited" },
  { feature: "Built-in time tracking", stackline: true, jira: "Plugin", linear: false },
  { feature: "GitHub PR auto-link", stackline: true, jira: "Paid app", linear: true },
  { feature: "MCP server for AI agents", stackline: true, jira: false, linear: false },
  { feature: "Outgoing webhooks", stackline: true, jira: true, linear: true },
  { feature: "Custom roles + permissions", stackline: true, jira: "Premium", linear: "Premium" },
  { feature: "SAML 2.0 SSO", stackline: true, jira: "Enterprise", linear: "Plus plan" },
  { feature: "Data export (full JSON)", stackline: true, jira: "Painful", linear: "Limited" },
  { feature: "API rate limits", stackline: "None", jira: "Strict", linear: "Strict" },
];

function Cell({ value, highlight = false }: { value: string | boolean; highlight?: boolean }) {
  if (typeof value === "boolean") {
    return (
      <div className={`flex justify-center ${highlight ? "" : "opacity-90"}`}>
        {value ? (
          <Check
            size={16}
            className={highlight ? "text-[#00ff88]" : "text-[#6c8a7a]"}
            strokeWidth={2.5}
          />
        ) : (
          <X size={16} className="text-[#3d5448]" strokeWidth={2} />
        )}
      </div>
    );
  }
  return (
    <span
      className={`text-xs font-mono ${highlight ? "text-[#00ff88] font-semibold" : "text-[#6c8a7a]"}`}
    >
      {value}
    </span>
  );
}

export function Comparison() {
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
          <p className="eyebrow justify-center mb-4">vs. the rest</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#d9f5e4] tracking-tight">
            How Stackline stacks up.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="panel overflow-hidden"
        >
          <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] border-b border-[#1a2422] bg-[#080b0a] text-[10px] font-mono uppercase tracking-wider">
            <div className="px-5 py-3.5 text-[#3d5448]">feature</div>
            <div className="px-3 py-3.5 text-center text-[#00ff88] font-bold">stackline</div>
            <div className="px-3 py-3.5 text-center text-[#6c8a7a]">jira</div>
            <div className="px-3 py-3.5 text-center text-[#6c8a7a]">linear</div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.feature}
              className={`grid grid-cols-[1.6fr_1fr_1fr_1fr] ${
                i !== rows.length - 1 ? "border-b border-[#1a2422]" : ""
              } ${i % 2 === 1 ? "bg-[#080b0a]/40" : ""}`}
            >
              <div className="px-5 py-3 text-sm text-[#d9f5e4]">{r.feature}</div>
              <div className="px-3 py-3 flex items-center justify-center bg-[#00ff88]/[0.03]">
                <Cell value={r.stackline} highlight />
              </div>
              <div className="px-3 py-3 flex items-center justify-center">
                <Cell value={r.jira} />
              </div>
              <div className="px-3 py-3 flex items-center justify-center">
                <Cell value={r.linear} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
