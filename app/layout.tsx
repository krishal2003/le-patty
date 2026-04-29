import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Space_Mono,
  Bebas_Neue,
  Sekuya,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400" });
const sekuya = Sekuya({
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "LE Patty - Smash Burger Experience",
  description:
    "Come for the burgers, stay for the vibe. LE Patty brings bold flavors and a vibrant atmosphere to your burger cravings.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/logos/logo3.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logos/logo3.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/logos/logo3.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background scroll-smooth">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
