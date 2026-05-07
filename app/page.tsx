export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Remote Workers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Look Busy.<br />
          <span className="text-[#58a6ff]">Stay Stress-Free.</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          WorkSim runs silently in the background, generating realistic mouse movements, keyboard activity, and app switching — so your status stays green even on slow days.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-lg transition-colors"
        >
          Get WorkSim — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Works on macOS &amp; Windows.</p>

        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[
            ["Mouse Simulation", "Natural cursor paths that mimic real browsing"],
            ["Typing Patterns", "Realistic keystroke cadence and pauses"],
            ["App Switching", "Cycles through apps like a real workflow"]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-semibold mb-2">{title}</div>
              <div className="text-sm text-[#8b949e]">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay off the radar</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Realistic mouse movement engine",
              "Typing simulation with human variance",
              "Configurable app-switching schedules",
              "Web dashboard for activity control",
              "Stealth mode — no taskbar icon",
              "macOS &amp; Windows support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              "Is WorkSim detectable by monitoring software?",
              "WorkSim generates activity at the OS level using native APIs, producing the same signals as real user input. Standard employee monitoring tools see authentic mouse and keyboard events."
            ],
            [
              "Which operating systems are supported?",
              "WorkSim supports macOS 12+ and Windows 10/11. A lightweight background agent handles OS-level simulation while the web dashboard runs in your browser."
            ],
            [
              "Can I customize the activity patterns?",
              "Yes. The dashboard lets you set active hours, intensity levels, which apps to cycle through, and typing speed — so the pattern matches your normal work style."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        &copy; {new Date().getFullYear()} WorkSim. For personal use only.
      </footer>
    </main>
  );
}
