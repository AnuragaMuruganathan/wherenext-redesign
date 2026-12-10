import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap", variable: "--font-outfit" });

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(site ? `https://${site}` : "http://localhost:3591"),
  title: "Oasis by Where NeXt? | Private Retreat Venue in Canggu, Bali",
  description:
    "A private retreat venue in Canggu, Bali for fitness, yoga and self-love retreats: private gym, bamboo yoga shala, sauna and ice bath, cinema and 14 rooms for up to 30 guests.",
  openGraph: {
    title: "Oasis by Where NeXt?",
    description: "Private retreat venue in Canggu, Bali. 14 rooms, up to 30 guests.",
    images: [{ url: "/img/aerial-1440.webp", width: 1440, height: 959 }],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
