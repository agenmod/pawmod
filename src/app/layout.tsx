import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevPet — Your GitHub Pet Card",
  description:
    "18 species, 5 rarity tiers, 1% shiny chance. Your GitHub username determines your unique developer pet. Embed it in your README.",
  openGraph: {
    title: "DevPet — Your GitHub Pet Card",
    description: "18 species · 5 rarity tiers · 1% shiny. What pet are you?",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
