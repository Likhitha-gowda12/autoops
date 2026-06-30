export function CTA() {
  return (
    <section id="cta" className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl rounded-3xl glass p-12 text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Ready to let AI run your operations?
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="rounded-full bg-gradient-to-r from-neon to-electric px-7 py-3 font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-105"
          >
            Start Free
          </a>
          <a href="#" className="glass rounded-full px-7 py-3 font-semibold text-gray-200 transition hover:scale-105">
            Book Demo
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-sm font-bold tracking-tight text-gray-300">AutoOps AI</div>
        <div className="text-sm text-gray-600">Built with care by Team The Last Commit</div>
      </div>
    </footer>
  );
}
