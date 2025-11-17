import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-67bcb7ed.vercel.app"),
  title: {
    default: "Flowforge — Customer Journey Orchestration",
    template: "%s | Flowforge",
  },
  description:
    "Flowforge unifies lifecycle, marketing, and product teams with a collaborative canvas for orchestrating customer journeys.",
  keywords: [
    "customer journey",
    "lifecycle marketing",
    "product growth",
    "collaboration workspace",
    "journey orchestration",
  ],
  openGraph: {
    title: "Flowforge — Customer Journey Orchestration",
    description:
      "Coordinate product, marketing, and success teams on one adaptive launch canvas.",
    url: "https://agentic-67bcb7ed.vercel.app",
    siteName: "Flowforge",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flowforge — Customer Journey Orchestration",
    description:
      "Coordinate product, marketing, and success teams on one adaptive launch canvas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
