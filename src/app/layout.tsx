import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mahad Naseem — Data & AI Engineer",
  description:
    "BI Analyst & Data Engineer specializing in fintech data infrastructure, AI automation, and business intelligence. Currently at Swich (Numbers Pvt. Ltd.), Karachi.",
  keywords: [
    "Data Engineer",
    "AI Engineer",
    "BI Analyst",
    "Power BI",
    "Python",
    "SQL",
    "Airflow",
    "Karachi",
    "Pakistan",
    "Mahad Naseem",
  ],
  authors: [{ name: "Mahad Naseem" }],
  openGraph: {
    title: "Mahad Naseem — Data & AI Engineer",
    description:
      "BI Analyst & Data Engineer specializing in fintech data infrastructure, AI automation, and business intelligence.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahad Naseem — Data & AI Engineer",
    description:
      "BI Analyst & Data Engineer specializing in fintech data infrastructure and AI automation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased noise-overlay">{children}</body>
    </html>
  );
}
