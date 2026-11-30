import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { socialCard } from "../lib/social-card";

// The font variable sits on <html>: the App shell tokens live on :root and read it from there.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const description = "A labelled stopwatch with a session history. Saved in this browser only.";

const SOCIAL_CARD = socialCard(String(SITE_URL));

export const metadata: Metadata = {
  title: "Time tracker | Bookchaowalit",
  description,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  authors: [{ name: "Bookchaowalit", url: "https://bookchaowalit.com" }],
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: "/", siteName: "Bookchaowalit", title: "Time tracker | Bookchaowalit", description, ...SOCIAL_CARD.openGraph },
  twitter: SOCIAL_CARD.twitter,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
