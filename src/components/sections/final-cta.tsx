"use client";

import { motion } from "framer-motion";
import { ArrowRight, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons/brand";

export function FinalCta() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Strong radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(0, 255, 136, 0.12) 0%, transparent 65%)",
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" aria-hidden />

      <div className="container-marketing relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="eyebrow justify-center mb-5">ship sprint 1 tonight</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#d9f5e4] leading-[1.1]">
            Replace your tracker.
            <br />
            <span className="text-phosphor glow-text">Keep your sanity.</span>
          </h2>
          <p className="text-base md:text-lg text-[#6c8a7a] leading-relaxed mt-5 max-w-xl mx-auto">
            One command starts a production-ready Stackline instance on any VPS,
            laptop, or homelab. No credit card. No vendor lock-in. No catch.
          </p>

          {/* Command block */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mt-8 panel overflow-hidden max-w-xl mx-auto"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1a2422] bg-[#080b0a]">
              <span className="text-[10px] font-mono text-[#3d5448]">
                ~ run this
              </span>
              <button
                aria-label="Copy command"
                className="flex items-center gap-1.5 text-[10px] font-mono text-[#6c8a7a] hover:text-[#00ff88] transition-colors"
              >
                <Copy size={11} /> copy
              </button>
            </div>
            <div className="px-5 py-4 font-mono text-[13px] md:text-sm text-left text-[#5eead4] flex items-center gap-2">
              <span className="text-[#00ff88]">$</span>
              <span>curl -fsSL get.stackline.dev | sh</span>
              <span className="cursor-blink ml-auto"></span>
            </div>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" className="group">
              <span>Try the demo</span>
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
            <Button size="lg" variant="outline">
              <GithubIcon size={15} />
              <span>Read the docs</span>
            </Button>
          </div>

          <p className="mt-6 text-xs font-mono text-[#3d5448]">
            no signup · no credit card · 14.2k engineers already running it
          </p>
        </motion.div>
      </div>
    </section>
  );
}
