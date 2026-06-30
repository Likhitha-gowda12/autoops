"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "95%", label: "Incident Resolution" },
  { value: "85%", label: "Reduction in MTTR" },
  { value: "99%", label: "Deployment Confidence" },
];

const activityFeed = [
  "Incident detected",
  "AI analyzing logs",
  "Root cause found",
  "Generating fix",
  "Running tests",
  "GitHub PR created",
  "Deployment approved",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-24">
      <div className="aurora" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Autonomous DevOps that{" "}
            <span className="gradient-text">Thinks, Fixes</span> and Deploys
            <br />
            without Human Intervention.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-gray-400">
            Monitor every service. Analyze every incident. Generate
            production-ready fixes. Deploy safely. Save engineering hours.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#cta"
              className="rounded-full bg-gradient-to-r from-neon to-electric px-7 py-3 font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-105"
            >
              Start Free
            </a>
            <a
              href="#demo"
              className="glass rounded-full px-7 py-3 font-semibold text-gray-200 transition hover:scale-105"
            >
              Watch Live Demo
            </a>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {metrics.map((m) => (
              <div key={m.label}>
                <div className="text-3xl font-extrabold gradient-text">{m.value}</div>
                <div className="mt-1 text-sm text-gray-500">{m.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex h-[420px] items-center justify-center"
        >
          <div className="absolute h-72 w-72 rounded-full bg-gradient-to-br from-neon via-electric to-cyan opacity-30 blur-3xl" />
          <div className="glass relative flex h-72 w-72 items-center justify-center rounded-full">
            <div className="h-40 w-40 animate-pulse rounded-full bg-gradient-to-br from-neon to-electric shadow-[0_0_60px_10px_rgba(139,92,246,0.5)]" />
          </div>
          <div className="absolute bottom-0 right-0 flex w-64 flex-col gap-2">
            {activityFeed.slice(0, 4).map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.15 }}
                className="glass rounded-lg px-3 py-2 text-xs text-gray-300"
              >
                ● {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
