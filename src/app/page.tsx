"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const FEATURES = [
  ["🦆 18 Species", "Duck, Cat, Dragon, Ghost, Capybara, Robot..."],
  ["⭐ Gacha Rarity", "Common 60% → Legendary 1%"],
  ["✨ Shiny Variant", "1% chance for a shiny pet"],
  ["📊 5 Stats", "Debugging · Patience · Chaos · Wisdom · Snark"],
  ["🎩 8 Hats", "Crown, Wizard, Propeller, TinyDuck..."],
  ["🔗 README Badge", "Embed your pet card in any GitHub profile"],
];

export default function Home() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const go = () => {
    const name = username.trim().replace(/[^a-zA-Z0-9_-]/g, "");
    if (name) router.push(`/pet/${name}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-7xl font-bold text-white mb-3 tracking-tight">
          Dev<span className="text-amber-400">Pet</span>
        </h1>
        <p className="text-lg text-slate-400 mb-2">
          Your GitHub username determines your unique ASCII pet.
        </p>
        <p className="text-sm text-slate-600 mb-10">
          Inspired by Claude Code&apos;s hidden buddy system · 18 species · 5
          rarity tiers · 1% shiny
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            go();
          }}
          className="flex gap-3 justify-center mb-14"
        >
          <input
            type="text"
            placeholder="Enter GitHub username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="px-5 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-white text-lg w-72 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-all placeholder:text-slate-600"
          />
          <button
            type="submit"
            className="px-7 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl text-lg transition-colors cursor-pointer"
          >
            Hatch&nbsp;→
          </button>
        </form>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-left text-sm">
          {FEATURES.map(([title, desc]) => (
            <div
              key={title}
              className="bg-slate-800/40 rounded-xl p-4 border border-slate-800/80 hover:border-slate-700 transition-colors"
            >
              <div className="text-slate-200 font-semibold mb-0.5">
                {title}
              </div>
              <div className="text-slate-500 text-xs leading-relaxed">
                {desc}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-16 text-slate-700 text-xs">
          Open source · No login required · Same username = same pet forever
        </p>
      </div>
    </main>
  );
}
