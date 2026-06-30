"use client";

const steps = [
  "Alert",
  "AI Investigation",
  "Log Analysis",
  "Root Cause",
  "Knowledge Retrieval",
  "Fix Generation",
  "CI Validation",
  "Approval",
  "Deployment",
  "Incident Resolved",
];

export default function Pipeline() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">How it works</h2>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <div className="glass rounded-full px-4 py-2 text-sm font-medium text-gray-200">
                {step}
              </div>
              {i < steps.length - 1 && <span className="text-gray-600">→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
