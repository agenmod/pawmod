# DevPet 🐾

Your GitHub username determines your unique ASCII pet. Embed it in your README.

```
   /\_/\
  ( ✦   ✦)
  (  ω  )
  (")_(")
```

**18 species · 5 rarity tiers · 1% shiny chance · 5 stats · 8 hats**

Inspired by Claude Code's hidden buddy system.

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Embed in Your GitHub README

Add this to your `README.md`:

```markdown
[![DevPet](https://devpet.dev/api/badge/YOUR_USERNAME)](https://devpet.dev/pet/YOUR_USERNAME)
```

Mini badge:

```markdown
[![DevPet](https://devpet.dev/api/badge/YOUR_USERNAME?style=mini)](https://devpet.dev/pet/YOUR_USERNAME)
```

## How It Works

1. Your GitHub username is hashed with a seeded PRNG (Mulberry32)
2. The hash deterministically rolls: species, rarity, eye style, hat, shiny chance, and 5 stats
3. Same username → same pet, every time, forever
4. The SVG badge is rendered on-the-fly and cached for 24h

## Species (18)

🦆 Duck · 🪿 Goose · 🫧 Blob · 🐱 Cat · 🐉 Dragon · 🐙 Octopus · 🦉 Owl · 🐧 Penguin · 🐢 Turtle · 🐌 Snail · 👻 Ghost · 🦎 Axolotl · 🦫 Capybara · 🌵 Cactus · 🤖 Robot · 🐰 Rabbit · 🍄 Mushroom · 🐈 Chonk

## Rarity

| Tier | Weight | Stars |
|------|--------|-------|
| Common | 60% | ★ |
| Uncommon | 25% | ★★ |
| Rare | 10% | ★★★ |
| Epic | 4% | ★★★★ |
| Legendary | 1% | ★★★★★ |

Shiny chance: 1% on any rarity.

## Stats

Each pet has 5 stats (1-100): **Debugging · Patience · Chaos · Wisdom · Snark**

Higher rarity = higher stat floor. Each pet has one peak stat and one dump stat.

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript
- SVG rendering (no external dependencies)
- Vercel-ready

## Deploy

```bash
npm run build
# or deploy to Vercel:
npx vercel
```

## License

MIT
