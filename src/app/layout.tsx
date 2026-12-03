import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "TenoVoid — Unity Asset Store Publisher | Stylized Low-Poly 3D Assets",
    template: "%s | TenoVoid",
  },
  description:
    "Official Unity Asset Store publisher hub for TenoVoid. Interactive 3D previews, URP & Built-in documentation, technical specifications, and developer support for cohesive low-poly RPG weapon, tool, and mining asset packs.",
  keywords: [
    "TenoVoid",
    "Unity Asset Store",
    "Unity Asset Store Publisher",
    "Low-Poly 3D Assets",
    "Low-Poly RPG Weapon Pack",
    "Low-Poly Utility Axe Pack",
    "Low-Poly Pickaxe Pack",
    "Low-Poly Ore Vein Pack",
    "URP Game Assets",
    "Stylized Low-Poly Props",
    "Techtal Studios",
  ],
  authors: [{ name: "TenoVoid (Exzur A. Lat)" }],
  creator: "TenoVoid",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "TenoVoid — Stylized Low-Poly 3D Assets for Unity",
    description:
      "Game-ready, flat-shaded low-poly RPG weapons, forestry axes, mining pickaxes, and ore vein packs built across a unified 7-tier progression system.",
    siteName: "TenoVoid · Unity Asset Store Publisher",
  },
  twitter: {
    card: "summary_large_image",
    title: "TenoVoid — Stylized Low-Poly 3D Assets for Unity",
    description:
      "Interactive 3D catalog, Unity setup documentation, and publisher support for TenoVoid low-poly asset packs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="font-sans bg-[#080808] text-white antialiased selection:bg-sky-500/20 selection:text-white min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
