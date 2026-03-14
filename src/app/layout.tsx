import type { Metadata } from "next";
import { Space_Grotesk, Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Padmakumar A — Senior Engagement Manager",
  description:
    "Bilingual business consultant in Tokyo with 22 years bridging global engineering to Japanese industry across Automotive, Rail, Healthcare, and Hitech.",
  keywords: [
    "Padmakumar",
    "Senior Engagement Manager",
    "Tokyo",
    "Japan",
    "Engineering Services",
    "Business Consultant",
    "Automotive",
    "Healthcare",
  ],
  openGraph: {
    title: "Padmakumar A — Senior Engagement Manager",
    description:
      "22 years bridging global engineering to Japanese industry. Building teams, closing deals, delivering outcomes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${notoSansJP.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
