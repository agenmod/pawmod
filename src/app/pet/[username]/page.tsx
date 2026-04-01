import {
  generatePet,
  RARITY_COLORS,
  RARITY_STARS,
  RARITY_LABELS,
  SPECIES_EMOJI,
  SPECIES_NAME,
  STAT_NAMES,
  HAT_LABELS,
  peakStat,
} from "@/lib/petgen";
import { renderSprite } from "@/lib/sprites";
import Link from "next/link";

export function generateMetadata({
  params,
}: {
  params: { username: string };
}) {
  const pet = generatePet(params.username);
  const emoji = SPECIES_EMOJI[pet.species];
  return {
    title: `${emoji} ${params.username}'s DevPet`,
    description: `A ${RARITY_LABELS[pet.rarity]} ${SPECIES_NAME[pet.species]}! ${RARITY_STARS[pet.rarity]}`,
  };
}

export default function PetPage({
  params,
}: {
  params: { username: string };
}) {
  const { username } = params;
  const pet = generatePet(username);
  const sprite = renderSprite(pet.species, pet.eye, pet.hat);
  const color = RARITY_COLORS[pet.rarity];
  const peak = peakStat(pet);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://pawmod.com";
  const badgeUrl = `${siteUrl}/api/badge/${username}`;
  const mdSnippet = `[![DevPet](${badgeUrl})](${siteUrl}/pet/${username})`;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center px-4 py-16">
      <Link
        href="/"
        className="text-slate-500 hover:text-white mb-10 transition-colors text-sm"
      >
        ← Try another username
      </Link>

      <div
        className="bg-slate-900/80 border rounded-2xl p-8 max-w-md w-full backdrop-blur"
        style={{ borderColor: color + "66" }}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">{SPECIES_EMOJI[pet.species]}</div>
          <h1 className="text-2xl font-bold text-white">
            {username}&apos;s DevPet
          </h1>
          <p style={{ color }} className="font-mono text-sm mt-1">
            {RARITY_STARS[pet.rarity]} {RARITY_LABELS[pet.rarity]}{" "}
            {SPECIES_NAME[pet.species]}
            {pet.shiny && " ✨ SHINY"}
          </p>
          <p className="text-slate-600 text-xs mt-1">
            Eye: {pet.eye} · Hat: {HAT_LABELS[pet.hat]}
          </p>
        </div>

        {/* Sprite */}
        <div className="bg-slate-950 rounded-xl p-5 mb-6 flex justify-center border border-slate-800">
          <pre
            className="text-sm leading-tight font-mono"
            style={{ color }}
          >
            {sprite.join("\n")}
          </pre>
        </div>

        {/* Stats */}
        <div className="space-y-2.5 mb-6">
          {STAT_NAMES.map((name) => {
            const val = pet.stats[name];
            const isPeak = name === peak;
            return (
              <div key={name} className="flex items-center gap-2">
                <span
                  className={`text-xs font-mono w-24 ${
                    isPeak ? "text-white font-bold" : "text-slate-500"
                  }`}
                >
                  {name}
                </span>
                <div className="flex-1 bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-2.5 rounded-full transition-all"
                    style={{
                      width: `${val}%`,
                      backgroundColor: isPeak ? color : "#4b5563",
                    }}
                  />
                </div>
                <span className="text-xs font-mono text-slate-500 w-8 text-right">
                  {val}
                </span>
              </div>
            );
          })}
        </div>

        {/* Embed code */}
        <div className="bg-slate-950 rounded-xl p-4 border border-slate-800">
          <p className="text-xs text-slate-500 mb-2 font-semibold">
            📋 Add to your GitHub README:
          </p>
          <code className="text-xs text-amber-400/90 break-all select-all block leading-relaxed">
            {mdSnippet}
          </code>
        </div>
      </div>

      {/* Live badge preview */}
      <div className="mt-10 text-center">
        <p className="text-slate-600 text-xs mb-3">Badge preview:</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/api/badge/${username}`}
          alt="DevPet badge"
          width={420}
          height={210}
          className="rounded-xl"
        />
      </div>

      {/* Mini badge */}
      <div className="mt-6 text-center">
        <p className="text-slate-600 text-xs mb-3">Mini badge:</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/api/badge/${username}?style=mini`}
          alt="DevPet mini badge"
          width={240}
          height={30}
          className="rounded-md"
        />
      </div>
    </main>
  );
}
