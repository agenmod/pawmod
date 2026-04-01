// Mulberry32 — same seeded PRNG used by Claude Code's buddy system
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// FNV-1a hash
function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)]!;
}

// ── Data tables ──────────────────────────────────────────────

export const RARITIES = [
  "common",
  "uncommon",
  "rare",
  "epic",
  "legendary",
] as const;
export type Rarity = (typeof RARITIES)[number];

export const RARITY_WEIGHTS: Record<Rarity, number> = {
  common: 60,
  uncommon: 25,
  rare: 10,
  epic: 4,
  legendary: 1,
};

export const RARITY_LABELS: Record<Rarity, string> = {
  common: "Common",
  uncommon: "Uncommon",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
};

export const RARITY_STARS: Record<Rarity, string> = {
  common: "★",
  uncommon: "★★",
  rare: "★★★",
  epic: "★★★★",
  legendary: "★★★★★",
};

export const RARITY_COLORS: Record<Rarity, string> = {
  common: "#9ca3af",
  uncommon: "#22c55e",
  rare: "#3b82f6",
  epic: "#a855f7",
  legendary: "#f59e0b",
};

export const SPECIES = [
  "duck",
  "goose",
  "blob",
  "cat",
  "dragon",
  "octopus",
  "owl",
  "penguin",
  "turtle",
  "snail",
  "ghost",
  "axolotl",
  "capybara",
  "cactus",
  "robot",
  "rabbit",
  "mushroom",
  "chonk",
] as const;
export type Species = (typeof SPECIES)[number];

export const SPECIES_EMOJI: Record<Species, string> = {
  duck: "🦆",
  goose: "🪿",
  blob: "🫧",
  cat: "🐱",
  dragon: "🐉",
  octopus: "🐙",
  owl: "🦉",
  penguin: "🐧",
  turtle: "🐢",
  snail: "🐌",
  ghost: "👻",
  axolotl: "🦎",
  capybara: "🦫",
  cactus: "🌵",
  robot: "🤖",
  rabbit: "🐰",
  mushroom: "🍄",
  chonk: "🐈",
};

export const SPECIES_NAME: Record<Species, string> = {
  duck: "Duck",
  goose: "Goose",
  blob: "Blob",
  cat: "Cat",
  dragon: "Dragon",
  octopus: "Octopus",
  owl: "Owl",
  penguin: "Penguin",
  turtle: "Turtle",
  snail: "Snail",
  ghost: "Ghost",
  axolotl: "Axolotl",
  capybara: "Capybara",
  cactus: "Cactus",
  robot: "Robot",
  rabbit: "Rabbit",
  mushroom: "Mushroom",
  chonk: "Chonk",
};

export const EYES = ["·", "✦", "×", "◉", "@", "°"] as const;
export type Eye = (typeof EYES)[number];

export const HATS = [
  "none",
  "crown",
  "tophat",
  "propeller",
  "halo",
  "wizard",
  "beanie",
  "tinyduck",
] as const;
export type Hat = (typeof HATS)[number];

export const HAT_LABELS: Record<Hat, string> = {
  none: "None",
  crown: "Crown",
  tophat: "Top Hat",
  propeller: "Propeller",
  halo: "Halo",
  wizard: "Wizard",
  beanie: "Beanie",
  tinyduck: "Tiny Duck",
};

export const STAT_NAMES = [
  "DEBUGGING",
  "PATIENCE",
  "CHAOS",
  "WISDOM",
  "SNARK",
] as const;
export type StatName = (typeof STAT_NAMES)[number];

const RARITY_FLOOR: Record<Rarity, number> = {
  common: 5,
  uncommon: 15,
  rare: 25,
  epic: 35,
  legendary: 50,
};

// ── Roll functions ───────────────────────────────────────────

function rollRarity(rng: () => number): Rarity {
  const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);
  let roll = rng() * total;
  for (const r of RARITIES) {
    roll -= RARITY_WEIGHTS[r];
    if (roll < 0) return r;
  }
  return "common";
}

function rollStats(
  rng: () => number,
  rarity: Rarity
): Record<StatName, number> {
  const floor = RARITY_FLOOR[rarity];
  const peak = pick(rng, STAT_NAMES);
  let dump = pick(rng, STAT_NAMES);
  while (dump === peak) dump = pick(rng, STAT_NAMES);

  const stats = {} as Record<StatName, number>;
  for (const name of STAT_NAMES) {
    if (name === peak) {
      stats[name] = Math.min(100, floor + 50 + Math.floor(rng() * 30));
    } else if (name === dump) {
      stats[name] = Math.max(1, floor - 10 + Math.floor(rng() * 15));
    } else {
      stats[name] = floor + Math.floor(rng() * 40);
    }
  }
  return stats;
}

// ── Public API ───────────────────────────────────────────────

export type Pet = {
  species: Species;
  rarity: Rarity;
  eye: Eye;
  hat: Hat;
  shiny: boolean;
  stats: Record<StatName, number>;
};

const SALT = "devpet-2026";

export function generatePet(username: string): Pet {
  const rng = mulberry32(hashString(username.toLowerCase() + SALT));
  const rarity = rollRarity(rng);
  return {
    species: pick(rng, SPECIES),
    rarity,
    eye: pick(rng, EYES),
    hat: rarity === "common" ? "none" : pick(rng, HATS),
    shiny: rng() < 0.01,
    stats: rollStats(rng, rarity),
  };
}

export function peakStat(pet: Pet): StatName {
  return STAT_NAMES.reduce((a, b) => (pet.stats[a] >= pet.stats[b] ? a : b));
}
