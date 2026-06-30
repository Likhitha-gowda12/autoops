"use client";

import { motion } from "framer-motion";

const features = [
  { title: "Autonomous Incident Detection", desc: "Continuously watches metrics, logs, and alerts to catch issues before they escalate." },
  { title: "AI Root Cause Analysis", desc: "Correlates deployments, traces, and dependencies to pinpoint the true cause." },
  { title: "Knowledge Graph", desc: "Retrieves relevant runbooks and prior incidents via semantic search." },
  { title: "GitHub PR Generation", desc: "Drafts production-ready fixes as reviewable pull requests." },
  { title: "Secure Auto Deployment", desc: "Ships approved fixes through gated, auditable deployment pipelines." },
  { title: "Sandbox Testing", desc: "Validates every fix in an isolated environment before it ships." },
];

export default function Features() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
          Everything an <span className="gradient-text">AI engineer</span> needs
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-electric/10"
            >
              <div className="mb-4 h-10 w-10 rounded-lg bg-gradient-to-br from-neon to-cyan" />
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
