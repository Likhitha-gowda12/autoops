"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const integrations = [
  "GitHub", "Docker", "AWS", "Azure", "Google Cloud", "Slack",
  "Kubernetes", "Terraform", "Datadog", "Prometheus", "Grafana",
];

const features = [
  { title: "Autonomous Incident Detection", desc: "Continuously watches metrics, logs and alerts to catch incidents before they escalate." },
  { title: "AI Root Cause Analysis", desc: "Correlates deployments, commits and traces to rank the most probable causes." },
  { title: "Knowledge Graph + RAG", desc: "Retrieves relevant runbooks and past incidents to ground every decision." },
  { title: "GitHub PR Generation", desc: "Writes production-ready patches and opens pull requests automatically." },
  { title: "Secure Auto Deployment", desc: "Validates fixes in sandboxed tests before any code reaches production." },
  { title: "Slack Approval Workflow", desc: "Routes every risky action to a human for one-click approval." },
];

function useCountUp(target: number, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    function step(ts: number) {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [target, duration]);
  return value;
}

function Stat({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const n = useCountUp(value);
  return (
    <div className="glass rounded-2xl p-6 text-center">
      <div className="text-3xl font-extrabold text-cyan">{n}{suffix}</div>
      <div className="mt-1 text-sm text-gray-400">{label}</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="aurora absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-electric/20 blur-[120px]" />
        <div className="aurora absolute top-1/3 right-1/4 h-[400px] w-[400px] rounded-full bg-neon/20 blur-[120px]" style={{ animationDelay: "2s" }} />
        <div className="aurora absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan/10 blur-[120px]" style={{ animationDelay: "4s" }} />
      </div>

      <nav className="glass sticky top-0 z-50 flex items-center justify-between px-8 py-4">
        <div className="text-lg font-extrabold tracking-tight">AutoOps <span className="text-cyan">AI</span></div>
        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#features">Platform</a>
          <a href="#how">Solutions</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="flex gap-3">
          <button className="rounded-lg px-4 py-2 text-sm text-gray-200 hover:text-white">Login</button>
          <button className="rounded-lg bg-gradient-to-r from-electric to-cyan px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-electric/30">
            Start Free
          </button>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-8 py-24 md:grid-cols-2 md:items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Autonomous DevOps that <span className="bg-gradient-to-r from-electric to-cyan bg-clip-text text-transparent">Thinks, Fixes</span> and Deploys.
          </h1>
          <p className="mt-6 max-w-md text-gray-400">
            Monitor every service. Analyze every incident. Generate production-ready fixes. Deploy safely. Save engineering hours.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="rounded-lg bg-gradient-to-r from-electric to-cyan px-6 py-3 font-semibold shadow-lg shadow-electric/30">Start Free</button>
            <button className="glass rounded-lg px-6 py-3 font-semibold">Watch Live Demo</button>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-4">
            <Stat label="Incident Resolution" value={95} suffix="%" />
            <Stat label="Reduction in MTTR" value={85} suffix="%" />
            <Stat label="Deployment Confidence" value={99} suffix="%" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex h-96 items-center justify-center"
        >
          <div className="relative h-64 w-64 rounded-full bg-gradient-to-br from-electric via-neon to-cyan opacity-80 blur-2xl" />
          <div className="glass absolute h-48 w-48 rounded-full" />
          {integrations.slice(0, 6).map((name, i) => {
            const angle = (i / 6) * Math.PI * 2;
            const x = Math.cos(angle) * 160;
            const y = Math.sin(angle) * 160;
            return (
              <motion.div
                key={name}
                className="glass absolute rounded-lg px-3 py-1 text-xs"
                style={{ transform: `translate(${x}px, ${y}px)` }}
                animate={{ y: [y - 5, y + 5, y - 5] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
              >
                {name}
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      <section className="border-y border-white/5 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-8 px-8 text-sm text-gray-500">
          {integrations.map((i) => (
            <span key={i} className="transition hover:text-cyan">{i}</span>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-8 py-24">
        <h2 className="text-center text-3xl font-extrabold">How It Works</h2>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {["Alert", "AI Investigation", "Root Cause", "Knowledge Retrieval", "Fix Generation", "CI Validation", "Approval", "Deployment", "Resolved"].map((step, i, arr) => (
            <div key={step} className="flex items-center gap-4">
              <div className="glass rounded-xl px-4 py-3 text-sm">{step}</div>
              {i < arr.length - 1 && <span className="text-cyan">→</span>}
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-8 py-24">
        <h2 className="text-center text-3xl font-extrabold">Built for Engineering Teams</h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((f) => (
            <motion.div key={f.title} whileHover={{ y: -4 }} className="glass rounded-2xl p-6 transition">
              <div className="mb-3 h-10 w-10 rounded-lg bg-gradient-to-br from-electric to-cyan" />
              <h3 className="font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-8 py-24">
        <h2 className="text-center text-3xl font-extrabold">Pricing</h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { name: "Starter", price: "$0", desc: "For small teams getting started" },
            { name: "Professional", price: "$499/mo", desc: "For growing engineering orgs" },
            { name: "Enterprise", price: "Custom", desc: "For large-scale infrastructure" },
          ].map((p) => (
            <motion.div key={p.name} whileHover={{ scale: 1.03 }} className="glass rounded-2xl p-8 text-center">
              <h3 className="font-bold text-cyan">{p.name}</h3>
              <div className="my-4 text-3xl font-extrabold">{p.price}</div>
              <p className="text-sm text-gray-400">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 py-24 text-center">
        <h2 className="text-3xl font-extrabold">Ready to let AI run your operations?</h2>
        <div className="mt-8 flex justify-center gap-4">
          <button className="rounded-lg bg-gradient-to-r from-electric to-cyan px-6 py-3 font-semibold">Start Free</button>
          <button className="glass rounded-lg px-6 py-3 font-semibold">Book Demo</button>
        </div>
      </section>

      <footer className="border-t border-white/5 px-8 py-10 text-center text-sm text-gray-500">
        Built with ❤️ by Team The Last Commit
      </footer>
    </main>
  );
}
