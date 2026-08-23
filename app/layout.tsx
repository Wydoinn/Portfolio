import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { profile, siteUrl } from "@/lib/data";
import ParticleField from "@/components/ParticleField";
import CursorGlow from "@/components/CursorGlow";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import CommandPalette from "@/components/CommandPalette";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Santhosh - Portfolio",
  description: profile.tagline,
  keywords: [
    "AI engineer",
    "machine learning",
    "GenAI",
    "LLM",
    "RAG",
    "computer vision",
    "portfolio",
    profile.name,
  ],
  authors: [{ name: profile.name, url: profile.github }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: `${profile.name} - ${profile.role}`,
    description: profile.tagline,
    type: "website",
    url: siteUrl,
    siteName: `${profile.name} - Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} - ${profile.role}`,
    description: profile.tagline,
    creator: "@Wydoinn_",
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: profile.location },
  sameAs: [profile.github, profile.kaggle, profile.x],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="relative bg-bg text-ink font-sans antialiased selection:bg-amber selection:text-bg">
        <ParticleField />
        <CursorGlow />
        <CustomCursor />
        <ScrollProgress />
        <CommandPalette />
        {children}
      </body>
    </html>
  );
}
