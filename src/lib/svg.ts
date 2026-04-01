import {
  type Pet,
  RARITY_COLORS,
  RARITY_LABELS,
  RARITY_STARS,
  SPECIES_EMOJI,
  SPECIES_NAME,
  STAT_NAMES,
  peakStat,
} from "./petgen";
import { renderSprite } from "./sprites";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderBadgeSvg(username: string, pet: Pet): string {
  const color = RARITY_COLORS[pet.rarity];
  const sprite = renderSprite(pet.species, pet.eye, pet.hat);
  const emoji = SPECIES_EMOJI[pet.species];
  const speciesName = SPECIES_NAME[pet.species];
  const stars = RARITY_STARS[pet.rarity];
  const label = RARITY_LABELS[pet.rarity];
  const shinyTag = pet.shiny ? " ✨" : "";
  const peak = peakStat(pet);

  const W = 420;
  const H = 210;

  const spriteText = sprite
    .map(
      (l, i) =>
        `<text x="30" y="${72 + i * 16}" fill="${color}" font-family="'Courier New',monospace" font-size="13" xml:space="preserve">${esc(l)}</text>`
    )
    .join("\n    ");

  const statBars = STAT_NAMES.map((name, i) => {
    const val = pet.stats[name];
    const isPeak = name === peak;
    const barColor = isPeak ? color : "#4b5563";
    const y = 68 + i * 24;
    return `<text x="200" y="${y}" fill="#d1d5db" font-family="'Courier New',monospace" font-size="10">${name}</text>
    <rect x="280" y="${y - 9}" width="100" height="10" rx="2" fill="#1f2937"/>
    <rect x="280" y="${y - 9}" width="${val}" height="10" rx="2" fill="${barColor}"/>
    <text x="385" y="${y}" fill="#9ca3af" font-family="'Courier New',monospace" font-size="10">${val}</text>`;
  }).join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0f172a"/>
      <stop offset="100%" style="stop-color:#1e293b"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" rx="12" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" rx="12" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.4"/>

  <text x="20" y="30" fill="#f8fafc" font-family="sans-serif" font-weight="bold" font-size="15">
    ${emoji} ${esc(username)}'s DevPet
  </text>
  <text x="20" y="48" fill="${color}" font-family="'Courier New',monospace" font-size="11">
    ${stars} ${label} ${speciesName}${shinyTag}
  </text>

  ${spriteText}

  ${statBars}

  <text x="${W / 2}" y="${H - 10}" fill="#475569" font-family="'Courier New',monospace" font-size="9" text-anchor="middle">
    pawmod.com · your GitHub username = your unique pet
  </text>
</svg>`;
}

export function renderMiniBadgeSvg(username: string, pet: Pet): string {
  const color = RARITY_COLORS[pet.rarity];
  const emoji = SPECIES_EMOJI[pet.species];
  const stars = RARITY_STARS[pet.rarity];
  const shiny = pet.shiny ? " ✨" : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="30" viewBox="0 0 240 30">
  <rect width="240" height="30" rx="6" fill="#0f172a"/>
  <rect width="240" height="30" rx="6" fill="none" stroke="${color}" stroke-width="1" opacity="0.5"/>
  <text x="10" y="20" fill="#f8fafc" font-family="'Courier New',monospace" font-size="12">
    ${emoji} ${esc(username)} ${stars}${shiny}
  </text>
</svg>`;
}
